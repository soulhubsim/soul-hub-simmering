import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';
import {
  parseSlot,
  slotLabel,
  formatDateDE,
  hh,
  todayISO,
  MAX_SLOTS,
} from '../../shared/bookingCatalog.ts';

const json = (data, status = 200) => Response.json(data, { status });

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);

    const body = await req.json().catch(() => ({}));
    const rawSlots = Array.isArray(body.slots) ? body.slots : [];
    if (rawSlots.length === 0) return json({ error: 'Keine Zeitslots übergeben.' }, 400);
    if (rawSlots.length > MAX_SLOTS) return json({ error: 'Zu viele Slots in einer Buchung.' }, 400);

    const slots = [];
    for (const raw of rawSlots) {
      const slot = parseSlot(raw);
      if (!slot) return json({ error: 'Ungültiger Zeitslot.' }, 400);
      slots.push(slot);
    }

    const today = todayISO();
    if (slots.some((s) => s.date < today)) {
      return json({ error: 'Vergangene Termine können nicht gebucht werden.' }, 400);
    }

    // Rückleitungs-URLs ausschließlich aus dem serverseitig gesetzten Header.
    const appUrl = req.headers.get('X-Base44-App-Url');
    if (!appUrl) {
      console.log('createBookingCheckout: X-Base44-App-Url header missing');
      return json({ error: 'App-URL nicht verfügbar.' }, 500);
    }
    const base = appUrl.replace(/\/+$/, '');

    // Doppelbuchungen: bestehende (auch ausstehende) Belegungen prüfen.
    const dates = [...new Set(slots.map((s) => s.date))];
    const roomIds = [...new Set(slots.map((s) => s.room_id))];
    const existing = await base44.asServiceRole.entities.RoomBooking.filter(
      {
        date: { $in: dates },
        room_id: { $in: roomIds },
        status: { $in: ['pending', 'confirmed'] },
      },
      { limit: 500 }
    );
    const taken = existing.items || [];

    const busy = (slot, hour) =>
      taken.some((b) => {
        if (b.date !== slot.date || b.room_id !== slot.room_id) return false;
        const bs = parseInt(String(b.start_time || '').slice(0, 2), 10);
        const be = parseInt(String(b.end_time || '').slice(0, 2), 10);
        return Number.isFinite(bs) && Number.isFinite(be) && bs <= hour && hour < be;
      });

    for (const slot of slots) {
      for (let h = slot.start; h < slot.end; h++) {
        if (busy(slot, h)) {
          return json({ error: `${slotLabel(slot)} ist nicht mehr frei.` }, 409);
        }
      }
    }

    const totalCents = slots.reduce((sum, s) => sum + s.cents, 0);

    const params = new URLSearchParams();
    params.set('mode', 'payment');
    params.set('success_url', `${base}/buchen?checkout=success&session_id={CHECKOUT_SESSION_ID}`);
    params.set('cancel_url', `${base}/buchen?checkout=cancelled`);
    params.set('expires_at', String(Math.floor(Date.now() / 1000) + 1800));
    params.set('metadata[base44_app_id]', secrets.get('BASE44_APP_ID') || '');
    params.set('payment_intent_data[metadata][base44_app_id]', secrets.get('BASE44_APP_ID') || '');

    slots.forEach((slot, i) => {
      params.set(`line_items[${i}][quantity]`, '1');
      params.set(`line_items[${i}][price_data][currency]`, 'eur');
      params.set(`line_items[${i}][price_data][unit_amount]`, String(slot.cents));
      params.set(
        `line_items[${i}][price_data][product_data][name]`,
        `${slot.room_name} · ${formatDateDE(slot.date)} · ${hh(slot.start)}–${hh(slot.end)}`
      );
    });

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secrets.get('STRIPE_SECRET_KEY')}`,
        'Stripe-Version': '2025-10-29.clover',
        'Content-Type': 'application/x-www-form-urlencoded',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: params.toString(),
      signal: AbortSignal.timeout(20000),
    });

    const session = await stripeRes.json().catch(() => ({}));
    if (!stripeRes.ok || !session?.url) {
      console.log('createBookingCheckout: stripe error', stripeRes.status, session?.error?.message);
      return json(
        { error: session?.error?.message || 'Zahlung konnte nicht gestartet werden.' },
        502
      );
    }

    // Slots serverseitig reservieren, bevor zum Checkout weitergeleitet wird.
    await base44.asServiceRole.entities.RoomBooking.bulkCreate(
      slots.map((slot) => ({
        room_id: slot.room_id,
        room_name: slot.room_name,
        date: slot.date,
        start_time: hh(slot.start),
        end_time: hh(slot.end),
        status: 'pending',
        amount: slot.cents,
        checkout_session_id: session.id,
        notes: 'Zahlung ausstehend',
      }))
    );

    return json({
      url: session.url,
      session_id: session.id,
      total: totalCents / 100,
    });
  } catch (error) {
    console.log('createBookingCheckout error', error?.message);
    return json({ error: error.message }, 500);
  }
}