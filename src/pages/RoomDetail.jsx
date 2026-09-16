import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { ROOMS, BASE_PHOTOS } from "@/data/rooms";

export default function RoomDetail() {
  const { id } = useParams();
  const room = ROOMS.find((r) => r.id === id);

  if (!room) {
    return (
      <div className="px-5 py-24 text-center">
        <p className="text-muted-foreground">Raum nicht gefunden.</p>
        <Link to="/#lageplan" className="mt-4 inline-block text-primary underline">
          Zurück zum Lageplan
        </Link>
      </div>
    );
  }

  const hasPhotos = room.photos.length > 0;
  const imgStyle = room.brighten
    ? { filter: "brightness(1.18) saturate(1.05)" }
    : undefined;

  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <Link
        to="/#lageplan"
        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
      >
        <ArrowLeft className="h-4 w-4" /> Zurück zum Lageplan
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Raum an der Simmeringer Hauptstraße 56/6
        </p>
        <h1 className="mt-2 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
          {room.name}
        </h1>
        <p className="mt-4 whitespace-pre-line text-lg text-muted-foreground">{room.description}</p>

        {hasPhotos && (
          <div className="mt-10">
            <Carousel opts={{ align: "center" }} className="w-full">
              <CarouselContent>
                {room.photos.map((photo, i) => (
                  <CarouselItem key={photo}>
                    <Image
                      src={`${BASE_PHOTOS}/${photo}`}
                      fittingType="fill"
                      alt={`${room.name} – Foto ${i + 1}`}
                      style={imgStyle}
                      className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              {room.photos.length > 1 && (
                <>
                  <CarouselPrevious className="left-3" />
                  <CarouselNext className="right-3" />
                </>
              )}
            </Carousel>
            {room.photos.length > 1 && (
              <p className="mt-2 text-center text-xs text-muted-foreground">
                {room.photos.length} Fotos – wische oder nutze die Pfeile
              </p>
            )}
          </div>
        )}

        {Array.isArray(room.pricing) && room.pricing.length > 0 && (
          <div className="mt-8 rounded-2xl border border-border bg-secondary/40 p-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Preise</p>
            <dl className="mt-3 divide-y divide-border">
              {room.pricing.map((tier) => (
                <div key={tier.label} className="flex items-center justify-between py-2">
                  <dt className="text-sm text-muted-foreground">{tier.label}</dt>
                  <dd className="text-sm font-semibold text-foreground">{tier.price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">
              Alle Preise zzgl. USt. – halb-/ganztagige Pakete und 10er Blöcke auf Anfrage.
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}