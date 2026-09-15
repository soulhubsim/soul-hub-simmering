import { motion } from "framer-motion";
import {
  Wifi,
  Coffee,
  Sun,
  PawPrint,
  DoorClosed,
  CalendarClock,
  Users,
  Lightbulb,
} from "lucide-react";

const ITEMS = [
  { icon: Wifi, title: "Schnelles WLAN", text: "Stabile, schnelle Verbindung für Videocalls und großen Durchsatz." },
  { icon: Coffee, title: "Küche & Kaffee", text: "Voll ausgestattete Küche mit Esstisch – Kaffee und Tee inklusive." },
  { icon: Sun, title: "Sonnige Terrasse", text: "Pflanzenreiche Terrasse zum Durchatmen und Arbeiten im Freien." },
  { icon: PawPrint, title: "Haustierfreundlich", text: "Dein freundlicher Begleiter auf vier Pfoten ist herzlich willkommen." },
  { icon: DoorClosed, title: "Flexible Räume", text: "Vom Fokusplatz über Besprechungsräume bis zum Behandlungsraum." },
  { icon: CalendarClock, title: "Flexible Zeiten", text: "Tagespässe und Monatsplätze – ganz nach deinem Rhythmus." },
  { icon: Users, title: "Community", text: "Regelmäßige Begegnungen, austausch und gemeinsame Projekte." },
  { icon: Lightbulb, title: "Licht & Atmosphäre", text: "Viel Tageslicht und warme, freundliche Farben rund um deinen Platz." },
];

export default function Amenities() {
  return (
    <section id="ausstattung" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Ausstattung</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Alles drin, was du für einen guten Tag brauchst.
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