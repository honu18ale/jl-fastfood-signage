"use client";

import { useEffect, useState } from "react";
import { restaurantInfo } from "@/lib/menu-data";

export function PersistentOverlay({
  totalScenes,
  currentSceneIndex,
  sceneProgress,
}: {
  totalScenes: number;
  currentSceneIndex: number;
  sceneProgress: number; // 0-1
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const timeStr = now
    ? now
        .toLocaleTimeString("es-CL", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
        .replace(",", "")
    : "--:--";

  const dateStr = now
    ? now
        .toLocaleDateString("es-CL", {
          weekday: "short",
          day: "numeric",
          month: "short",
        })
        .toUpperCase()
    : "";

  return (
    <>
      {/* TOP PROGRESS BAR */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-white/5 sm:h-1">
        <div
          className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-violet-600"
          style={{
            width: `${sceneProgress * 100}%`,
            transition: "width 100ms linear",
          }}
        />
      </div>

      {/* TOP BAR: logo (left) + clock (right) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between p-3 sm:p-4 md:p-6">
        {/* Logo real del local */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="logo-glow relative h-10 w-10 overflow-hidden rounded-lg bg-gradient-to-br from-orange-500 via-orange-600 to-violet-700 shadow-2xl sm:h-12 sm:w-12 sm:rounded-xl md:h-16 md:w-16 md:rounded-2xl md:shadow-2xl lg:h-20 lg:w-20">
            <img
              src={restaurantInfo.logoPath}
              alt="JL Fast Food logo"
              className="h-full w-full object-contain p-0.5 sm:p-1 md:p-1"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <div className="hidden sm:block md:block">
            <h1
              className="text-sm font-black leading-tight tracking-tight sm:text-lg md:text-xl md:text-2xl"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              <span className="text-orange-400">JL</span>{" "}
              <span className="text-white">Fast Food</span>
            </h1>
            <p className="hidden text-[8px] font-semibold uppercase tracking-widest text-violet-300 sm:block sm:text-[9px] md:text-xs">
              {restaurantInfo.slogan}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          {/* Scene dots — desktop only */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {Array.from({ length: totalScenes }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === currentSceneIndex
                    ? "w-8 bg-orange-500"
                    : i < currentSceneIndex
                    ? "w-3 bg-orange-500/40"
                    : "w-3 bg-white/20"
                }`}
              />
            ))}
          </div>

          {/* Clock */}
          <div className="text-right">
            <div
              className="text-base font-black tabular-nums leading-none text-white sm:text-2xl md:text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {timeStr}
            </div>
            <div className="mt-0.5 text-[7px] font-bold uppercase tracking-widest text-violet-300 sm:text-[9px] md:mt-1 md:text-xs">
              {dateStr}
            </div>
          </div>
        </div>
      </header>

      {/* BOTTOM TICKER — hidden on very small screens to save space */}
      <footer className="fixed inset-x-0 bottom-0 z-40">
        <div className="relative flex h-8 items-center overflow-hidden bg-gradient-to-r from-violet-700 via-violet-600 to-violet-700 sm:h-10 md:h-12">
          {/* Left badge */}
          <div className="absolute left-0 top-0 z-10 flex h-full items-center bg-black px-2 sm:px-3 md:px-4">
            <span className="text-[7px] font-black uppercase tracking-wider text-orange-400 sm:text-[10px] md:text-xs">
              EN VIVO
            </span>
            <span className="ml-1 hidden text-orange-500 flame-bounce sm:inline md:ml-2">🔥</span>
          </div>
          {/* Right badge — hide on mobile to save horizontal space */}
          <div className="absolute right-0 top-0 z-10 hidden h-full items-center bg-black/95 px-3 sm:flex md:px-4">
            <span className="text-[8px] font-bold text-white sm:text-[10px] md:text-xs">
              {restaurantInfo.address}
            </span>
          </div>
          <div className="marquee-track flex whitespace-nowrap pl-24 pr-28 sm:pl-32 sm:pr-44 md:pl-40 md:pr-60">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-2 pr-3 text-[8px] font-semibold text-white sm:gap-4 sm:pr-5 sm:text-[11px] md:gap-6 md:pr-6 md:text-sm"
              >
                <span className="text-orange-300">
                  {restaurantInfo.slogan.toUpperCase()}
                </span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>CHURRASCOS</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>HAMBURGUESAS</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>COMPLETOS</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>COLACIONES</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>CAFETERÍA</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>WHATSAPP {restaurantInfo.whatsapp}</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>{restaurantInfo.instagram.toUpperCase()}</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>{restaurantInfo.hours}</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
                <span>DELIVERY</span>
                <span aria-hidden className="text-orange-400">
                  •
                </span>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
