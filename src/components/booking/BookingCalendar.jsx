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
  rooms,
  weekStart,
  selectedDate,
  weekBookings,
  loading,
  mode = "single",
  multiSelections = [],
  onPrevWeek,
  onNextWeek,
  onSelectDate,
  onSelectSlot,
  onAddSelection,
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const kw = getISOWeek(weekStart);
  const rangeStr = `${days[0].toLocaleDateString("de-AT", {
    day: "2-digit",
    month: "short",
  })} – ${days[6].toLocaleDateString("de-AT", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })}`;
  const todayISO = toISO(new Date());
  const dayBookings = weekBookings.filter((b) => b.date === selectedDate);

  const occupied = (roomId, hour) =>
    dayBookings.find((b) => {
      if (b.room_id !== roomId) return false;
      const bs = parseInt((b.start_time || "").slice(0, 2), 10);
      const be = parseInt((b.end_time || "").slice(0, 2), 10);
      return bs <= hour && hour < be;
    });

  // Drag-to-select über mehrere Stunden innerhalb einer Zimmer-Spalte
  const [drag, setDrag] = useState(null); // { roomId, anchor, lo, hi }

  const selectedAt = (roomId, hour) =>
    multiSelections.find((m) => {
      if (m.room_id !== roomId || m.date !== selectedDate) return false;
      const ms = parseInt((m.start || "").slice(0, 2), 10);
      const me = parseInt((m.end || "").slice(0, 2), 10);
      return ms <= hour && hour < me;
    });

  const taken = (roomId, hour) => occupied(roomId, hour) || !!selectedAt(roomId, hour);

  const clampRange = (roomId, anchor, target) => {
    if (target >= anchor) {
      let end = target;
      for (let k = anchor; k <= target; k++) {
        if (taken(roomId, k)) { end = k - 1; break; }
      }
      if (end < anchor) end = anchor;
      return [anchor, end];
    }
    let begin = target;
    for (let k = anchor; k >= target; k--) {
      if (taken(roomId, k)) { begin = k + 1; break; }
    }
    if (begin > anchor) begin = anchor;
    return [begin, anchor];
  };

  const inDrag = (roomId, h) => {
    if (!drag || drag.roomId !== roomId) return false;
    return h >= drag.lo && h <= drag.hi;
  };

  const startDrag = (e, roomId, h) => {
    e.preventDefault();
    setDrag({ roomId, anchor: h, lo: h, hi: h });
  };

  const onPointerMove = (e) => {
    if (!drag) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cell = el?.closest?.("[data-room][data-hour]");
    if (!cell) return;
    const roomId = cell.getAttribute("data-room");
    if (roomId !== drag.roomId) return;
    const h = parseInt(cell.getAttribute("data-hour"), 10);
    if (h === drag.lo && h === drag.hi) return;
    const [lo, hi] = clampRange(drag.roomId, drag.anchor, h);
    setDrag((d) => ({ ...d, lo, hi }));
  };

  const onPointerUp = () => {
    if (!drag) return;
    const { roomId, lo, hi } = drag;
    setDrag(null);
    if (mode === "multi") {
      onAddSelection?.(roomId, selectedDate, lo, hi + 1);
    } else {
      onSelectSlot(roomId, lo, hi + 1);
    }
  };

  return (
    <section className="mt-14">
      <div className="flex flex-col items-center gap-3 text-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Verfügbarkeit
          </p>
          <h2 className="mt-2 font-body text-2xl tracking-tight md:text-3xl">
            Belegung – KW {kw}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {rangeStr} · ausgewählt: {fmtLong(selectedDate)}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-primary/15" /> frei
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm bg-secondary" /> belegt
          </span>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        </div>
      </div>

      {/* Week navigation + day strip */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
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

      {/* Grid: rooms × hours for the selected day */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-5 w-full overflow-x-auto rounded-3xl border border-border bg-card p-4 shadow-sm md:p-5"
      >
        <div
          className="min-w-[640px] select-none"
          style={{ touchAction: "none" }}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
        >
          {/* header row */}
          <div className="grid grid-cols-[60px_repeat(5,1fr)] gap-1 pb-2">
            <div />
            {rooms.map((r) => (
              <div key={r.id} className="px-1 text-center">
                <div className="text-xs font-semibold leading-tight">{r.label}</div>
              </div>
            ))}
          </div>

          {/* hour rows */}
          {HOURS.map((h) => (
            <div
              key={h}
              className="grid grid-cols-[60px_repeat(5,1fr)] gap-1 pb-1"
            >
              <div className="flex items-center justify-end pr-2 text-xs font-medium text-muted-foreground">
                {String(h).padStart(2, "0")}
              </div>
              {rooms.map((r) => {
                const occ = occupied(r.id, h);
                if (occ) {
                  return (
                    <div
                      key={r.id}
                      className="flex h-7 items-center justify-center rounded-md bg-secondary text-[11px] font-medium text-secondary-foreground"
                      title={`${occ.start_time}–${occ.end_time} belegt`}
                    >
                      {occ.start_time}–{occ.end_time}
                    </div>
                  );
                }
                const own = mode === "multi" ? selectedAt(r.id, h) : null;
                if (own) {
                  return (
                    <div
                      key={r.id}
                      className="h-7 rounded-md bg-primary/80"
                      title={`${own.start}:00–${own.end}:00 gewählt`}
                    />
                  );
                }
                const sel = inDrag(r.id, h);
                return (
                  <div
                    key={r.id}
                    data-room={r.id}
                    data-hour={h}
                    onPointerDown={(e) => startDrag(e, r.id, h)}
                    className={`flex h-7 cursor-pointer items-center justify-center rounded-md border text-[11px] font-medium transition ${
                      sel
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-primary/20 bg-primary/5 text-primary/70 hover:bg-primary/15 hover:text-primary"
                    }`}
                  >
                    {sel ? `${h}:00` : "frei"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Tipp:{" "}
          {mode === "multi"
            ? "Ziehe über freie Stunden, um Termine zu sammeln – wechsle den Tag für weitere Auswahlen."
            : "Ziehe mit der Maus über mehrere Stunden, um einen Zeitraum auszuwählen."}
        </p>
      </motion.div>
    </section>
  );
}