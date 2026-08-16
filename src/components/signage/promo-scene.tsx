"use client";

import { Promo } from "@/lib/menu-data";

function formatCLP(value: number) {
  return "$" + value.toLocaleString("es-CL");
}

export function PromoScene({ promo }: { promo: Promo }) {
  const discount = Math.round(
    ((promo.originalPrice - promo.comboPrice) / promo.originalPrice) * 100
  );

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={promo.image}
          alt={promo.imageAlt}
          className="ken-burns h-full w-full object-cover opacity-55"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = "0";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-violet-950/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
      </div>

      {/* Big rotating discount disc — violet/orange combo */}
      <div
        className="scale-in absolute right-8 top-24 z-20 hidden md:right-14 md:top-28 md:block lg:right-20"
        style={{ animationDelay: "0.3s" }}
      >
        <div className="relative flex h-40 w-40 items-center justify-center lg:h-48 lg:w-48">
          <div className="ring-pulse-violet absolute inset-0 rounded-full bg-violet-600" />
          <div className="relative flex h-36 w-36 flex-col items-center justify-center rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-violet-700 text-center shadow-2xl lg:h-44 lg:w-44">
            <span className="text-3xl font-black leading-none text-white lg:text-4xl">
              -{discount}%
            </span>
            <span className="mt-1 text-[10px] font-black uppercase tracking-widest text-white/90">
              DE DESCUENTO
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full items-center px-12 md:px-20 lg:px-28">
        <div className="max-w-3xl">
          {/* Tagline */}
          <div
            className="slide-in-left mb-4 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="rounded-full bg-orange-500 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white md:text-sm">
              Promoción Especial
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-300 md:text-sm">
              {promo.tagline}
            </span>
          </div>

          {/* Title */}
          <h1
            className="slide-in-left text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl lg:text-8xl"
            style={{
              fontFamily: "var(--font-playfair)",
              animationDelay: "0.2s",
              textShadow: "0 4px 30px rgba(0,0,0,0.7)",
            }}
          >
            {promo.title}
          </h1>

          {/* Description */}
          <p
            className="slide-in-left mt-5 max-w-2xl text-lg leading-relaxed text-neutral-100 md:text-xl"
            style={{ animationDelay: "0.35s" }}
          >
            {promo.description}
          </p>

          {/* Includes list */}
          <ul
            className="slide-in-left mt-6 grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3"
            style={{ animationDelay: "0.5s" }}
          >
            {promo.includes.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-white md:text-base"
                style={{
                  animation: `list-item-in 0.4s ${0.6 + i * 0.1}s both`,
                }}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-black text-white">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* Price comparison */}
          <div
            className="slide-in-left mt-8 flex flex-wrap items-end gap-6"
            style={{ animationDelay: "1.1s" }}
          >
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                Antes
              </p>
              <p className="text-xl font-bold text-neutral-500 line-through md:text-2xl">
                {formatCLP(promo.originalPrice)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-orange-400">
                Ahora solo
              </p>
              <p
                className="text-shimmer-orange text-6xl font-black leading-none md:text-7xl lg:text-8xl"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {formatCLP(promo.comboPrice)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
