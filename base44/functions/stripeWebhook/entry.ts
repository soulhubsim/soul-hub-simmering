import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

const encoder = new TextEncoder();
const TOLERANCE_SECONDS = 300;

async function verifySignature(payload, header, secret) {
  if (!header || !secret) return false;
  let timestamp = null;
  const signatures = [];
  for (const part of header.split(',')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key === 't') timestamp = value;
    else if (key === 'v1') signatures.push(value);
  }
  if (!timestamp || signatures.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) return false;

  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const mac = await crypto.subtle.sign(
    'HMAC',
    key,
    encoder.encode(`${timestamp}.${payload}`)
  );
  const expected = Array.from(new Uint8Array(mac))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return signatures.some((sig) => sig.length === expected.length && sig === expected);
}

export default async function (req) {
  try {
    // Auth-Kontext zuerst aufbauen, dann den signierten Body lesen.
    const base44 = createClientFromRequest(req);
    const payload = await req.text();
    const secret = secrets.get('STRIPE_WEBHOOK_SECRET');
    if (!secret) {
      console.log('stripeWebhook: STRIPE_WEBHOOK_SECRET missing');
      return Response.json({ error: 'Webhook secret missing' }, { status: 500 });
    }

    const valid = await verifySignature(payload, req.headers.get('stripe-signature'), secret);
    if (!valid) {
      console.log('stripeWebhook: invalid signature');
      return Response.json({ error: 'Invalid signature' }, { status: 400 });
    }

    const event = JSON.parse(payload);
    const type = event?.type;
    const session = event?.data?.object;

    if (
      type === 'checkout.session.completed' ||
      type === 'checkout.session.async_payment_succeeded'
    ) {
      if (session?.metadata?.base44_test_checkout === 'true') {
        return Response.json({ skipped: 'base44_test_checkout' });
      }
      if (session?.payment_status !== 'paid') {
        return Response.json({ skipped: 'not_paid' });
      }
      const result = await base44.asServiceRole.entities.RoomBooking.updateMany(
        { checkout_session_id: session.id, status: 'pending' },
        { $set: { status: 'confirmed', notes: 'Bezahlt' } }
      );
      return Response.json({ confirmed: result?.modified ?? null });
    }

    if (
      type === 'checkout.session.expired' ||
      type === 'checkout.session.async_payment_failed'
    ) {
      const result = await base44.asServiceRole.entities.RoomBooking.updateMany(
        { checkout_session_id: session.id, status: 'pending' },
        { $set: { status: 'cancelled', notes: 'Zahlung nicht abgeschlossen' } }
      );
      return Response.json({ cancelled: result?.modified ?? null });
    }

    return Response.json({ ignored: type });
  } catch (error) {
    console.log('stripeWebhook error', error?.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
}