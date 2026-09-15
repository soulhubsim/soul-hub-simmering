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

const ROOM_MAP = Object.fromEntries(ROOMS.map((r) => [r.id, r]));
// Räume aufsteigend: Sprechzimmer 1–4, danach der Meeting- & Veranstaltungsraum.
const BOOKABLE = [
  { id: "buero1", label: "Sprechzimmer 1", subtitle: "Heller Beratungsraum" },
  { id: "buero2", label: "Sprechzimmer 2", subtitle: "Ruhiger Beratungsraum" },
  { id: "buero3", label: "Sprechzimmer 3", subtitle: "Praxis & Behandlung" },
  { id: "buero4", label: "Sprechzimmer 4", subtitle: "Flexibler Beratungsraum" },
  { id: "meeting", label: "Meeting- & Veranstaltungsraum", subtitle: "Großzügiger Raum für Gruppen" },
];
const roomPhoto = (id) => ROOM_MAP[id]?.photos?.[0];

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
const toISO = (dt) =>
  `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
    dt.getDate()
  ).padStart(2, "0")}`;
const mondayOf = (dStr) => {
  const dt = new Date(dStr + "T00:00:00");
  const day = (dt.getDay() + 6) % 7;
  const mon = new Date(dt);
  mon.setDate(dt.getDate() - day);
  return mon;
};
const addDays = (dt, n) => {
  const r = new Date(dt);
  r.setDate(dt.getDate() + n);
  return r;
};

