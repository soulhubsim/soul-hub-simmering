import { motion } from "framer-motion";
import { Check } from "lucide-react";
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
    <section className="mt-8">
      <h2 className="font-body text-xl tracking-tight md:text-2xl">Raum wählen</h2>

      <div className="mt-3 grid items-start gap-4 md:grid-cols-2">
        <div className="grid gap-1.5">
          {rooms.map((r) => {
            const active = value === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelect(r.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-left transition ${
                  active
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/40"
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{r.label}</div>
                  <div className="truncate text-[11px] text-muted-foreground">
                    {r.subtitle}
                  </div>
                </div>
                {active && <Check className="h-4 w-4 shrink-0 text-primary" />}
              </button>
            );
          })}
        </div>

        <motion.div
          key={value}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {photos.length > 0 ? (
            <Carousel opts={{ align: "center" }} className="w-full">
              <CarouselContent>
                {photos.map((photo, i) => (
                  <CarouselItem key={photo}>
                    <div className="relative h-40 overflow-hidden rounded-2xl border border-border md:h-48">
                      <Image
                        src={`${BASE_PHOTOS}/${photo}`}
                        fittingType="fill"
                        alt={`${current.name} – Foto ${i + 1}`}
                        style={imgStyle}
                        className="h-full w-full"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {photos.length > 1 && (
                <>
                  <CarouselPrevious className="left-2 h-7 w-7" />
                  <CarouselNext className="right-2 h-7 w-7" />
                </>
              )}
            </Carousel>
          ) : (
            <div className="flex h-40 items-center justify-center rounded-2xl border border-border bg-muted/40 text-sm text-muted-foreground md:h-48">
              Keine Fotos vorhanden
            </div>
          )}
          {photos.length > 1 && (
            <p className="mt-1 text-center text-[11px] text-muted-foreground">
              {photos.length} Fotos – wischen oder Pfeile
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}