import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { ROOMS, BASE_PHOTOS } from "@/data/rooms";

const ROOM_MAP = Object.fromEntries(ROOMS.map((r) => [r.id, r]));

export default function RoomPicker({ rooms, value, onSelect }) {
  const current = ROOM_MAP[value];
  const photos = current?.photos || [];
  const imgStyle = current?.brighten
    ? { filter: "brightness(1.18) saturate(1.05)" }
    : undefined;

  return (
    <section className="mt-10">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        Sprechzimmer
      </p>
      <h2 className="mt-2 font-body text-2xl tracking-tight md:text-3xl">
        Raum wählen
      </h2>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => onSelect(r.id)}
            className={`rounded-2xl border px-4 py-3 text-left transition ${
              value === r.id
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/40"
            }`}
          >
            <div className="text-sm font-semibold">{r.label}</div>
            <div className="text-xs text-muted-foreground">{r.subtitle}</div>
          </button>
        ))}
      </div>

      {photos.length > 0 && (
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative mt-6"
        >
          <Carousel opts={{ align: "center" }} className="w-full">
            <CarouselContent>
              {photos.map((photo, i) => (
                <CarouselItem key={photo}>
                  <Image
                    src={`${BASE_PHOTOS}/${photo}`}
                    fittingType="fill"
                    alt={`${current.name} – Foto ${i + 1}`}
                    style={imgStyle}
                    className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            {photos.length > 1 && (
              <>
                <CarouselPrevious className="left-3" />
                <CarouselNext className="right-3" />
              </>
            )}
          </Carousel>
          {photos.length > 1 && (
            <p className="mt-2 text-center text-xs text-muted-foreground">
              {photos.length} Fotos – wische oder nutze die Pfeile
            </p>
          )}
        </motion.div>
      )}
    </section>
  );
}