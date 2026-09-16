import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Image } from "@/components/ui/image";
import { ROOMS, BASE_PHOTOS } from "@/data/rooms";
import BookingCalendar from "@/components/booking/BookingCalendar";
import MultiSummary from "@/components/booking/MultiSummary";

const ROOM_MAP = Object.fromEntries(ROOMS.map((r) => [r.id, r]));
// Räume aufsteigend: Sprechzimmer 1–4, danach der Meeting- & Veranstaltungsraum.
const SPRECH_PRICING = [
  { key: "hour", label: "Stunde", price: "18€", amount: 18, priceId: "" },
  { key: "half", label: "Halber Tag (6 Std, 8–14 oder 14–20)", price: "65€", amount: 65, priceId: "" },
  { key: "full", label: "Ganzer Tag", price: "120€", amount: 120, priceId: "" },
];
const MEETING_PRICING = [
  { key: "hour", label: "Stunde", price: "27€", amount: 27, priceId: "" },
  { key: "half", label: "Halber Tag", price: "90€", amount: 90, priceId: "" },
  { key: "full", label: "Ganzer Tag", price: "150€", amount: 150, priceId: "" },
  { key: "weekend", label: "Wochenende (Fr 12 – So 20)", price: "270€", amount: 270, priceId: "" },
];
const BOOKABLE = [
  { id: "buero1", label: "Sprechzimmer 1", subtitle: "Heller Beratungsraum", pricing: SPRECH_PRICING },
  { id: "buero2", label: "Sprechzimmer 2", subtitle: "Ruhiger Beratungsraum", pricing: SPRECH_PRICING },
  { id: "buero3", label: "Sprechzimmer 3", subtitle: "Praxis & Behandlung", pricing: SPRECH_PRICING },
  { id: "buero4", label: "Sprechzimmer 4", subtitle: "Flexibler Beratungsraum", pricing: SPRECH_PRICING },
  { id: "meeting", label: "Meeting- & Veranstaltungsraum", subtitle: "Großzügiger Raum für Gruppen", pricing: MEETING_PRICING },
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
  const [roomId, setRoomId] = useState(BOOKABLE[0].id);
  const [selectedDate, setSelectedDate] = useState(todayISO);
  const [weekStart, setWeekStart] = useState(mondayOf(todayISO));
  const [start, setStart] = useState("09");
  const [end, setEnd] = useState("10");
  const [tierKey, setTierKey] = useState("hour");
  const [halfPeriod, setHalfPeriod] = useState("am");
  const [notes, setNotes] = useState("");
  const [weekBookings, setWeekBookings] = useState([]);
  const [loadingWeek, setLoadingWeek] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [mode, setMode] = useState("single");
  const [multi, setMulti] = useState([]);
  const formRef = useRef(null);

  const room = BOOKABLE.find((r) => r.id === roomId) || BOOKABLE[0];
  const startNum = toNum(start);
  const endOptions = useMemo(() => {
    const arr = [];
    for (let h = startNum + 1; h <= 20; h++) arr.push(String(h).padStart(2, "0"));
    return arr;
  }, [startNum]);
  const endNum = toNum(end) <= startNum ? startNum + 1 : toNum(end);

  const tier = room.pricing.find((p) => p.key === tierKey) || room.pricing[0];
  const computed = (() => {
    if (tier.key === "hour") {
      const hrs = Math.max(1, endNum - startNum);
      return { start, end: String(endNum).padStart(2, "0"), total: tier.amount * hrs };
    }
    if (tier.key === "half") {
      return halfPeriod === "am"
        ? { start: "08", end: "14", total: tier.amount }
        : { start: "14", end: "20", total: tier.amount };
    }
    if (tier.key === "full") return { start: "08", end: "20", total: tier.amount };
    return { start: "12", end: "20", total: tier.amount };
  })();
  const cStartNum = toNum(computed.start);
  const cEndNum = toNum(computed.end);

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

  useEffect(() => {
    setTierKey("hour");
    setHalfPeriod("am");
  }, [roomId]);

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
    return cStartNum < be && bs < cEndNum;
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
    if (cEndNum <= cStartNum) {
      setError("Die Endzeit muss nach der Startzeit liegen.");
      return;
    }
    if (overlap) {
      setError("Dieser Zeitraum ist bereits belegt. Bitte wähle eine andere Zeit.");
      return;
    }
    setSubmitting(true);
    const bookingData = {
      room_id: room.id,
      room_name: room.label,
      date: selectedDate,
      start_time: computed.start,
      end_time: computed.end,
      status: "confirmed",
      notes: [notes.trim(), tier.key === "weekend" ? "Wochenende (Fr 12 – So 20)" : ""]
        .filter(Boolean)
        .join(" — "),
    };
    try {
      // Stripe-Checkout, sobald eine Price ID hinterlegt ist (Builder-Plan + verbundenes Stripe nötig)
      if (tier.priceId) {
        const origin = window.location.origin;
        const res = await base44.functions.invoke("create-checkout", {
          priceId: tier.priceId,
          successUrl: `${origin}/buchen`,
          cancelUrl: `${origin}/buchen`,
        });
        const url = res?.data?.url;
        if (url) {
          await base44.entities.RoomBooking.create(bookingData);
          window.location.href = url;
          return;
        }
      }
      // Noch nicht eingerichtet: direkte Buchung (bestehender Ablauf)
      await base44.entities.RoomBooking.create(bookingData);
      setSuccess("Buchung bestätigt! Wir freuen uns auf dich.");
      setNotes("");
      const w = await fetchWeek(weekStart);
      setWeekBookings(w);
    } catch (err) {
      setError("Beim Speichern ist etwas schiefgelaufen. Bitte versuche es erneut.");
    }
    setSubmitting(false);
  };

  const onSelectSlot = (rid, startHour, endHour) => {
    setRoomId(rid);
    setTierKey("hour");
    setStart(String(startHour).padStart(2, "0"));
    setEnd(String(endHour).padStart(2, "0"));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addSelection = (rid, date, startHour, endHour) => {
    const r = BOOKABLE.find((x) => x.id === rid) || BOOKABLE[0];
    const conflict = multi.some(
      (m) =>
        m.room_id === rid &&
        m.date === date &&
        !(endHour <= toNum(m.start) || toNum(m.end) <= startHour)
    );
    if (conflict) return;
    const hours = endHour - startHour;
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `s${Date.now()}${Math.random()}`;
    setMulti((prev) => [
      ...prev,
      {
        id,
        room_id: rid,
        room_label: r.label,
        date,
        start: String(startHour).padStart(2, "0"),
        end: String(endHour).padStart(2, "0"),
        hours,
        total: hours * r.pricing[0].amount,
      },
    ]);
  };

  const removeSelection = (id) =>
    setMulti((prev) => prev.filter((m) => m.id !== id));
  const clearMulti = () => setMulti([]);
  const multiTotal = multi.reduce((s, m) => s + m.total, 0);

  const bookMulti = async () => {
    setError("");
    setSuccess("");
    if (multi.length === 0) return;
    setSubmitting(true);
    try {
      for (const m of multi) {
        const existing = await base44.entities.RoomBooking.filter(
          { date: m.date, room_id: m.room_id, status: "confirmed" },
          "-created_date",
          200
        );
        const ms = toNum(m.start);
        const me = toNum(m.end);
        const conflict = existing.some((b) => {
          const bs = toNum((b.start_time || "").slice(0, 2));
          const be = toNum((b.end_time || "").slice(0, 2));
          return ms < be && bs < me;
        });
        if (conflict) {
          setError(
            `${m.room_label} am ${fmtDate(m.date)} ${m.start}:00–${m.end}:00 ist nicht mehr frei.`
          );
          setSubmitting(false);
          return;
        }
      }
      const records = multi.map((m) => ({
        room_id: m.room_id,
        room_name: m.room_label,
        date: m.date,
        start_time: m.start,
        end_time: m.end,
        status: "confirmed",
        notes: "Mehrfachbuchung",
      }));
      await base44.entities.RoomBooking.bulkCreate(records);
      setSuccess(
        `${records.length} Buchung(en) bestätigt! Wir freuen uns auf dich.`
      );
      setMulti([]);
      const w = await fetchWeek(weekStart);
      setWeekBookings(w);
    } catch (err) {
      setError("Beim Speichern ist etwas schiefgelaufen. Bitte versuche es erneut.");
    }
    setSubmitting(false);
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
          <h1 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Sprechzimmer für dein Setting sichern.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Wähle ein Sprechzimmer, Datum und Uhrzeit – stundenweise, ohne Fixkosten.
            Belegte Zeiten siehst du in der Wochenübersicht und kannst du direkt vermeiden.
          </p>
        </div>

        {/* Modus-Auswahl */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setMode("single")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                mode === "single"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Einzeltermin
            </button>
            <button
              type="button"
              onClick={() => setMode("multi")}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                mode === "multi"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mehrfachauswahl
            </button>
          </div>
        </div>

        {/* Availability calendar (week view) */}
        <BookingCalendar
          rooms={BOOKABLE}
          weekStart={weekStart}
          selectedDate={selectedDate}
          weekBookings={weekBookings}
          loading={loadingWeek}
          mode={mode}
          multiSelections={multi}
          onPrevWeek={onPrevWeek}
          onNextWeek={onNextWeek}
          onSelectDate={onSelectDate}
          onSelectSlot={onSelectSlot}
          onAddSelection={addSelection}
        />

        {mode === "single" ? (
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Buchungsformular */}
            <form
              ref={formRef}
              onSubmit={onSubmit}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <h2 className="font-body text-2xl tracking-tight">Deine Buchung</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sprechzimmer, Datum & Tarif wählen – wir bestätigen sofort.
              </p>

              {/* Raum */}
              <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Sprechzimmer
                </label>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {BOOKABLE.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoomId(r.id)}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${
                        roomId === r.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      <div className="text-sm font-semibold">{r.label}</div>
                      <div className="text-xs text-muted-foreground">{r.subtitle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Datum */}
              <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Datum
                </label>
                <div className="mt-2 flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-muted-foreground" />
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={onDateInput}
                    min={todayISO}
                    className="max-w-[200px]"
                  />
                </div>
              </div>

              {/* Tarif */}
              <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Tarif
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {room.pricing.map((p) => (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setTierKey(p.key)}
                      className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                        tierKey === p.key
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:border-primary/40"
                      }`}
                    >
                      {p.label} · {p.price}
                    </button>
                  ))}
                </div>
              </div>

              {/* Zeit – nur bei Stundentakt wählbar */}
              {tier.key === "hour" && (
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Von
                    </label>
                    <select
                      value={start}
                      onChange={(e) => setStart(e.target.value)}
                      className="mt-2 h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                    >
                      {Array.from({ length: 13 }, (_, i) => i + 8).map((h) => (
                        <option key={h} value={String(h).padStart(2, "0")}>
                          {String(h).padStart(2, "0")}:00
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Bis
                    </label>
                    <select
                      value={end}
                      onChange={(e) => setEnd(e.target.value)}
                      className="mt-2 h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                    >
                      {endOptions.map((h) => (
                        <option key={h} value={h}>
                          {h}:00
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {tier.key === "half" && (
                <div className="mt-6">
                  <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Zeitraum
                  </label>
                  <div className="mt-2 flex gap-2">
                    {[
                      { k: "am", t: "Vormittag (08–14)" },
                      { k: "pm", t: "Nachmittag (14–20)" },
                    ].map((o) => (
                      <button
                        key={o.k}
                        type="button"
                        onClick={() => setHalfPeriod(o.k)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                          halfPeriod === o.k
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        {o.t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Notiz */}
              <div className="mt-6">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Notiz (optional)
                </label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="z. B. Anliegen oder Anzahl Personen"
                  className="mt-2"
                />
              </div>

              {overlap && (
                <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-2 text-sm text-destructive">
                  Dieser Zeitraum ist bereits belegt. Bitte wähle eine andere Zeit.
                </p>
              )}
              {error && (
                <p className="mt-4 rounded-xl bg-destructive/10 px-4 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}
              {success && (
                <p className="mt-4 flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2 text-sm text-primary">
                  <CheckCircle2 className="h-4 w-4" /> {success}
                </p>
              )}

              <Button
                type="submit"
                disabled={submitting || overlap}
                className="mt-6 w-full"
                size="lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> wird gespeichert…
                  </>
                ) : (
                  <>Buchung bestätigen — {computed.total}€</>
                )}
              </Button>
            </form>

            {/* Zimmer-Vorschau */}
            <aside className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              {roomPhoto(room.id) ? (
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={roomPhoto(room.id)}
                    alt={room.label}
                    className="aspect-[4/3] w-full"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-muted text-sm text-muted-foreground">
                  Kein Bild
                </div>
              )}
              <h3 className="mt-5 font-body text-xl tracking-tight">{room.label}</h3>
              <p className="text-sm text-muted-foreground">{room.subtitle}</p>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Datum</dt>
                  <dd className="font-medium">{fmtDate(selectedDate)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> Zeit
                  </dt>
                  <dd className="font-medium">
                    {computed.start}:00 – {computed.end}:00
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Tarif</dt>
                  <dd className="font-medium">{tier.label}</dd>
                </div>
                <div className="mt-2 border-t border-border pt-3 flex items-center justify-between">
                  <dt className="text-sm text-muted-foreground">Gesamt</dt>
                  <dd className="font-body text-2xl font-semibold text-primary">
                    {computed.total}€
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-2xl">
            <MultiSummary
              selections={multi}
              onRemove={removeSelection}
              onClear={clearMulti}
              total={multiTotal}
              onBook={bookMulti}
              submitting={submitting}
              error={error}
              success={success}
            />
          </div>
        )}
      </main>
    </div>
  );
}