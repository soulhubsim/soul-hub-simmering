import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Loader2 } from "lucide-react";

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 08:00 – 20:00
const DOW = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

const toISO = (dt) =>
  `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(
    dt.getDate()
  ).padStart(2, "0")}`;
const addDays = (dt, n) => {
  const r = new Date(dt);
  r.setDate(dt.getDate() + n);
  return r;
};
const getISOWeek = (dt) => {
  const d = new Date(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()));
  const dayNum = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - dayNum + 3);
  const firstThu = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  return (
    1 +
    Math.round(
      (d - firstThu) / 86400000 - 3 + (firstThu.getUTCDay() + 6) % 7
    ) /
      7
  );
};
const fmtLong = (dStr) => {
  if (!dStr) return "";
  const dt = new Date(dStr + "T00:00:00");
  return dt.toLocaleDateString("de-AT", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export default function BookingCalendar({
  room,
  weekStart,
  selectedDate,
  weekBookings,
  loading,
  multiSelections = [],
  onPrevWeek,
  onNextWeek,
  onSelectDate,
  onAddSelection,
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const kw = getISOWeek(weekStart);
  const todayISO = toISO(new Date());
  const dayBookings = weekBookings.filter(
    (b) => b.date === selectedDate && b.room_id === room.id
  );

  const occupied = (hour) =>
    dayBookings.find((b) => {
      const bs = parseInt((b.start_time || "").slice(0, 2), 10);
      const be = parseInt((b.end_time || "").slice(0, 2), 10);
      return bs <= hour && hour < be;
    });

  // Drag-to-select über mehrere Stunden innerhalb des Tages
  const [drag, setDrag] = useState(null); // { anchor, lo, hi }

  const selectedAt = (hour) =>
    multiSelections.find((m) => {
      if (m.room_id !== room.id || m.date !== selectedDate) return false;
      const ms = parseInt((m.start || "").slice(0, 2), 10);
      const me = parseInt((m.end || "").slice(0, 2), 10);
      return ms <= hour && hour < me;
    });

  const taken = (hour) => occupied(hour) || !!selectedAt(hour);

  const clampRange = (anchor, target) => {
    if (target >= anchor) {
      let end = target;
      for (let k = anchor; k <= target; k++) {
        if (taken(k)) { end = k - 1; break; }
      }
      if (end < anchor) end = anchor;
      return [anchor, end];
    }
    let begin = target;
    for (let k = anchor; k >= target; k--) {
      if (taken(k)) { begin = k + 1; break; }
    }
    if (begin > anchor) begin = anchor;
    return [begin, anchor];
  };

  const inDrag = (h) => drag && h >= drag.lo && h <= drag.hi;

  const startDrag = (e, h) => {
    e.preventDefault();
    setDrag({ anchor: h, lo: h, hi: h });
  };

  const onPointerMove = (e) => {
    if (!drag) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cell = el?.closest?.("[data-hour]");
    if (!cell) return;
    const h = parseInt(cell.getAttribute("data-hour"), 10);
    if (h === drag.lo && h === drag.hi) return;
    const [lo, hi] = clampRange(drag.anchor, h);
    setDrag((d) => ({ ...d, lo, hi }));
  };

  const onPointerUp = () => {
    if (!drag) return;
    const { lo, hi } = drag;
    setDrag(null);
    onAddSelection?.(room.id, selectedDate, lo, hi + 1);
  };

  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-body text-xl tracking-tight md:text-2xl">
            {room.label}
          </h2>
          <p className="text-xs text-muted-foreground">
            {fmtLong(selectedDate)} · KW {kw}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-primary/20 bg-primary/15" /> frei
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-secondary" /> belegt
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> gewählt
          </span>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        </div>
      </div>

      {/* Week navigation + day strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrevWeek}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Vorige Woche"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center text-xs font-semibold">
            KW {kw}
          </span>
          <button
            type="button"
            onClick={onNextWeek}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Nächste Woche"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1">
          {days.map((dt, i) => {
            const ds = toISO(dt);
            const active = ds === selectedDate;
            const isToday = ds === todayISO;
            return (
              <button
                key={ds}
                type="button"
                onClick={() => onSelectDate(ds)}
                className={`flex w-9 flex-col items-center rounded-lg border px-0.5 py-1 transition ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <span
                  className={`text-[10px] font-medium leading-none ${
                    active ? "text-primary-foreground/80" : "text-muted-foreground"
                  }`}
                >
                  {DOW[i]}
                </span>
                <span className="mt-0.5 text-xs font-semibold leading-none">
                  {dt.getDate()}
                </span>
                {isToday && !active && (
                  <span className="mt-0.5 h-1 w-1 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline: this room × hours for the selected day */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-3 overflow-x-auto rounded-2xl border border-border bg-card p-3 shadow-sm"
      >
        <div
          className="min-w-[560px] select-none"
          style={{ touchAction: "none" }}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {/* hour header */}
          <div className="flex gap-1 pb-1">
            {HOURS.map((h) => (
              <div
                key={h}
                className="flex-1 text-center text-[10px] font-medium text-muted-foreground"
              >
                {String(h).padStart(2, "0")}
              </div>
            ))}
          </div>

          {/* hour cells */}
          <div className="flex gap-1">
            {HOURS.map((h) => {
              const occ = occupied(h);
              if (occ) {
                return (
                  <div
                    key={h}
                    className="flex h-12 flex-1 items-center justify-center rounded-md bg-secondary text-[10px] font-medium text-secondary-foreground"
                    title={`${occ.start_time}:00–${occ.end_time}:00 belegt`}
                  >
                    belegt
                  </div>
                );
              }
              const own = selectedAt(h);
              if (own) {
                return (
                  <div
                    key={h}
                    className="flex h-12 flex-1 flex-col items-center justify-center rounded-md bg-primary text-primary-foreground"
                    title={`${own.start}:00–${own.end}:00 gewählt`}
                  >
                    <span className="text-[11px] font-semibold leading-none">
                      {String(h).padStart(2, "0")}:00
                    </span>
                    <span className="mt-0.5 text-[9px] leading-none opacity-85">
                      gewählt
                    </span>
                  </div>
                );
              }
              const sel = inDrag(h);
              return (
                <div
                  key={h}
                  data-hour={h}
                  onPointerDown={(e) => startDrag(e, h)}
                  className={`flex h-12 flex-1 cursor-pointer items-center justify-center rounded-md border text-[10px] font-medium transition ${
                    sel
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/20 bg-primary/5 text-primary/60 hover:bg-primary/15 hover:text-primary"
                  }`}
                >
                  {sel ? `${h}:00` : "frei"}
                </div>
              );
            })}
          </div>
        </div>

        <p className="mt-2 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Tipp: Ziehe über freie Stunden – wechsle den Tag für weitere Auswahlen.
        </p>
      </motion.div>
    </section>
  );
}