import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { base44 } from "@/api/base44Client";
import BookingCalendar from "@/components/booking/BookingCalendar";
import MultiSummary from "@/components/booking/MultiSummary";
import RoomPicker from "@/components/booking/RoomPicker";

const toNum = (h) => parseInt(h, 10);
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

const SPRECH_HOURLY = 18;
const MEETING_HOURLY = 27;
const BOOKABLE = [
  { id: "buero1", label: "Sprechzimmer 1", subtitle: "Heller Beratungsraum", hourly: SPRECH_HOURLY },
  { id: "buero2", label: "Sprechzimmer 2", subtitle: "Ruhiger Beratungsraum", hourly: SPRECH_HOURLY },
  { id: "buero3", label: "Sprechzimmer 3", subtitle: "Praxis & Behandlung", hourly: SPRECH_HOURLY },
  { id: "buero4", label: "Sprechzimmer 4", subtitle: "Flexibler Beratungsraum", hourly: SPRECH_HOURLY },
  { id: "meeting", label: "Meeting- & Veranstaltungsraum", subtitle: "Großzügiger Raum für Gruppen", hourly: MEETING_HOURLY },
];

export default function Buchen() {
  const todayISO = toISO(new Date());
  const [roomId, setRoomId] = useState(BOOKABLE[0].id);
  const [weekStart, setWeekStart] = useState(mondayOf(todayISO));
  const [weekBookings, setWeekBookings] = useState([]);
  const [loadingWeek, setLoadingWeek] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [multi, setMulti] = useState([]);

  const activeRoom = BOOKABLE.find((r) => r.id === roomId) || BOOKABLE[0];
  const weekStartISO = toISO(weekStart);

  const fetchWeek = async (ws) => {
    const days = Array.from({ length: 7 }, (_, i) => toISO(addDays(ws, i)));
    const results = await Promise.all(
      days.map((d) =>
        base44.entities.RoomBooking.filter(
          { date: d, status: { $in: ["pending", "confirmed"] } },
          "-created_date",
          200
        )
      )
    );
    return results.flat();
  };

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
        total: hours * r.hourly,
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

    // Stripe Checkout muss als eigene Seite öffnen – im Vorschau-Frame
    // daher synchron im Klick, damit Pop-up-Blocker die Aktion zulassen.
    const isFramed = window.self !== window.top;
    const checkoutTab = isFramed ? window.open("", "_blank") : null;
    if (isFramed && !checkoutTab) {
      setError("Bitte erlaube Pop-ups in deinem Browser, um zur Zahlung zu gelangen.");
      return;
    }
    if (checkoutTab) checkoutTab.opener = null;

    setSubmitting(true);
    try {
      const res = await base44.functions.invoke("createBookingCheckout", {
        slots: multi.map((m) => ({
          room_id: m.room_id,
          date: m.date,
          start: toNum(m.start),
          end: toNum(m.end),
        })),
      });
      const url = res.data?.url;
      if (!url) throw new Error("Keine Zahlungsseite erhalten.");
      setMulti([]);
      if (checkoutTab) checkoutTab.location.replace(url);
      else window.location.assign(url);
    } catch (err) {
      checkoutTab?.close();
      setError(
        err?.response?.data?.error ||
          "Die Zahlung konnte nicht gestartet werden. Bitte versuche es erneut."
      );
    }
    setSubmitting(false);
  };

  // Rückkehr von Stripe auswerten (Erfolg / Abbruch)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const state = params.get("checkout");
    if (!state) return;
    if (state === "success") {
      setSuccess(
        "Zahlung erfolgreich – deine Buchung ist bestätigt. Wir freuen uns auf dich!"
      );
    } else if (state === "cancelled") {
      setError("Die Zahlung wurde abgebrochen. Es wurde nichts gebucht.");
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("checkout");
    url.searchParams.delete("session_id");
    window.history.replaceState({}, "", url.toString());
  }, []);

  const onPrevWeek = () => setWeekStart(addDays(weekStart, -7));
  const onNextWeek = () => setWeekStart(addDays(weekStart, 7));

  return (
    <div className="min-h-screen bg-background">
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

      <main className="mx-auto max-w-7xl px-5 py-10 md:py-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Buchung</p>
          <h1 className="mt-2 font-body text-3xl leading-tight tracking-tight md:text-4xl text-balance">
            Sprechzimmer für dein Setting sichern.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            Wähle ein Sprechzimmer, sieh dir kurz die Fotos an und ziehe im
            Kalender über freie Stunden – auch mehrere Tage in einer Buchung.
          </p>
          <p className="mt-3 text-base text-muted-foreground">
            Zahle was du nutzt.{" "}
            <Link to="/preisliste" className="font-medium text-primary underline-offset-4 hover:underline">
              Zur Preisliste
            </Link>
          </p>
        </div>

        <RoomPicker rooms={BOOKABLE} value={roomId} onSelect={setRoomId} />

        <BookingCalendar
          room={activeRoom}
          weekStart={weekStart}
          weekBookings={weekBookings}
          loading={loadingWeek}
          multiSelections={multi}
          onPrevWeek={onPrevWeek}
          onNextWeek={onNextWeek}
          onAddSelection={addSelection}
        />

        <div className="mt-8">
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
      </main>
    </div>
  );
}