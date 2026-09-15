import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ROOMS, BASE_PHOTOS, FLOOR_PLAN_URL } from "@/data/rooms";
import { Image } from "@/components/ui/image";

export default function FloorPlan() {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);
  const [popupIndex, setPopupIndex] = useState(0);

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
          <h2 className="mt-3 font-display text-4xl leading-tight tracking-tight md:text-5xl text-balance">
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
              alt="Lageplan Simmering Hub"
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
                    className={`absolute flex items-center justify-center rounded-xl border-2 border-accent/60 bg-accent/15 p-1 text-center transition-colors ${
                      interactive ? "cursor-pointer hover:bg-accent/30" : "cursor-default"
                    }`}
                    onMouseEnter={() => {
                      if (interactive) {
                        setPopupIndex(0);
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
                <div className="relative">
                  <Image
                    src={`${BASE_PHOTOS}/${active.photos[popupIndex]}`}
                    fittingType="fill"
                    alt={active.name}
                    style={active.brighten ? { filter: "brightness(1.18) saturate(1.05)" } : undefined}
                    className="aspect-[4/3] w-full border-b border-border"
                  />
                  {active.photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPopupIndex((i) => (i - 1 + active.photos.length) % active.photos.length);
                        }}
                        className="absolute left-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                        aria-label="Vorheriges Foto"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPopupIndex((i) => (i + 1) % active.photos.length);
                        }}
                        className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow-sm hover:bg-background"
                        aria-label="Nächstes Foto"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <span className="absolute bottom-1 right-1 rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground">
                        {popupIndex + 1}/{active.photos.length}
                      </span>
                    </>
                  )}
                </div>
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