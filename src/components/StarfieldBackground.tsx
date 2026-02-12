"use client";

import { useMemo } from "react";

const LAYER_HEIGHT = 2800;

function seededRandom(seed: number) {
  return function () {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function generateShadows(
  count: number,
  maxX: number,
  maxY: number,
  color: string,
  seed: number
): string {
  const r = seededRandom(seed);
  const shadows: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = Math.floor(r() * maxX);
    const y = Math.floor(r() * maxY);
    shadows.push(`${x}px ${y}px ${color}`);
  }
  return shadows.join(", ");
}

type StarLayer = {
  id: string;
  size: number;
  duration: number;
  boxShadow: string;
};

export function StarfieldBackground() {
  const layers = useMemo((): StarLayer[] => {
    const maxX = 6000;
    const maxY = LAYER_HEIGHT;
    const configs = [
      { id: "stars", size: 1, count: 280, color: "rgba(255,255,255,0.22)", duration: 120, seed: 42 },
      { id: "stars2", size: 2, count: 70, color: "rgba(255,255,255,0.28)", duration: 200, seed: 123 },
      { id: "stars3", size: 3, count: 35, color: "rgba(255,255,255,0.35)", duration: 280, seed: 456 },
    ];
    return configs.map((c) => ({
      id: c.id,
      size: c.size,
      duration: c.duration,
      boxShadow: generateShadows(c.count, maxX, maxY, c.color, c.seed),
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 -z-10"
      aria-hidden
      style={{ overflow: "visible" }}
    >
      {layers.map((layer) => (
        <div
          key={layer.id}
          className="absolute left-0 w-px h-px"
          style={{
            width: `${layer.size}px`,
            height: `${layer.size}px`,
            background: "transparent",
            boxShadow: layer.boxShadow,
            animation: `starfieldMove ${layer.duration}s linear infinite`,
          }}
        >
          <span
            className="absolute left-0 block w-px h-px bg-transparent"
            style={{
              top: `${LAYER_HEIGHT}px`,
              width: `${layer.size}px`,
              height: `${layer.size}px`,
              boxShadow: layer.boxShadow,
            }}
            aria-hidden
          />
        </div>
      ))}
    </div>
  );
}
