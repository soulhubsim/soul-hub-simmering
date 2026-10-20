import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const BERATUNG = [
  { label: "Einzelstunden", price: "18 €", note: "Mo–So 08.00–22.00 Uhr" },
  { label: "Ausbildungspraxis", price: "15 €", note: "Mo–So 08.00–22.00 Uhr" },
  { label: "Halbtag", price: "63 €", note: "Mo–So 08.00–14.00 und 14.00–22.00 je Zeitraum" },
  { label: "Tag", price: "90 €", note: "Mo–So 08.00–22.00 pro Tag" },
  { label: "Pauschaler Halbtag (−36 %)", price: "135 €", note: "6 Std. wöchentlich pro Monat, fixer Raum" },
  { label: "Pauschaler Tag (−36 %)", price: "198 €", note: "Mo–So 08.00–22.00 pro Monat, fixer Raum" },
  { label: "Alleinnutzung (−27 %)", price: "720 €", note: "Mo–So 08.00–22.00 pro Monat" },
  { label: "10er-Block Einzel-Std (−18 %)", price: "144 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Ausbildung-Std (−18 %)", price: "126 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Halbtag (−18 %)", price: "513 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Tag (−18 %)", price: "739 €", note: "12 Monate ab Ausstellung gültig" },
];

const GRUPPE = [
  { label: "Einzelstunden", price: "27 €", note: "Mo–So 08.00–22.00, mind. 2 Std" },
  { label: "Halbtag", price: "90 €", note: "Mo–Fr 08.00–14.00 oder 14.00–20.00" },
  { label: "Abend", price: "63 €", note: "Mo–So 18.00–22.00 pro Abend" },
  { label: "Tag", price: "144 €", note: "Mo–So 08.00–22.00 pro Tag" },
  { label: "Wochenende (−27 %)", price: "216 €", note: "Sa & So jeweils 08.00–22.00" },
  { label: "Wochenendpauschale (−36 %)", price: "289 €", note: "Freitag ab 14.00 bis Sonntag 22.00" },
  { label: "Aufstellungspauschale", price: "126 €", note: "Mo–So 08.00–22.00 pro Tag" },
  { label: "Ausbildungen & Gruppen", price: "54 €", note: "Mo–So 08.00–22.00 pro 4 Std" },
  { label: "10er-Block Halbtag (−18 %)", price: "739 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Abend (−18 %)", price: "513 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Tag (−18 %)", price: "1.189 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Wochenende (−18 %)", price: "1.774 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Aufstellungen (−18 %)", price: "1.035 €", note: "12 Monate ab Ausstellung gültig" },
  { label: "10er-Block Wochenend­pauschale (−18 %)", price: "2.369 €", note: "12 Monate ab Ausstellung gültig" },
];

const LEGENDE = [
  "Alle Beratungsräume ca. 13 m² & Südseite, Brutto-/Netto-Preise, Vereinsmitglieder bevorzugt.",
  "Inkl. Betriebskosten, WLAN, Drucker, Flipchart, Teeküche – Mitteilungspflicht bei Ausfall.",
  "Pauschalen inkl. Ablage im Raum oder Gemeinschaftskasten, Terrassennutzung und Ankündigung auf der Homepage.",
  "Bei 10er-Block und Pauschalen inkl. eigener Haustor-Chip gegen 20 € Kaution.",
  "Gruppenraum inkl. Mitbenützung 100 m² Terrasse, Schwedenofen und Küche.",
  "Halbtag/Tag: spontane Buchung nach Verfügbarkeit, kostenlose Stornierung bis 24 Std vorher.",
  "10er-Blöcke sind 12 Monate ab Ausstellung gültig; inkl. Parkplatz im Haus.",
  "Erreichbarkeit: S7 Geiselbergstr., U3 Zippererstr., 71 Hauffgasse, A23 Abfahrt St. Marx.",
  "Parken: Einkaufsstraße Simmeringer Hauptstraße; sonst allg. Kurzparkzone Mo–Fr 09.00–22.00. EKZ Simmering 2 Std. kostenlos; WIPARK Enkplatz mit WIPcard 2,56 €/Std max. 12 €/Tag. Parkplatz im Haus pro Halbtag 15 € und pro Tag 21 €, Dauerparken 15 €/Tag.",
];

function PriceCard({ title, tagline, tiers, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col rounded-3xl border border-border bg-card p-8 shadow-sm"
    >
      <h3 className="font-body text-2xl font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>
      <div className="mt-6 divide-y divide-border">
        {tiers.map((t) => (
          <div key={t.label} className="flex items-start justify-between gap-6 py-3.5">
            <div>
              <div className="text-sm font-medium text-foreground">{t.label}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{t.note}</div>
            </div>
            <div className="whitespace-nowrap font-display text-xl font-semibold text-primary">{t.price}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Preisliste() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            Soul Hub<span className="text-primary">.</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Preisliste</p>
          <h1 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Energieausgleich Raumnutzung
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Faire, transparente Modelle – von der einzelnen Stunde bis zur
            festen Praxis. Alle Preise inklusive WLAN, Kaffee & Nutzung der
            Gemeinschaftsflächen.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <PriceCard
            title="Beratungsräume 1 bis 3 & 4"
            tagline="Sprechzimmer · ca. 13 m², Südseite"
            tiers={BERATUNG}
            delay={0}
          />
          <PriceCard
            title="Gruppenraum"
            tagline="Meeting- & Veranstaltungsraum · bis 35 Personen"
            tiers={GRUPPE}
            delay={0.08}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-6 rounded-3xl border border-border bg-muted/50 p-8"
        >
          <h2 className="font-body text-2xl font-semibold">Hinweise & Legende</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {LEGENDE.map((l, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                <span>{l}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Einzelvereinbarung bei längerfristiger Kooperation mit der SeelenOase Simmering. Nutze auch den
            Changemedia-Raum für Online-Arbeiten.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Reservierung:{" "}
            <a href="https://www.soulhubsimmering.at" className="text-primary underline-offset-4 hover:underline">
              www.soulhubsimmering.at
            </a>{" "}
            oder{" "}
            <a href="mailto:office@soulhubsimmering.at" className="text-primary underline-offset-4 hover:underline">
              office@soulhubsimmering.at
            </a>{" "}
            · Kontakt: Geko Richter{" "}
            <a href="tel:+436604367530" className="text-primary underline-offset-4 hover:underline">0660 / 43 67 530</a>
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center">
          <Link
            to="/buchen"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            Jetzt Raum buchen
          </Link>
        </div>
      </main>
    </div>
  );
}