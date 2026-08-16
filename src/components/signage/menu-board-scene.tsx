"use client";

import { MenuBoard, MenuItem } from "@/lib/menu-data";

function formatCLP(value: number) {
  return "$" + value.toLocaleString("es-CL");
}

function TagPill({ tag }: { tag: NonNullable<MenuItem["tag"]> }) {
  const styles: Record<MenuItem["tag"] & string, string> = {
    TOP: "bg-orange-500 text-white",
    NUEVO: "bg-emerald-500 text-white",
    PREMIUM: "bg-violet-600 text-white",
    VEGGIE: "bg-green-600 text-white",
    INCLUIDO: "bg-emerald-600 text-white",
  };
  const labels: Record<MenuItem["tag"] & string, string> = {
    TOP: "TOP",
    NUEVO: "NUEVO",
    PREMIUM: "PREMIUM",
    VEGGIE: "VEGGIE",
    INCLUIDO: "INCLUIDO",
  };
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider ${styles[tag]} sm:text-[10px] md:text-[11px]`}
    >
      {labels[tag]}
    </span>
  );
}

export function MenuBoardScene({ board }: { board: MenuBoard }) {
  const isOrange = board.accent === "orange";
  const accentBg = isOrange
    ? "from-orange-600/40 to-amber-600/10"
    : "from-violet-700/50 to-violet-900/10";

  const accentText = isOrange ? "text-orange-400" : "text-violet-300";
  const priceColor = isOrange ? "text-orange-400" : "text-violet-300";
  const numColor = isOrange ? "rgb(249 115 22)" : "rgb(139 92 246)";

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* === FONDO EN MÓVIL: imagen muy visible === */}
      <div className="absolute inset-0 md:hidden">
        <img
          src={board.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        {/* Overlay MUY LIGERO solo en bordes superior/inferior */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />
      </div>

      {/* === FONDO EN DESKTOP: imagen en el lado izquierdo === */}
      <div className="absolute inset-y-0 left-0 hidden h-full w-2/5 md:block lg:w-[42%]">
        <img
          src={board.image}
          alt={board.imageAlt}
          className="slow-zoom h-full w-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = "0.3";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Background gradient overlay (desktop only) - MUY SUAVE */}
      <div className={`absolute inset-0 hidden bg-gradient-to-br opacity-30 md:block ${accentBg}`} />
      <div className="absolute inset-0 hidden bg-gradient-to-b from-black/30 via-black/40 to-black md:block" />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col p-3 sm:p-5 md:flex-row md:items-stretch md:gap-3 md:p-6 lg:p-10">
        {/* Mobile header */}
        <div className="md:hidden">
          <Header board={board} accentText={accentText} numColor={numColor} />
        </div>

        {/* Right side: items */}
        <div className="flex w-full flex-1 flex-col md:pl-[42%] lg:pl-[44%]">
          <div className="hidden md:block">
            <Header board={board} accentText={accentText} numColor={numColor} />
          </div>

          {/* Optional note */}
          {board.note && (
            <div
              className="fade-in mt-1.5 flex items-start gap-1.5 rounded-md border border-violet-500/50 bg-violet-900/70 px-2 py-1.5 text-[10px] font-semibold leading-tight text-violet-100 sm:text-[11px] md:mt-2 md:px-3 md:py-2 md:text-xs"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="mt-px text-orange-400">▸</span>
              <span>{board.note}</span>
            </div>
          )}

          {/* Optional price note */}
          {board.priceNote && (
            <div
              className="fade-in mt-1.5 flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-orange-500/50 via-amber-500/50 to-orange-500/50 px-3 py-2 text-center md:mt-2"
              style={{ animationDelay: "0.35s" }}
            >
              <span className="text-xs font-black text-white sm:text-sm md:text-base lg:text-lg">
                {board.priceNote}
              </span>
            </div>
          )}

          {/* Items grid */}
          <div className="mt-2 grid flex-1 gap-1.5 sm:gap-2 md:mt-3 md:grid-cols-2 md:gap-2 lg:gap-2.5">
            {board.items.map((item, i) => (
              <div
                key={item.name}
                className="list-item group flex items-center justify-between gap-2 rounded-md border border-orange-500/50 bg-black/30 px-2.5 py-1.5 transition-colors hover:border-orange-500 hover:bg-black/40 sm:gap-3 sm:px-3 sm:py-2 md:rounded-lg md:border-white/30 md:bg-white/[0.12] md:px-3 md:py-2 lg:px-4 lg:py-2.5"
                style={{
                  animationDelay: `${0.4 + i * 0.05}s`,
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <h3 className="text-sm font-bold text-white sm:text-base md:text-base lg:text-lg">
                      {item.name}
                    </h3>
                    {item.tag && <TagPill tag={item.tag} />}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-white/90 sm:text-xs md:text-[13px] md:text-neutral-200 lg:text-sm">
                    {item.description}
                  </p>
                </div>
                {/* Price block */}
                <div className="flex shrink-0 items-center justify-end pl-1 sm:pl-2">
                  {item.price !== undefined ? (
                    <p
                      className={`whitespace-nowrap text-base font-black sm:text-lg md:text-lg lg:text-xl ${priceColor}`}
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {formatCLP(item.price)}
                    </p>
                  ) : item.tag === "INCLUIDO" ? (
                    <span className="whitespace-nowrap rounded-full bg-emerald-500/30 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-emerald-200 sm:px-3 sm:py-1 md:text-[10px]">
                      INCLUIDO
                    </span>
                  ) : (
                    <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-neutral-400 sm:text-[10px] md:text-[11px]">
                      Consulta
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div
            className="fade-in mt-1.5 flex items-center justify-between text-[9px] uppercase tracking-wider text-white/80 sm:text-[10px] md:mt-2 md:text-xs md:text-neutral-400"
            style={{ animationDelay: "1.5s" }}
          >
            <span className="hidden sm:inline">CLP · IVA incluido</span>
            <span className="flex items-center gap-1">
              <span className="text-orange-500">→</span>
              <span className="hidden sm:inline">Pide en caja o WhatsApp</span>
              <span className="sm:hidden">Pide ya</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({
  board,
  accentText,
  numColor,
}: {
  board: MenuBoard;
  accentText: string;
  numColor: string;
}) {
  return (
    <div className="flex items-end gap-2 sm:gap-3 md:gap-4">
      <span
        className="slide-in-left block text-4xl font-black leading-none opacity-60 sm:text-5xl md:text-6xl lg:text-7xl"
        style={{
          fontFamily: "var(--font-playfair)",
          animationDelay: "0.05s",
          color: numColor,
        }}
      >
        {board.index}
      </span>
      <div className="flex-1 min-w-0">
        <p
          className={`slide-in-left text-[10px] font-black uppercase tracking-[0.2em] sm:text-xs md:text-sm lg:text-base ${accentText}`}
          style={{ animationDelay: "0.1s" }}
        >
          {board.subtitle}
        </p>
        <h2
          className="slide-in-left mt-0.5 text-2xl font-black tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"
          style={{
            fontFamily: "var(--font-playfair)",
            animationDelay: "0.2s",
          }}
        >
          {board.title}
        </h2>
      </div>
    </div>
  );
}
