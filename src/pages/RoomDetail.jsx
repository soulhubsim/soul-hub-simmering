import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Image } from "@/components/ui/image";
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

  const single = room.photos.length === 1;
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
        <h1 className="mt-2 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
          {room.name}
        </h1>
        <p className="mt-4 whitespace-pre-line text-lg text-muted-foreground">{room.description}</p>

        {room.pricing && (
          <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Preise</p>
            <p className="mt-2 whitespace-pre-line text-muted-foreground">{room.pricing}</p>
          </div>
        )}

        <div className={`mt-10 grid gap-4 ${single ? "" : "sm:grid-cols-2"}`}>
          {room.photos.map((photo, i) => (
            <Image
              key={photo}
              src={`${BASE_PHOTOS}/${photo}`}
              fittingType="fill"
              alt={`${room.name} – Foto ${i + 1}`}
              style={imgStyle}
              className={`${single ? "aspect-[16/10]" : "aspect-[4/3]"} w-full overflow-hidden rounded-2xl border border-border ${
                single ? "sm:col-span-2" : ""
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}