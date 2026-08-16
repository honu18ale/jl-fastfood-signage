"use client";

import { restaurantInfo } from "@/lib/menu-data";

export function InfoScene() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Background gradient */}
      <div
        className="animated-gradient-ov absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 25% 25%, rgba(249,115,22,0.28), transparent 50%), radial-gradient(circle at 75% 75%, rgba(106,13,173,0.35), transparent 50%)",
        }}
      />

      {/* Floating circles (desktop only) */}
      <div className="absolute inset-0 hidden sm:block">
        <div
          className="absolute left-[8%] top-[20%] h-32 w-32 rounded-full bg-orange-500/15 blur-3xl md:h-48 md:w-48"
          style={{ animation: "float 7s ease-in-out infinite" }}
        />
        <div
          className="absolute right-[12%] bottom-[25%] h-44 w-44 rounded-full bg-violet-600/20 blur-3xl md:h-64 md:w-64"
          style={{ animation: "float 9s ease-in-out infinite 1.5s" }}
        />
      </div>

      {/* Content — responsive layout: row on desktop, column on mobile */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center sm:px-8">
        {/* Logo */}
        <div className="scale-in relative mb-3 sm:mb-4">
          <div className="logo-glow relative h-16 w-16 overflow-hidden rounded-xl bg-gradient-to-br from-orange-500 via-orange-600 to-violet-700 shadow-2xl sm:h-24 sm:w-24 sm:rounded-2xl md:h-28 md:w-28 md:rounded-2xl lg:h-32 lg:w-32">
            <img
              src={restaurantInfo.logoPath}
              alt="JL Fast Food logo"
              className="logo-pulse h-full w-full object-contain p-1 sm:p-1.5 md:p-2"
            />
          </div>
        </div>

        {/* Visítanos badge */}
        <div
          className="fade-in mb-3 flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 backdrop-blur-md sm:mb-4 sm:px-4 sm:py-1.5"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-orange-300 sm:text-[10px] md:text-xs">
            Visítanos
          </span>
        </div>

        {/* Title */}
        <h1
          className="scale-in text-xl font-black tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"
          style={{
            fontFamily: "var(--font-playfair)",
            animationDelay: "0.2s",
            textShadow: "0 4px 30px rgba(249,115,22,0.3)",
          }}
        >
          Te esperamos en{" "}
          <span className="text-shimmer-orange">JL Fast Food</span>
        </h1>

        {/* === QR + Info Cards en fila horizontal (desktop) o columna (móvil) === */}
        <div className="mt-4 flex w-full max-w-5xl flex-col items-center gap-4 md:mt-6 md:flex-row md:items-stretch md:justify-center md:gap-6 lg:gap-8">
          {/* === QR Code card === */}
          <div
            className="slide-up flex flex-col items-center justify-center rounded-2xl border-2 border-orange-500/50 bg-white/[0.06] p-3 backdrop-blur-md sm:p-4 md:p-5"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="overflow-hidden rounded-lg bg-white p-1 shadow-2xl sm:p-1.5 md:p-2">
              <img
                src="/qr-jl.png"
                alt="Código QR de JL Fast Food"
                className="h-24 w-24 object-contain sm:h-28 sm:w-28 md:h-36 md:w-36 lg:h-44 lg:w-44"
              />
            </div>
            <p className="mt-2 text-[10px] font-black uppercase tracking-widest text-orange-400 sm:text-xs md:text-sm">
              Escanea para pedir
            </p>
          </div>

          {/* === Info cards grid (right side on desktop) === */}
          <div className="grid w-full max-w-md grid-cols-2 gap-2 sm:gap-3 md:max-w-none md:grid-cols-2 md:gap-3 lg:gap-4">
            {/* Location card */}
            <div
              className="slide-up flex flex-col items-center rounded-xl border border-orange-500/30 bg-white/[0.04] p-2.5 backdrop-blur-md sm:rounded-2xl sm:p-3 md:p-4"
              style={{ animationDelay: "0.65s" }}
            >
              <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 sm:mb-2 sm:h-10 sm:w-10 md:h-12 md:w-12">
                <span className="text-base sm:text-lg md:text-2xl">📍</span>
              </div>
              <h3 className="text-[9px] font-black uppercase tracking-widest text-orange-400 sm:text-[10px] md:text-xs">
                Dirección
              </h3>
              <p className="mt-0.5 text-[11px] font-bold text-white sm:text-xs md:text-sm md:text-base">
                {restaurantInfo.address}
              </p>
            </div>

            {/* Hours card */}
            <div
              className="slide-up flex flex-col items-center rounded-xl border border-violet-500/30 bg-white/[0.04] p-2.5 backdrop-blur-md sm:rounded-2xl sm:p-3 md:p-4"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 sm:mb-2 sm:h-10 sm:w-10 md:h-12 md:w-12">
                <span className="text-base sm:text-lg md:text-2xl">⏰</span>
              </div>
              <h3 className="text-[9px] font-black uppercase tracking-widest text-violet-300 sm:text-[10px] md:text-xs">
                Horario
              </h3>
              <p className="mt-0.5 text-[11px] font-bold text-white sm:text-xs md:text-sm md:text-base">
                Lun-Sáb 08-20
              </p>
            </div>

            {/* Contact card */}
            <div
              className="slide-up flex flex-col items-center rounded-xl border border-orange-500/30 bg-white/[0.04] p-2.5 backdrop-blur-md sm:rounded-2xl sm:p-3 md:p-4"
              style={{ animationDelay: "0.95s" }}
            >
              <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 sm:mb-2 sm:h-10 sm:w-10 md:h-12 md:w-12">
                <span className="text-base sm:text-lg md:text-2xl">📲</span>
              </div>
              <h3 className="text-[9px] font-black uppercase tracking-widest text-orange-400 sm:text-[10px] md:text-xs">
                WhatsApp
              </h3>
              <p className="mt-0.5 text-[11px] font-bold text-white sm:text-xs md:text-sm md:text-base">
                {restaurantInfo.whatsapp}
              </p>
            </div>

            {/* Instagram card */}
            <div
              className="slide-up flex flex-col items-center rounded-xl border border-violet-500/30 bg-white/[0.04] p-2.5 backdrop-blur-md sm:rounded-2xl sm:p-3 md:p-4"
              style={{ animationDelay: "1.1s" }}
            >
              <div className="mb-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 sm:mb-2 sm:h-10 sm:w-10 md:h-12 md:w-12">
                <span className="text-base sm:text-lg md:text-2xl">📸</span>
              </div>
              <h3 className="text-[9px] font-black uppercase tracking-widest text-violet-300 sm:text-[10px] md:text-xs">
                Instagram
              </h3>
              <p className="mt-0.5 text-[11px] font-bold text-white sm:text-xs md:text-sm md:text-base">
                {restaurantInfo.instagram}
              </p>
            </div>
          </div>
        </div>

        {/* Instagram CTA banner */}
        <div
          className="fade-in mt-4 flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-700 via-violet-600 to-orange-600 px-4 py-2 shadow-2xl sm:mt-5 sm:gap-3 sm:px-6 sm:py-3 md:mt-6"
          style={{ animationDelay: "1.3s" }}
        >
          <span className="text-sm sm:text-xl md:text-2xl">📸</span>
          <div className="text-left">
            <p className="text-[8px] font-bold uppercase tracking-widest text-orange-200 sm:text-[10px] md:text-xs">
              Síguenos en Instagram
            </p>
            <p className="text-[11px] font-black text-white sm:text-sm md:text-base md:text-lg">
              {restaurantInfo.instagram}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent sm:h-24" />
    </div>
  );
}
