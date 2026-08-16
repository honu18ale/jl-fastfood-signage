"use client";

import { restaurantInfo } from "@/lib/menu-data";

export function HeroScene() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Animated gradient background */}
      <div
        className="animated-gradient-ov absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(249,115,22,0.35), transparent 50%), radial-gradient(circle at 80% 70%, rgba(106,13,173,0.4), transparent 50%), radial-gradient(circle at 50% 50%, rgba(249,115,22,0.2), transparent 60%)",
        }}
      />

      {/* Floating color blobs (desktop only) */}
      <div className="absolute inset-0 hidden sm:block">
        <div
          className="absolute left-[8%] top-[15%] h-32 w-32 rounded-full bg-orange-500/15 blur-3xl md:h-48 md:w-48"
          style={{ animation: "float 6s ease-in-out infinite" }}
        />
        <div
          className="absolute right-[12%] top-[25%] h-40 w-40 rounded-full bg-violet-600/20 blur-3xl md:h-72 md:w-72"
          style={{ animation: "float 8s ease-in-out infinite 1s" }}
        />
      </div>

      {/* Central content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center sm:px-8">
        {/* Logo */}
        <div className="scale-in relative">
          <div className="logo-glow relative h-24 w-24 overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-violet-700 shadow-2xl sm:h-32 sm:w-32 md:h-40 md:w-40 lg:h-56 lg:w-56">
            <img
              src={restaurantInfo.logoPath}
              alt="JL Fast Food"
              className="logo-pulse h-full w-full object-contain p-1.5 sm:p-2"
            />
          </div>
        </div>

        {/* Brand name */}
        <h1
          className="scale-in mt-4 text-4xl font-black tracking-tight text-white sm:mt-6 sm:text-5xl md:mt-8 md:text-7xl lg:text-8xl"
          style={{
            fontFamily: "var(--font-playfair)",
            animationDelay: "0.3s",
            textShadow: "0 4px 30px rgba(249,115,22,0.4)",
          }}
        >
          <span className="text-shimmer-orange">JL</span>{" "}
          <span className="text-white">FAST FOOD</span>
        </h1>

        {/* Tagline */}
        <div
          className="slide-up mt-3 flex items-center gap-2 sm:mt-4 sm:gap-3 md:mt-6 md:gap-4"
          style={{ animationDelay: "0.6s" }}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-500 sm:w-12 md:w-20" />
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-300 sm:text-xs md:text-base lg:text-xl">
            {restaurantInfo.slogan}
          </p>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-violet-500 sm:w-12 md:w-20" />
        </div>

        {/* Welcome badge */}
        <div
          className="fade-in mt-5 flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2 backdrop-blur-md sm:mt-6 sm:gap-3 sm:px-5 sm:py-2.5 md:mt-8"
          style={{ animationDelay: "1.2s" }}
        >
          <span className="relative flex h-2 w-2 sm:h-3 sm:w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500 sm:h-3 sm:w-3" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-orange-300 sm:text-xs md:text-sm md:tracking-widest">
            Bienvenido a tu local
          </span>
          <span className="bounce-x text-orange-400">→</span>
        </div>

        {/* Info cards — moved up and made prominent */}
        <div
          className="fade-in mt-5 grid w-full max-w-3xl grid-cols-2 gap-2 sm:mt-6 sm:gap-3 md:mt-8 md:grid-cols-4 md:gap-4"
          style={{ animationDelay: "1.5s" }}
        >
          {/* Dirección */}
          <div className="flex flex-col items-center rounded-xl border border-orange-500/40 bg-black/60 px-2 py-2 backdrop-blur-md sm:px-3 sm:py-3 md:rounded-2xl md:px-4 md:py-3">
            <span className="text-base sm:text-xl md:text-2xl">📍</span>
            <span className="mt-1 text-[8px] font-black uppercase tracking-wider text-orange-400 sm:text-[9px] md:text-[10px]">
              Dirección
            </span>
            <span className="mt-0.5 text-[9px] font-bold text-white sm:text-[11px] md:text-xs">
              {restaurantInfo.address}
            </span>
          </div>
          {/* Horario */}
          <div className="flex flex-col items-center rounded-xl border border-violet-500/40 bg-black/60 px-2 py-2 backdrop-blur-md sm:px-3 sm:py-3 md:rounded-2xl md:px-4 md:py-3">
            <span className="text-base sm:text-xl md:text-2xl">⏰</span>
            <span className="mt-1 text-[8px] font-black uppercase tracking-wider text-violet-300 sm:text-[9px] md:text-[10px]">
              Horario
            </span>
            <span className="mt-0.5 text-[9px] font-bold text-white sm:text-[11px] md:text-xs">
              Lun-Sáb 08-20
            </span>
          </div>
          {/* WhatsApp */}
          <div className="flex flex-col items-center rounded-xl border border-orange-500/40 bg-black/60 px-2 py-2 backdrop-blur-md sm:px-3 sm:py-3 md:rounded-2xl md:px-4 md:py-3">
            <span className="text-base sm:text-xl md:text-2xl">📲</span>
            <span className="mt-1 text-[8px] font-black uppercase tracking-wider text-orange-400 sm:text-[9px] md:text-[10px]">
              WhatsApp
            </span>
            <span className="mt-0.5 text-[9px] font-bold text-white sm:text-[11px] md:text-xs">
              {restaurantInfo.whatsapp}
            </span>
          </div>
          {/* Instagram */}
          <div className="flex flex-col items-center rounded-xl border border-violet-500/40 bg-black/60 px-2 py-2 backdrop-blur-md sm:px-3 sm:py-3 md:rounded-2xl md:px-4 md:py-3">
            <span className="text-base sm:text-xl md:text-2xl">📸</span>
            <span className="mt-1 text-[8px] font-black uppercase tracking-wider text-violet-300 sm:text-[9px] md:text-[10px]">
              Instagram
            </span>
            <span className="mt-0.5 text-[9px] font-bold text-white sm:text-[11px] md:text-xs">
              {restaurantInfo.instagram}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent sm:h-32" />
    </div>
  );
}
