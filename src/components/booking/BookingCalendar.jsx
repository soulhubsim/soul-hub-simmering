import { motion } from "framer-motion";
import { Clock, Loader2 } from "lucide-react";

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 08:00 – 20:00

const fmtDay = (d) => {
  if (!d) return "";
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("de-AT", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export default function BookingCalendar({ rooms, date, bookings, loading, onSelectSlot }) {
  const occupied = (roomId, hour) =>
    bookings.find((b) => {
      if (b.room_id !== roomId) return false;
      const bs = parseInt((b.start_time || "").slice(0, 2), 10);
      const be = parseInt((b.end_time || "").slice(0, 2), 10);
      return bs <= hour && hour < be;
    });

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Verfügbarkeit</p>
          <h2 className="mt-2 font-display text-2xl tracking-tight md:text-3xl">
            Belegung am {fmtDay(date)}
          </h2>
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mt-6 overflow-x-auto rounded-3xl border border-border bg-card p-4 shadow-sm md:p-6"
      >
        <div className="min-w-[680px]">
          {/* header row */}
          <div className="grid grid-cols-[72px_repeat(5,1fr)] gap-1.5 pb-3">
            <div />
            {rooms.map((r) => (
              <div key={r.id} className="px-1 text-center">
                <div className="text-sm font-semibold leading-tight">{r.short}</div>
              </div>
            ))}
          </div>

          {/* hour rows */}
          {HOURS.map((h) => (
            <div
              key={h}
              className="grid grid-cols-[72px_repeat(5,1fr)] gap-1.5 pb-1.5"
            >
              <div className="flex items-start justify-end pr-2 pt-2 text-xs font-medium text-muted-foreground">
                {String(h).padStart(2, "0")}:00
              </div>
              {rooms.map((r) => {
                const occ = occupied(r.id, h);
                if (occ) {
                  return (
                    <div
                      key={r.id}
                      className="flex h-12 items-center justify-center rounded-xl bg-secondary text-xs font-medium text-secondary-foreground"
                      title={`${occ.start_time}–${occ.end_time} belegt`}
                    >
                      {occ.start_time}–{occ.end_time}
                    </div>
                  );
                }
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSelectSlot(r.id, h)}
                    className="h-12 rounded-xl border border-primary/20 bg-primary/5 text-xs font-medium text-primary/70 transition hover:bg-primary/15 hover:text-primary"
                  >
                    frei
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Tipp: Klicke auf einen freien Slot, um Raum und Uhrzeit im Formular zu übernehmen.
        </p>
      </motion.div>
    </section>
  );
}