export default function Buchen() {
  const todayISO = toISO(new Date());
  const [user, setUser] = useState(null);
  const [roomId, setRoomId] = useState(BOOKABLE[0].id);
  const [selectedDate, setSelectedDate] = useState(todayISO);
  const [weekStart, setWeekStart] = useState(mondayOf(todayISO));
  const [start, setStart] = useState("09");
  const [end, setEnd] = useState("10");
  const [notes, setNotes] = useState("");
  const [weekBookings, setWeekBookings] = useState([]);
  const [loadingWeek, setLoadingWeek] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mine, setMine] = useState([]);
  const [loadingMine, setLoadingMine] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const formRef = useRef(null);

  const room = BOOKABLE.find((r) => r.id === roomId) || BOOKABLE[0];
  const startNum = toNum(start);
  const endOptions = useMemo(() => {
    const arr = [];
    for (let h = startNum + 1; h <= 20; h++) arr.push(String(h).padStart(2, "0"));
    return arr;
  }, [startNum]);
  const endNum = toNum(end) <= startNum ? startNum + 1 : toNum(end);

  const weekStartISO = toISO(weekStart);

  const fetchWeek = async (ws) => {
    const days = Array.from({ length: 7 }, (_, i) => toISO(addDays(ws, i)));
    const results = await Promise.all(
      days.map((d) =>
        base44.entities.RoomBooking.filter(
          { date: d, status: "confirmed" },
          "-created_date",
          200
        )
      )
    );
    return results.flat();
  };

  useEffect(() => {
    if (toNum(end) <= startNum) setEnd(String(startNum + 1).padStart(2, "0"));
  }, [start, startNum, end]);

  // user + my bookings
  useEffect(() => {
    let alive = true;
    (async () => {
      let u = null;
      try {
        u = await base44.auth.me();
      } catch (e) {}
      if (!alive) return;
      setUser(u);
      if (alive) setAuthChecked(true);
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

  // week bookings (7 days, equality filters)
  useEffect(() => {
    let alive = true;
    setLoadingWeek(true);
    (async () => {
      try {
        const list = await fetchWeek(weekStart);
        if (alive) setWeekBookings(list);
      } catch (e) {
        if (alive) setWeekBookings([]);
      }
      if (alive) setLoadingWeek(false);
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekStartISO]);

  const dayBookings = weekBookings.filter((b) => b.date === selectedDate);
  const busy = dayBookings.filter((b) => b.room_id === roomId);

  const overlap = busy.some((b) => {
    const bs = toNum((b.start_time || "").slice(0, 2));
    const be = toNum((b.end_time || "").slice(0, 2));
    return startNum < be && bs < endNum;
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!selectedDate) {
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
        room_name: room.label,
        date: selectedDate,
        start_time: start,
        end_time: String(endNum).padStart(2, "0"),
        status: "confirmed",
        notes: notes.trim(),
      });
      setSuccess("Buchung bestätigt! Wir freuen uns auf dich.");
      setNotes("");
      const [w, m] = await Promise.all([
        fetchWeek(weekStart),
        base44.entities.RoomBooking.filter(
          { created_by_id: user?.id, status: "confirmed" },
          "-date",
          100
        ),
      ]);
      setWeekBookings(w);
      setMine(m);
    } catch (err) {
      setError("Beim Speichern ist etwas schiefgelaufen. Bitte versuche es erneut.");
    }
    setSubmitting(false);
  };

  const cancelBooking = async (id) => {
    try {
      await base44.entities.RoomBooking.update(id, { status: "cancelled" });
      setMine((prev) => prev.filter((b) => b.id !== id));
      const w = await fetchWeek(weekStart);
      setWeekBookings(w);
    } catch (e) {}
  };

  const onSelectSlot = (rid, startHour) => {
    setRoomId(rid);
    const sh = String(startHour).padStart(2, "0");
    setStart(sh);
    setEnd(String(startHour + 1).padStart(2, "0"));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSelectDate = (ds) => setSelectedDate(ds);
  const onPrevWeek = () => {
    const nw = addDays(weekStart, -7);
    setWeekStart(nw);
    setSelectedDate(toISO(nw));
  };
  const onNextWeek = () => {
    const nw = addDays(weekStart, 7);
    setWeekStart(nw);
    setSelectedDate(toISO(nw));
  };
  const onDateInput = (e) => {
    const ds = e.target.value;
    setSelectedDate(ds);
    setWeekStart(mondayOf(ds));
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
            Sprechzimmer für dein Setting sichern.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Wähle ein Sprechzimmer, Datum und Uhrzeit – stundenweise, ohne Fixkosten.
            Belegte Zeiten siehst du in der Wochenübersicht und kannst du direkt vermeiden.
          </p>
        </div>

        {/* Availability calendar (week view) */}
        <BookingCalendar
          rooms={BOOKABLE}
          weekStart={weekStart}
          selectedDate={selectedDate}
          weekBookings={weekBookings}
          loading={loadingWeek}
          onPrevWeek={onPrevWeek}
          onNextWeek={onNextWeek}
          onSelectDate={onSelectDate}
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
                <label className="text-sm font-semibold">Sprechzimmer wählen</label>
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
                          {roomPhoto(r.id) && (
                            <Image
                              src={`${BASE_PHOTOS}/${roomPhoto(r.id)}`}
                              fittingType="fill"
                              alt={r.label}
                              className="h-full w-full"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold">{r.label}</div>
                          <div className="truncate text-xs text-muted-foreground">{r.subtitle}</div>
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
                  value={selectedDate}
                  min={todayISO}
                  onChange={onDateInput}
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

              {!authChecked ? (
                <Button type="button" size="lg" disabled className="w-full rounded-xl sm:w-auto">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> laden …
                </Button>
              ) : !user ? (
                <Button asChild size="lg" className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto">
                  <Link to="/login">Einloggen zum Buchen</Link>
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting || loadingWeek}
                  className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Wird gebucht …
                    </>
                  ) : (
                    <>Sprechzimmer buchen</>
                  )}
                </Button>
              )}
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
                {roomPhoto(room.id) && (
                  <Image
                    src={`${BASE_PHOTOS}/${roomPhoto(room.id)}`}
                    fittingType="fill"
                    alt={room.label}
                    className="h-full w-full"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold">{room.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{room.subtitle}</p>
              </div>
            </motion.div>

            {/* Occupied slots for the selected room */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-display text-lg font-semibold">
                Belegung am {fmtDate(selectedDate)}
              </h3>
              {busy.length === 0 && !loadingWeek ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Keine Buchungen an diesem Tag – das Sprechzimmer ist frei.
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
              {!authChecked ? (
                <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" /> laden …
                </div>
              ) : !user ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">Einloggen</Link>, um deine Buchungen zu sehen.
                </p>
              ) : loadingMine ? (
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