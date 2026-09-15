import { motion } from "framer-motion";
import { MapPin, Clock, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

const BASE =
  "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

export default function Location() {
  return (
    <section id="standort" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[2rem] rounded-tr-[3.5rem] shadow-xl ring-1 ring-border"
          >
            <Image
              src={`${BASE}/0a91d8f60_enhanced_image_101433.png`}
              fittingType="fill"
              alt="Gebäude des Soul Hub, Simmeringer Hauptstraße 56/6"
              className="h-full w-full aspect-[4/3]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Standort</p>
            <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
              An der Simmeringer Hauptstraße 56/6, gut erreichbar.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Der Space liegt im 11. Bezirk – leicht erreichbar für dich und
              deine Klient:innen, mit U-Bahn, Bim und Parkplätzen in der Nähe.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Adresse</div>
                  <div className="text-muted-foreground">Simmeringer Hauptstraße 56/6 · 1110 Wien</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Öffnungszeiten</div>
                  <div className="text-muted-foreground">Mo–Fr 8–20 Uhr · Fixe Praxisräume 24/7</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Link2 className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="font-medium">Erreichbarkeit</div>
                  <div className="text-muted-foreground">U-Bahn, Bim & Bus in Gehweite</div>
                </div>
              </div>
            </div>

            <Button asChild className="mt-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <a href="#kontakt">Termin für eine Führung vereinbaren</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}