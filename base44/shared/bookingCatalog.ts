// Serverseitiger Raum- und Preis-Katalog. Beträge kommen nie vom Client.
export const ROOMS = [
  { id: "buero1", label: "Sprechzimmer 1", hourly: 18 },
  { id: "buero2", label: "Sprechzimmer 2", hourly: 18 },
  { id: "buero3", label: "Sprechzimmer 3", hourly: 18 },
  { id: "buero4", label: "Sprechzimmer 4", hourly: 18 },
  { id: "meeting", label: "Meeting- & Veranstaltungsraum", hourly: 27 },
];

export const OPEN_HOUR = 8;
export const CLOSE_HOUR = 21;
export const MAX_SLOTS = 20;
export const CANCELLED_GRACE_MS = 0;

export function getRoom(id) {
  return ROOMS.find((r) => r.id === id) || null;
}

export function hh(value) {
  return String(value).padStart(2, "0");
}

export function addDaysISO(iso, days) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDateDE(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}

/**
 * Validiert einen Rohtupel-Slot und ergänzt Preis in Cent.
 * Gibt null zurück, wenn der Slot ungültig ist.
 */
export function parseSlot(raw) {
  if (!raw || typeof raw !== "object") return null;
  const room = getRoom(String(raw.room_id || ""));
  if (!room) return null;

  const date = String(raw.date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  if (Number.isNaN(new Date(`${date}T00:00:00Z`).getTime())) return null;

  const start = Number(raw.start);
  const end = Number(raw.end);
  if (!Number.isInteger(start) || !Number.isInteger(end)) return null;
  if (start < OPEN_HOUR || end > CLOSE_HOUR || start >= end) return null;

  const hours = end - start;
  return {
    room_id: room.id,
    room_name: room.label,
    date,
    start,
    end,
    hours,
    cents: hours * room.hourly * 100,
  };
}

export function slotLabel(slot) {
  return `${slot.room_name} am ${formatDateDE(slot.date)} von ${hh(slot.start)}:00 bis ${hh(slot.end)}:00`;
}