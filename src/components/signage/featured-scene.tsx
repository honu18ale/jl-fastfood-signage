"use client";

import { FeaturedProduct } from "@/lib/menu-data";

function formatCLP(value: number) {
  return "$" + value.toLocaleString("es-CL");
}

export function FeaturedScene({ product }: { product: FeaturedProduct }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* Full-bleed image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="ken-burns h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = "0";
          }}
        />
        {/* Two-side overlay — orange/violet gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent sm:from-black/95 sm:via-black/55 sm:to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        {/* Subtle violet glow at right (desktop only) */}
        <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-violet-900/30 to-transparent md:block" />
      </div>

      {/* Badge */}
      {product.badge && (
        <div
          className="slide-in-right absolute right-3 top-2 z-20 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-3 py-1.5 shadow-2xl sm:right-4 sm:top-3 md:right-6 md:top-6 md:px-5 md:py-2"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="ring-pulse h-2 w-2 rounded-full bg-white sm:h-2.5 sm:w-2.5" />
          <span className="text-[9px] font-black uppercase tracking-widest text-white sm:text-[10px] md:text-xs">
            {product.badge}
          </span>
        </div>
      )}

      {/* Content overlay */}
      <div className="relative z-10 flex h-full w-full items-center px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28">
        <div className="max-w-xl md:max-w-2xl">
          {/* Tagline */}
          <p
            className="slide-in-left mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-400 sm:text-xs md:text-sm"
            style={{ animationDelay: "0.1s" }}
          >
            {product.tagline}
          </p>

          {/* Name */}
          <h1
            className="slide-in-left text-3xl font-black leading-[0.95] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl"
            style={{
              fontFamily: "var(--font-playfair)",
              animationDelay: "0.25s",
              textShadow: "0 4px 30px rgba(0,0,0,0.7)",
            }}
          >
            {product.name}
          </h1>

          {/* Divider — orange to violet */}
          <div
            className="slide-in-left mt-3 mb-3 h-0.5 w-20 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-violet-600 sm:mt-4 sm:mb-4 sm:w-24 md:mt-6 md:mb-6 md:h-1 md:w-32"
            style={{ animationDelay: "0.45s" }}
          />

          {/* Description */}
          <p
            className="slide-in-left text-sm leading-relaxed text-neutral-100 sm:text-base md:text-lg lg:text-xl"
            style={{ animationDelay: "0.55s" }}
          >
            {product.description}
          </p>

          {/* Price block */}
          <div
            className="slide-in-left mt-5 flex items-end gap-3 sm:mt-6 md:mt-8 md:gap-5"
            style={{ animationDelay: "0.7s" }}
          >
            <div>
              <p className="text-[9px] font-black uppercase tracking-widest text-violet-300 sm:text-[10px] md:text-xs">
                Precio
              </p>
              <p
                className="text-shimmer-orange text-3xl font-black leading-none sm:text-4xl md:text-5xl lg:text-7xl"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {formatCLP(product.price)}
              </p>
            </div>
            <div className="mb-1 hidden items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/15 px-3 py-1.5 backdrop-blur-sm md:flex md:px-4 md:py-2">
              <span className="text-orange-300 flame-bounce text-sm">🔥</span>
              <span className="text-xs font-bold text-orange-100 md:text-sm">
                Pídelo ahora
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
