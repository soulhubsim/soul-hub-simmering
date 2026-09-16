import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Sitzungsraum",
    price: "ab 18 €",
    period: "/ Stunde",
    tagline: "Für einzelne Termine",
    features: ["Behandlungsraum nach Verfügbarkeit", "WLAN & Kaffee", "Küchenmitgliedschaft", "Terrassennutzung"],
    highlight: false,
  },
  {
    name: "Praxisraum fix",
    price: "ab 189 €",
    period: "/ Monat",
    tagline: "Dein eigener Stammraum",
    features: ["Fixer Praxisraum", "Erweiterter Zugang", "Postannahme / Praxisadresse", "Bevorzugter Zugang zum Gruppenraum", "Community-Events"],
    highlight: true,
  },
  {
    name: "Gruppen- & Eventraum",
    price: "27 €",
    period: "/ Stunde",
    tagline: "Für Workshops & Vorträge",
    features: ["Bis zu 35 Personen", "Beamer & Flipchart", "Flexible Bestuhlung"],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="preise" className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Preise</p>
          <h2 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Faire Modelle – von der einzelnen Sitzung bis zur festen Praxis.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Alle Preise inklusive WLAN, Kaffee &amp; Nutzung der Gemeinschaftsflächen.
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
              <h3 className="font-body text-2xl font-semibold">{p.name}</h3>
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