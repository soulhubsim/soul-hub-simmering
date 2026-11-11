import { motion } from "framer-motion";
import {
  Trash2,
  CalendarDays,
  Clock,
  CheckCircle2,
  Loader2,
  Receipt,
} from "lucide-react";
import { Button } from "@/components/ui/button";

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

export default function MultiSummary({
  selections,
  onRemove,
  onClear,
  total,
  onBook,
  submitting,
  error,
  success,
}) {
  if (selections.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm"
      >
        <Receipt className="mx-auto h-8 w-8 text-muted-foreground" />
        <p className="mt-3 text-sm text-muted-foreground">
          Noch keine Auswahlen. Ziehe im Kalender über freie Stunden, um mehrere
          Termine über mehrere Tage zu sammeln.
        </p>
        {success && (
          <div className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary">
            <CheckCircle2 className="h-5 w-5 shrink-0" /> {success}
          </div>
        )}
        {error && (
          <div className="mt-4 rounded-xl bg-destructive/10 p-4 text-sm font-medium text-destructive">
            {error}
          </div>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-border bg-card p-7 shadow-sm md:p-9"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-body text-2xl font-semibold">Deine Auswahlen</h3>
        <button
          type="button"
          onClick={onClear}
          className="text-sm text-muted-foreground transition-colors hover:text-destructive"
        >
          Alle löschen
        </button>
      </div>

      <ul className="mt-5 divide-y divide-border">
        {selections.map((m) => (
          <li key={m.id} className="flex items-center gap-4 py-4">
            <div className="min-w-0 flex-1">
              <div className="font-semibold">{m.room_label}</div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {fmtDate(m.date)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {m.start}:00–{m.end}:00
                </span>
                <span>{m.hours} Std</span>
              </div>
            </div>
            <div className="font-semibold">{m.total}€</div>
            <button
              type="button"
              onClick={() => onRemove(m.id)}
              className="rounded-full p-2 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
              aria-label="Auswahl entfernen"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between rounded-2xl bg-secondary/60 px-4 py-3">
        <span className="text-sm text-muted-foreground">
          Gesamt ({selections.length} {selections.length === 1 ? "Termin" : "Termine"})
        </span>
        <span className="font-display text-2xl font-semibold">{total}€</span>
      </div>

      {error && (
        <div className="mt-4 rounded-xl bg-destructive/10 p-4 text-sm font-medium text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-primary/10 p-4 text-sm font-medium text-primary">
          <CheckCircle2 className="h-5 w-5 shrink-0" /> {success}
        </div>
      )}

      <Button
        type="button"
        onClick={onBook}
        disabled={submitting}
        className="mt-5 w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
      >
        {submitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Zahlung wird
            vorbereitet …
          </>
        ) : (
          <>Weiter zur Zahlung</>
        )}
      </Button>
      <p className="mt-2 text-xs text-muted-foreground">
        Sichere Zahlung über Stripe – Kartenzahlung, Apple Pay und Google Pay.
      </p>
    </motion.div>
  );
}