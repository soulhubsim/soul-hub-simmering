import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";

const BASE =
  "https://media.base44.com/images/public/6a900c13ae6a04eb84ed43fd";

const IMAGES = [
  { src: "848dbe3f7_enhanced_image_102604.png", label: "Lounge & Arbeitsbereich", span: "md:col-span-2 md:row-span-2", ar: "aspect-[4/5]" },
  { src: "485df3134_enhanced_image_102455.png", label: "Bibliotheksecke", span: "", ar: "aspect-square" },
  { src: "20c905c03_enhanced_image_101438.png", label: "Küche & Esstisch", span: "", ar: "aspect-square" },
  { src: "8d228b508_enhanced_image_103320.png", label: "Eingang & Garderobe", span: "", ar: "aspect-square" },
  { src: "7c3f35ba5_enhanced_image_103602.png", label: "Großer Meetingraum mit Platz bis zu 6 Tischen", span: "md:col-span-2", ar: "aspect-[16/9]" },
  { src: "d297373e1_enhanced_image_103206.png", label: "Großer Meetingraum – zweite Ansicht", span: "md:col-span-2", ar: "aspect-[16/9]" },
  { src: "d0f3a1892_enhanced_image_103251.png", label: "Flexible Behandlungszonen", span: "md:col-span-2", ar: "aspect-[16/9]" },
  { src: "a73158e33_enhanced_image_103531.png", label: "Behandlungsraum / Therapieraum & kleines Büro", span: "md:col-span-2", ar: "aspect-[16/9]" },
];

export default function Gallery() {
  return (
    <section id="räume" className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Unsere Räume</p>
            <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
              Hell, freundlich, flexibel – ein erster Rundgang.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Vom ruhigen Behandlungsraum über die offene Lounge bis zur Küche:
            jeder Winkel lädt zum Bleiben ein.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[240px]">
          {IMAGES.map((img, i) => (
            <motion.figure
              key={img.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className={`group relative overflow-hidden rounded-3xl border border-border shadow-sm ${img.span}`}
            >
              <Image
                src={`${BASE}/${img.src}`}
                fittingType="fill"
                alt={img.label}
                className="h-full w-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute bottom-4 left-4 translate-y-2 text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {img.label}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}