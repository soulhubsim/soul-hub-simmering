import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  CheckCircle2,
  Trash2,
  Loader2,
  Calendar,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Image } from "@/components/ui/image";
import { ROOMS, BASE_PHOTOS } from "@/data/rooms";
import BookingCalendar from "@/components/booking/BookingCalendar";

const BOOKABLE = ROOMS.filter((r) =>
  ["buero1", "buero2", "buero3", "buero4", "meeting"].includes(r.id)
);

const toNum = (h) => parseInt(h, 10);
const label = (h) => `${h}:00`;
const fmtDate = (d) => {
  if (!d) return "";
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("de-AT", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export default function Buchen() {
  const today = new Date().toISOString().slice(0, 10);
  const [user, setUser] = useState(null);
  const [roomId, setRoomId] = useState(BOOKABLE[0]?.id ?? "");
  const [date, setDate] = useState(today);
  const [start, setStart] = useState("09");
  const [end, setEnd] = useState("10");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState([]);
  const [loadingBusy, setLoadingBusy] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mine, setMine] = useState([]);
  const [loadingMine, setLoadingMine] = useState(true);
  const [dayBookings, setDayBookings] = useState([]);
  const [loadingDay, setLoadingDay] = useState(false);
  const formRef = useRef(null);

  const room = BOOKABLE.find((r) => r.id === roomId) || BOOKABLE[0];
  const startNum = toNum(start);
  const endOptions = useMemo(() => {
    const arr = [];
    for (let h = startNum + 1; h <= 20; h++) arr.push(String(h).padStart(2, "0"));
    return arr;
  }, [startNum]);
  const endNum = toNum(end) <= startNum ? startNum + 1 : toNum(end);

  // keep end valid when start changes
  useEffect(() => {
    if (toNum(end) <= startNum) setEnd(String(startNum + 1).padStart(2, "0"));
  }, [start, startNum, end]);

  // initial load: user + my bookings
  useEffect(() => {
    let alive = true;
    (async () => {
      let u = null;
      try {
        u = await base44.auth.me();
      } catch (e) {}
      if (!alive) return;
      setUser(u);
      try {
        const list = await base44.entities.RoomBooking.filter(
          { created_by_id: u?.id, status: "confirmed" },
          "-date",
          100
        );
        if (alive) setMine(list);
      } catch (e) {}
      if (alive) setLoadingMine(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  // load occupied slots when room/date changes
  useEffect(() => {
    if (!roomId || !date) return;
    let alive = true;
    setLoadingBusy(true);
    (async () => {
      try {
        const list = await base44.entities.RoomBooking.filter(
          { room_id: roomId, date, status: "confirmed" },
          "-created_date",
          100
        );
        if (alive) setBusy(list);
      } catch (e) {
        if (alive) setBusy([]);
      }
      if (alive) setLoadingBusy(false);
    })();
    return () => {
      alive = false;
    };
  }, [roomId, date]);

  // load all-room bookings for the selected day (calendar)
  useEffect(() => {
    if (!date) return;
    let alive = true;
    setLoadingDay(true);
    (async () => {
      try {
        const list = await base44.entities.RoomBooking.filter(
          { date, status: "confirmed" },
          "-created_date",
          200
        );
        if (alive) setDayBookings(list);
      } catch (e) {
        if (alive) setDayBookings([]);
      }
      if (alive) setLoadingDay(false);
    })();
    return () => {
      alive = false;
    };
  }, [date]);

  const overlap = busy.some((b) => {
    const bs = toNum((b.start_time || "").slice(0, 2));
    const be = toNum((b.end_time || "").slice(0, 2));
    return startNum < be && bs < endNum;
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!date) {
      setError("Bitte ein Datum wählen.");
      return;
    }
    if (endNum <= startNum) {
      setError("Die Endzeit muss nach der Startzeit liegen.");
      return;
    }
    if (overlap) {
      setError("Dieser Zeitraum ist bereits belegt. Bitte wähle eine andere Zeit.");
      return;
    }
    setSubmitting(true);
    try {
      await base44.entities.RoomBooking.create({
        room_id: room.id,
        room_name: room.name,
        date,
        start_time: start,
        end_time: String(endNum).padStart(2, "0"),
        status: "confirmed",
        notes: notes.trim(),
      });
      setSuccess("Buchung bestätigt! Wir freuen uns auf dich.");
      setNotes("");
      const [b, m, d] = await Promise.all([
        base44.entities.RoomBooking.filter(
          { room_id: room.id, date, status: "confirmed" },
          "-created_date",
          100
        ),
        base44.entities.RoomBooking.filter(
          { created_by_id: user?.id, status: "confirmed" },
          "-date",
          100
        ),
        base44.entities.RoomBooking.filter(
          { date, status: "confirmed" },
          "-created_date",
          200
        ),
      ]);
      setBusy(b);
      setMine(m);
      setDayBookings(d);
    } catch (err) {
      setError("Beim Speichern ist etwas schiefgelaufen. Bitte versuche es erneut.");
    }
    setSubmitting(false);
  };

  const cancelBooking = async (id) => {
    try {
      await base44.entities.RoomBooking.update(id, { status: "cancelled" });
      setMine((prev) => prev.filter((b) => b.id !== id));
      if (date) {
        const dlist = await base44.entities.RoomBooking.filter(
          { date, status: "confirmed" },
          "-created_date",
          200
        );
        setDayBookings(dlist);
      }
      if (roomId && date) {
        const list = await base44.entities.RoomBooking.filter(
          { room_id: roomId, date, status: "confirmed" },
          "-created_date",
          100
        );
        setBusy(list);
      }
    } catch (e) {}
  };

  const onSelectSlot = (rid, startHour) => {
    setRoomId(rid);
    const sh = String(startHour).padStart(2, "0");
    setStart(sh);
    setEnd(String(startHour + 1).padStart(2, "0"));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            Soul Hub<span className="text-primary">.</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Buchung</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Raum für dein Setting sichern.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Wähle einen Raum, Datum und Uhrzeit – stundenweise, ohne Fixkosten.
            Belegte Zeiten siehst du live und kannst du direkt vermeiden.
          </p>
        </div>

        {/* Availability calendar */}
        <BookingCalendar
          rooms={BOOKABLE}
          date={date}
          bookings={dayBookings}
          loading={loadingDay}
          onSelectSlot={onSelectSlot}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Booking form */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="scroll-mt-24 rounded-3xl border border-border bg-card p-7 shadow-sm md:p-9"
          >
            <form onSubmit={onSubmit} className="space-y-6">
              {/* Room select */}
              <div className="space-y-3">
                <label className="text-sm font-semibold">Raum wählen</label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {BOOKABLE.map((r) => {
                    const active = r.id === roomId;
                    return (
                      <button
                        type="button"
                        key={r.id}
                        onClick={() => setRoomId(r.id)}
                        className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${
                          active
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                          {r.photos?.[0] && (
                            <Image
                              src={`${BASE_PHOTOS}/${r.photos[0]}`}
                              fittingType="fill"
                              alt={r.name}
                              className="h-full w-full"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold">{r.short}</div>
                          <div className="truncate text-xs text-muted-foreground">{r.name.split("–")[1]?.trim() || r.name}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label htmlFor="date" className="flex items-center gap-2 text-sm font-semibold">
                  <CalendarDays className="h-4 w-4 text-primary" /> Datum
                </label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-xl bg-background"
                  required
                />
              </div>

              {/* Time */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="start" className="flex items-center gap-2 text-sm font-semibold">
                    <Clock className="h-4 w-4 text-primary" /> Von
                  </label>
                  <select
                    id="start"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {["08","09","10","11","12","13","14","15","16","17","18","19"].map((h) => (
                      <option key={h} value={h}>{label(h)}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="end" className="flex items-center gap-2 text-sm font-semibold">
                    <Clock className="h-4 w-4 text-primary" /> Bis
                  </label>
                  <select
                    id="end"
                    value={String(endNum).padStart(2, "0")}
                    onChange={(e) => setEnd(e.target.value)}
                    className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {endOptions.map((h) => (
                      <option key={h} value={h}>{label(h)}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <label htmlFor="notes" className="text-sm font-semibold">
                  Notiz <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <Textarea
                  id="notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="z. B. Brauche Beamer / Behandlungsliege …"
                  className="rounded-xl bg-background"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-destructive/10 p-4 text-sm font-medium text-destructive">
                  {error}
                </div>
              )}
              {success && (
                <div className="flex items-center gap-3 rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary">
                  <CheckCircle2 className="h-5 w-5 shrink-0" /> {success}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={submitting || loadingBusy}
                className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Wird gebucht …
                  </>
                ) : (
                  <>Raum buchen</>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Sidebar: room preview + occupied + my bookings */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {room?.photos?.[0] && (
                  <Image
                    src={`${BASE_PHOTOS}/${room.photos[0]}`}
                    fittingType="fill"
                    alt={room.name}
                    className="h-full w-full"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold">{room?.short}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{room?.name}</p>
              </div>
            </motion.div>

            {/* Occupied slots */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Belegung am {fmtDate(date)}</h3>
                {loadingBusy && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
              </div>
              {busy.length === 0 && !loadingBusy ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Keine Buchungen an diesem Tag – der Raum ist frei.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {busy.map((b) => (
                    <span
                      key={b.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      <Clock className="h-3 w-3" />
                      {b.start_time} – {b.end_time}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* My bookings */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <Calendar className="h-5 w-5 text-primary" /> Meine Buchungen
              </h3>
              {loadingMine ? (
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> laden …
                </div>
              ) : mine.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Du hast noch keine offenen Buchungen.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {mine.map((b) => (
                    <li
                      key={b.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-border p-4"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold">{b.room_name}</div>
                        <div className="mt-0.5 text-sm text-muted-foreground">
                          {fmtDate(b.date)} · {b.start_time} – {b.end_time}
                        </div>
                        {b.notes && (
                          <div className="mt-1 text-xs text-muted-foreground">{b.notes}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => cancelBooking(b.id)}
                        className="shrink-0 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                        aria-label="Buchung stornieren"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}