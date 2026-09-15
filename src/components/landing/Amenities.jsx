import { motion } from "framer-motion";
import {
  ShieldCheck,
  Coffee,
  Sun,
  PawPrint,
  CalendarClock,
  Users,
  Mail,
  Lightbulb,
} from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, title: "Ruhe & Diskretion", text: "Schallgedämmte Räume für ungestörte, vertrauliche Gespräche." },
  { icon: Coffee, title: "Küche & Kaffee", text: "Voll ausgestattete Küche – Kaffee & Tee inklusive." },
  { icon: Sun, title: "Sonnige Terrasse", text: "Pflanzenreiche Terrasse zum Durchatmen zwischen zwei Terminen." },
  { icon: CalendarClock, title: "Flexible Zeiten", text: "Stundenweise, tageweise oder als fixer Praxisraum." },
  { icon: PawPrint, title: "Haustierfreundlich", text: "Dein vierbeiniger Begleiter ist herzlich willkommen." },
  { icon: Users, title: "Community-Events", text: "Vernetzung, Austausch und gemeinsame Formate mit Kolleg:innen." },
  { icon: Mail, title: "Postadresse möglich", text: "Für alle mit festem Raum: professionelle Praxisadresse." },
  { icon: Lightbulb, title: "Licht & Atmosphäre", text: "Viel Tageslicht, warme Farben – kein Klinikgefühl." },
];

export default function Amenities() {
  return (
    <section id="ausstattung" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Ausstattung</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Alles, was ein gutes Setting braucht.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}