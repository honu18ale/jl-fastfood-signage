"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PersistentOverlay } from "@/components/signage/overlay";
import { HeroScene } from "@/components/signage/hero-scene";
import { FeaturedScene } from "@/components/signage/featured-scene";
import { MenuBoardScene } from "@/components/signage/menu-board-scene";
import { InfoScene } from "@/components/signage/info-scene";
import { featuredProducts, menuBoards } from "@/lib/menu-data";

type SceneType =
  | { kind: "hero"; durationMs: number }
  | { kind: "featured"; productIndex: number; durationMs: number }
  | { kind: "menuBoard"; boardIndex: number; durationMs: number }
  | { kind: "info"; durationMs: number };

// Loop del signage JL Fast Food:
// Hero → Featured (1) → Menú 01 Churrascos → Featured (2) → Menú 01 Hamburguesas y Aves →
// Featured (3) → Menú 02 Completos → Menú 03 Sándwiches → Featured (4) → Menú 04 Para Picar →
// Menú 05 Cafetería → Featured (5) → Menú 06 Colaciones → Menú 06 Agregados →
// Featured (6) → Info
const SCENE_SCHEDULE: SceneType[] = [
  { kind: "hero", durationMs: 9000 },
  { kind: "featured", productIndex: 0, durationMs: 6000 }, // Italiano
  { kind: "menuBoard", boardIndex: 0, durationMs: 10000 }, // 01 Churrascos
  { kind: "featured", productIndex: 1, durationMs: 6000 }, // Hamburguesa Italiana
  { kind: "menuBoard", boardIndex: 1, durationMs: 11000 }, // 01 Hamburguesas y Aves
  { kind: "featured", productIndex: 2, durationMs: 6000 }, // Completo Italiano
  { kind: "menuBoard", boardIndex: 2, durationMs: 9000 }, // 02 Completos y As
  { kind: "menuBoard", boardIndex: 3, durationMs: 9000 }, // 03 Sándwiches
  { kind: "featured", productIndex: 3, durationMs: 6000 }, // Papas Grande
  { kind: "menuBoard", boardIndex: 4, durationMs: 9000 }, // 04 Para Picar
  { kind: "menuBoard", boardIndex: 5, durationMs: 9000 }, // 05 Cafetería
  { kind: "featured", productIndex: 4, durationMs: 6000 }, // Capuccino
  { kind: "menuBoard", boardIndex: 6, durationMs: 12000 }, // 06 Colaciones
  { kind: "menuBoard", boardIndex: 7, durationMs: 9000 }, // 06 Agregados
  { kind: "featured", productIndex: 5, durationMs: 6000 }, // Pulpa al Jugo
  { kind: "info", durationMs: 9000 },
];

export default function Home() {
  // Allow forcing a specific scene via ?scene=info, ?scene=hero, ?scene=menu0..7, ?scene=feat0..5 for screenshots/testing
  const initialSceneIndex = useMemo(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const forced = params.get("scene");
      if (!forced) return 0;

      // Map shortcut to scene index (matches SCENE_SCHEDULE order)
      const shortcutMap: Record<string, number> = {
        hero: 0,
        feat0: 1, feat1: 3, feat2: 5, feat3: 8, feat4: 11, feat5: 14,
        menu0: 2, menu1: 4, menu2: 6, menu3: 7, menu4: 9, menu5: 10, menu6: 12, menu7: 13,
        info: SCENE_SCHEDULE.length - 1,
      };
      if (forced in shortcutMap) return shortcutMap[forced];

      // Allow numeric scene index
      const asNum = parseInt(forced, 10);
      if (!isNaN(asNum) && asNum >= 0 && asNum < SCENE_SCHEDULE.length) {
        return asNum;
      }
    }
    return 0;
  }, []);

  const [sceneIndex, setSceneIndex] = useState(initialSceneIndex);
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const currentScene = SCENE_SCHEDULE[sceneIndex];
  const currentDuration = currentScene.durationMs;

  useEffect(() => {
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      setSceneElapsed(elapsed);

      if (elapsed >= currentDuration) {
        setSceneIndex((prev) => (prev + 1) % SCENE_SCHEDULE.length);
        setSceneElapsed(0);
        startRef.current = performance.now();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [sceneIndex, currentDuration]);

  const sceneKey = useMemo(() => `scene-${sceneIndex}`, [sceneIndex]);
  const sceneProgress = Math.min(sceneElapsed / currentDuration, 1);

  const renderScene = () => {
    switch (currentScene.kind) {
      case "hero":
        return <HeroScene />;
      case "featured":
        return (
          <FeaturedScene product={featuredProducts[currentScene.productIndex]} />
        );
      case "menuBoard":
        return <MenuBoardScene board={menuBoards[currentScene.boardIndex]} />;
      case "info":
        return <InfoScene />;
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-black text-white">
      {/* Scene area — responsive padding for top header + bottom ticker */}
      <div className="absolute inset-0">
        <div
          key={sceneKey}
          className="scene-enter absolute inset-0 pt-12 pb-9 sm:pt-16 sm:pb-10 md:pt-20 md:pb-12"
        >
          {renderScene()}
        </div>
      </div>

      {/* Persistent overlay */}
      <PersistentOverlay
        totalScenes={SCENE_SCHEDULE.length}
        currentSceneIndex={sceneIndex}
        sceneProgress={sceneProgress}
      />

      {/* Kiosk hint */}
      <KioskHint />
    </main>
  );
}

function KioskHint() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setVisible(false), 6000);
    return () => clearTimeout(id);
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed bottom-20 left-1/2 z-30 -translate-x-1/2 rounded-full bg-black/80 px-5 py-2 text-xs text-neutral-300 backdrop-blur-sm md:text-sm">
      <span className="text-orange-400">💡 Tip:</span> Presiona{" "}
      <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white">
        F11
      </kbd>{" "}
      para pantalla completa
    </div>
  );
}
