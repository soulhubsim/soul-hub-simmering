import { motion } from "framer-motion";
import { MapPin, Clock, Train, Footprints, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import RouteMap from "@/components/landing/RouteMap";

export default function Location() {
  return (
    <section id="standort" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Standort</p>
          <h2 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Simmeringer Hauptstraße 56/6
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Im 11. Bezirk – direkt an der U3, in 10 Minuten am Stephansplatz.
            Leicht erreichbar für dich und deine Klient:innen.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm md:grid md:grid-cols-2"
        >
          <div className="h-[380px] w-full md:h-[540px]">
            <RouteMap />
          </div>

          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">Adresse</div>
                  <div className="text-muted-foreground">Simmeringer Hauptstraße 56/6 · 1110 Wien</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">Öffnungszeiten</div>
                  <div className="text-muted-foreground">Mo–Fr 8–20 Uhr · fixe und flexible Praxisräume jederzeit buchbar</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Train className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">U-Bahn Zippererstraße (U3)</div>
                  <div className="text-muted-foreground">ca. 2 Min. Fußweg zum Soul Hub</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Footprints className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">Mit der U3 zum Stephansplatz</div>
                  <div className="text-muted-foreground">ca. 10 Min. – mitten ins Zentrum</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="#kontakt">Termin für eine Führung vereinbaren</a>
              </Button>
              <a
                href="https://www.openstreetmap.org/?mlat=48.1790&mlon=16.4117#map=18/48.1790/16.4117"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Größere Karte <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}