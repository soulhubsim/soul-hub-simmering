import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Tagespass",
    price: "19€",
    period: "/ Tag",
    tagline: "Flexibel rein & raus",
    features: ["Arbeitsplatz nach Verfügbarkeit", "WLAN & Kaffee", "Küchenmitgliedschaft", "Terrassennutzung"],
    highlight: false,
  },
  {
    name: "Festplatz",
    price: "189€",
    period: "/ Monat",
    tagline: "Dein eigener Stammplatz",
    features: ["Fixer Schreibtisch", "24/7 Zugang", "Postannahme", "Bevorzugter Meetingraum", "Community-Events"],
    highlight: true,
  },
  {
    name: "Raum mieten",
    price: "25€",
    period: "/ Stunde",
    tagline: "Für Sessionen & Besprechungen",
    features: ["Behandlungs-/Meetingraum", "Bis zu 8 Personen", "Beamer & Flipchart", "Tische & Stühle flexibel"],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="preise" className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Preise</p>
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Faire Modelle – von Tag bis Dauermiete.
          </h2>
          <p className="mt-4 text-muted-foreground">
            145 m² Fläche auf zwei Ebenen, dazu eine 100 m² große Terrasse – alle Preise inklusive WLAN, Kaffee &amp; Nutzung der Gemeinschaftsflächen.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                p.highlight
                  ? "border-primary bg-primary text-primary-foreground shadow-xl"
                  : "border-border bg-card"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  Beliebt
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {p.tagline}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-semibold">{p.price}</span>
                <span className={`text-sm ${p.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {p.period}
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className={`h-4 w-4 ${p.highlight ? "text-primary-foreground" : "text-primary"}`} />
                    <span className={p.highlight ? "text-primary-foreground" : ""}>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`mt-8 rounded-full ${
                  p.highlight
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                <a href="#kontakt">Anfragen</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}