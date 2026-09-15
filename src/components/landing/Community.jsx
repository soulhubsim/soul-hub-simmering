import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const POINTS = [
  "Regelmäßige Community-Abende",
  "Raum für eigene Vorträge & Gruppenformate",
  "Kooperationen mit anderen Praktiker:innen im Haus",
];

export default function Community() {
  return (
    <section id="community" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Community</p>
            <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
              Mehr als ein Raum – ein Netzwerk.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Soul Hub soll der Ort werden, an dem sich Therapeut:innen und
              Berater:innen aus Simmering und Wien treffen: bei offenen
              Austausch-Abenden, gemeinsamen Fortbildungen oder einfach beim
              Kaffee in der Küche. Synergien entstehen dort, wo man sich kennt –
              genau dafür ist hier Platz.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {POINTS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}