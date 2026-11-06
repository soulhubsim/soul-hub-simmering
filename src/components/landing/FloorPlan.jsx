import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ROOMS, BASE_PHOTOS, FLOOR_PLAN_URL } from "@/data/rooms";
import { Image } from "@/components/ui/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import PriceList from "@/components/booking/PriceList";

// Eigene Farbtöne je Raum – Gang, Küche & Eingang bleiben im Standard-Akzent.
const TILE_COLORS = {
  buero1: "border-emerald-400/60 bg-emerald-400/20 hover:bg-emerald-400/30",
  buero2: "border-amber-400/60 bg-amber-400/20 hover:bg-amber-400/30",
  buero3: "border-violet-400/60 bg-violet-400/20 hover:bg-violet-400/30",
  buero4: "border-cyan-400/60 bg-cyan-400/20 hover:bg-cyan-400/30",
  meeting: "border-orange-400/60 bg-orange-400/20 hover:bg-orange-400/30",
  terrasse: "border-lime-500/60 bg-lime-400/20 hover:bg-lime-400/30",
  damenwc: "border-pink-400/60 bg-pink-400/25 hover:bg-pink-400/35",
  herrenwc: "border-blue-400/60 bg-blue-400/25 hover:bg-blue-400/35",
};
const DEFAULT_TILE = "border-accent/60 bg-accent/15 hover:bg-accent/30";

export default function FloorPlan() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const openRoom = (room) => {
    if (!room.noDetail && room.photos?.length) navigate(`/raum/${room.id}`);
  };

  const leaveTimer = useRef(null);
  const clearLeave = () => {
    if (leaveTimer.current) {
      clearTimeout(leaveTimer.current);
      leaveTimer.current = null;
    }
  };
  const handleEnter = (id) => {
    clearLeave();
    setHovered(id);
  };
  const handleLeave = () => {
    clearLeave();
    leaveTimer.current = setTimeout(() => setHovered(null), 180);
  };

  const active = hovered ? ROOMS.find((r) => r.id === hovered) : null;
  const showBelow = active && active.coords.y + active.coords.h < 60;

  return (
    <section id="lageplan" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Lageplan</p>
          <h2 className="mt-3 font-body text-4xl leading-tight tracking-tight md:text-5xl text-balance">
            Erkunde jeden Raum – fahr über einen Bereich und klick dich durch.
          </h2>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Fahre mit der Maus über einen farbigen Bereich, um ein Foto zu sehen. Ein Klick führt dich zur Detailseite des Raums.
        </p>

        <div className="relative mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
          >
            <img
              src={FLOOR_PLAN_URL}
              alt="Lageplan Soul Hub"
              className="block h-auto w-full select-none"
              draggable={false}
            />

            <div className="absolute inset-0">
              {ROOMS.map((room) => {
                const c = room.coords;
                const interactive = !!room.photos?.length;
                return (
                  <div
                    key={room.id}
                    style={{
                      left: `${c.x}%`,
                      top: `${c.y}%`,
                      width: `${c.w}%`,
                      height: `${c.h}%`,
                    }}
                    className={`absolute flex items-center justify-center rounded-xl border-2 p-1 text-center transition-colors ${
                      TILE_COLORS[room.id] || DEFAULT_TILE
                    } ${interactive ? "cursor-pointer" : "cursor-default"}`}
                    onMouseEnter={() => {
                      if (interactive) {
                        handleEnter(room.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (interactive) handleLeave();
                    }}
                    onClick={() => openRoom(room)}
                  >
                    {room.short && (
                      <span className="inline-block rounded-md bg-background/85 px-2 py-0.5 text-xs font-semibold text-foreground opacity-90 shadow-sm sm:text-sm">
                        {room.short}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence>
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.94, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 6 }}
                transition={{ duration: 0.18 }}
                onMouseEnter={() => handleEnter(active.id)}
                onMouseLeave={handleLeave}
                className="absolute z-20 w-56 overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xl ring-1 ring-black/5"
                style={{
                  left: `${active.coords.x + active.coords.w / 2}%`,
                  top: showBelow ? `${active.coords.y + active.coords.h}%` : `${active.coords.y}%`,
                  transform: `translate(-50%, ${showBelow ? "0.75rem" : "calc(-100% - 0.75rem)"})`,
                }}
              >
                <Carousel opts={{ align: "center", dragFree: true }} className="w-full">
                  <CarouselContent>
                    {active.photos.map((photo, i) => (
                      <CarouselItem key={photo}>
                        <Image
                          src={`${BASE_PHOTOS}/${photo}`}
                          fittingType="fill"
                          alt={`${active.name} – Foto ${i + 1}`}
                          style={active.brighten ? { filter: "brightness(1.18) saturate(1.05)" } : undefined}
                          className="aspect-[4/3] w-full border-b border-border"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {active.photos.length > 1 && (
                    <>
                      <CarouselPrevious className="left-1 h-6 w-6" />
                      <CarouselNext className="right-1 h-6 w-6" />
                    </>
                  )}
                </Carousel>
                {Array.isArray(active.pricing) && active.pricing.length > 0 && (
                  <div className="px-3 py-1">
                    <PriceList pricing={active.pricing} />
                  </div>
                )}
                <div className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-foreground">
                  <span>{active.short || active.name}</span>
                  {!active.noDetail && (
                    <span
                      className="text-xs font-normal text-primary cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        openRoom(active);
                      }}
                    >
                      Details →
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}