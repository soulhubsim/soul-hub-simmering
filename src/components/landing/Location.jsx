import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Train, Footprints, ExternalLink, ChevronLeft, ChevronRight, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import RouteMap from "@/components/landing/RouteMap";

const BASE = "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

export default function Location() {
  const [view, setView] = useState("map");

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
          <div className="relative h-[380px] w-full md:h-[540px]">
            {view === "map" ? (
              <RouteMap />
            ) : (
              <Image
                src={`${BASE}/0a91d8f60_enhanced_image_101433.png`}
                fittingType="fill"
                alt="Außenansicht – Soul Hub, Simmeringer Hauptstraße 56/6"
                className="h-full w-full"
              />
            )}

            <div className="absolute bottom-3 left-1/2 z-[1000] flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur">
              <span className={view === "map" ? "text-foreground" : "text-muted-foreground"}>Karte</span>
              <span className="text-border">·</span>
              <span className={view === "photo" ? "text-foreground" : "text-muted-foreground"}>Außenansicht</span>
            </div>

            <button
              type="button"
              onClick={() => setView((v) => (v === "map" ? "photo" : "map"))}
              aria-label={view === "map" ? "Außenansicht zeigen" : "Karte zeigen"}
              className="absolute right-3 top-3 z-[1000] flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm backdrop-blur transition hover:border-primary hover:text-primary"
            >
              {view === "map" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex flex-col justify-center p-7 md:p-10">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">Betreiber</div>
                  <div className="text-muted-foreground">Gernot &bdquo;Geko Richter&ldquo; Klopcic</div>
                </div>
              </div>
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
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <div className="font-medium">Telefon</div>
                  <div className="text-muted-foreground">
                    <a href="tel:+436604367530" className="text-primary underline-offset-4 hover:underline">+43 660 436 75 30</a>
                  </div>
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