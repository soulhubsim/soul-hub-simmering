import { motion } from "framer-motion";
import { Stethoscope, Heart, Compass, Sparkle, Users } from "lucide-react";

const GROUPS = [
  { icon: Stethoscope, label: "Psychotherapeut:innen" },
  { icon: Heart, label: "Sozial- & Lebensberater:innen" },
  { icon: Compass, label: "Coaches & Supervisor:innen" },
  { icon: Sparkle, label: "Energie- & Körperarbeiter:innen" },
  { icon: Users, label: "Alle mit Beratungs- oder Behandlungsbedarf im 1:1- oder Gruppensetting" },
];

export default function ForWhom() {
  return (
    <section id="für-wen" className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Für wen</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Ein Raum für alle, die Menschen begleiten.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Egal ob du in eigener Praxis arbeitest, gerade startest oder deine
            Klient:innen lieber in einem professionellen Umfeld statt zuhause
            triffst: Soul Hub gibt dir den Raum dafür – ohne die Fixkosten und
            den Aufwand einer eigenen Praxisadresse.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <g.icon className="h-5 w-5" />
              </div>
              <span className="font-medium leading-snug">{g.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}