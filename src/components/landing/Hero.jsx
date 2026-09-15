import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Image } from "@/components/ui/image";

const PHOTOS =
  "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

export default function Hero() {
  return (
    <section id="start" className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Neueröffnung in Simmering · Wien 1110
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
              Ein heller Ort zum&nbsp;<span className="text-primary">Arbeiten</span> &amp; Begegnen.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              Mitten in Simmering entsteht ein freundlicher Co-Working Space –
              mit hellen Räumen, sonniger Terrasse, voller Küche und Platz für
              Fokus, Austausch und gute Ideen.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href="#kontakt">Führung anfragen <ArrowRight className="ml-1.5 h-4 w-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-border bg-transparent">
                <a href="#r%C3%A4ume">Räume ansehen</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-tr-[3.5rem] shadow-xl ring-1 ring-border">
              <Image
                src={`${PHOTOS}/e40a78cfb_enhanced_image_101427.png`}
                fittingType="fill"
                alt="Sonnige Terrasse des Co-Working Spaces"
                className="h-full w-full"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden aspect-square w-36 overflow-hidden rounded-2xl border-4 border-background shadow-lg sm:block">
              <Image
                src={`${PHOTOS}/848dbe3f7_enhanced_image_102604.png`}
                fittingType="fill"
                alt="Heller Raum mit Tischen und Sitzplätzen"
                className="h-full w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}