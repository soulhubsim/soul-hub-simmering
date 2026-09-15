import { motion } from "framer-motion";
import { Sparkles, HeartHandshake, Leaf, Utensils } from "lucide-react";

const STATS = [
  { value: "5", label: "Behandlungs- & Beratungsräume" },
  { value: "145 m²", label: "Nutzfläche" },
  { value: "100 m²", label: "Terrasse" },
  { value: "flexibel", label: "Öffnungszeiten" },
  { icon: Utensils, label: "Helle Küche zum gemeinsamen Aufenthalt" },
  { value: "∞", label: "Kaffee & Tee" },
];

const VALUES = [
  {
    icon: Sparkles,
    title: "Ruhig & vertraulich",
    text: "Räume, die für das Gespräch gemacht sind – kein Großraumbüro, kein Durcheinander. Platz für Vertrauen.",
  },
  {
    icon: HeartHandshake,
    title: "Kolleg:innen statt Konkurrenz",
    text: "Ein Ort, an dem sich Therapeut:innen und Berater:innen kennenlernen, austauschen und gemeinsam wachsen – Kooperationen inklusive.",
  },
  {
    icon: Leaf,
    title: "Mit Grün & Tieren",
    text: "Sonnige Terrasse mit Pflanzen – und dein vierbeiniger Begleiter ist herzlich willkommen.",
  },
];

export default function About() {
  return (
    <section id="über-uns" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Über den Space</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Mehr als ein Raum – ein Ort zum Ankommen.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            In Simmering öffnet bald ein Ort für alle, die beruflich mit
            Menschen arbeiten: helle, ruhige Räume für Einzelsitzungen und
            Beratungen, eine Küche zum Austauschen, eine Terrasse zum
            Durchatmen zwischen zwei Terminen – und eine Gemeinschaft aus
            Kolleg:innen, die sich gegenseitig sehen, unterstützen und
            weiterbringen.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{v.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-secondary p-8 md:grid-cols-3 md:p-12">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center md:items-start">
              <div className="flex h-12 items-center font-display text-4xl font-semibold leading-none text-primary md:h-14 md:text-5xl">
                {s.icon ? <s.icon className="h-10 w-10 md:h-12 md:w-12" /> : s.value}
              </div>
              <div className="mt-3 text-sm font-medium leading-snug text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}