import type { CSSProperties } from "react";

const snowflakeAssets = Array.from(
  { length: 11 },
  (_, index) => `/season/winter/snowflakes/snowflake-${index + 1}.svg`,
);

const snowflakeAnchors = [
  [10, 14],
  [39, 8],
  [75, 17],
  [23, 42],
  [57, 35],
  [88, 48],
  [9, 72],
  [43, 67],
  [75, 78],
  [29, 91],
  [92, 91],
] as const;

function createSeededRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffledAssets(random: () => number) {
  const assets = [...snowflakeAssets];

  for (let index = assets.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [assets[index], assets[swapIndex]] = [assets[swapIndex], assets[index]];
  }

  return assets;
}

type WinterSnowflakesProps = {
  className?: string;
  count?: number;
  seed?: number;
};

export function WinterSnowflakes({
  className = "",
  count = 7,
  seed = 202627,
}: WinterSnowflakesProps) {
  const random = createSeededRandom(seed);
  const assets = shuffledAssets(random);
  const visibleCount = Math.min(Math.max(Math.round(count), 1), snowflakeAssets.length);

  return (
    <div className={`winter-snowflakes ${className}`.trim()} aria-hidden="true">
      {snowflakeAnchors.slice(0, visibleCount).map(([anchorX, anchorY], index) => {
        const x = anchorX + (random() - 0.5) * 9;
        const y = anchorY + (random() - 0.5) * 9;
        const size = 11 + random() * 14;
        const rotation = -34 + random() * 68;
        const opacity = 0.54 + random() * 0.38;
        const asset = assets[index];
        const style: CSSProperties = {
          left: `${x}%`,
          top: `${y}%`,
          width: `${size}%`,
          opacity,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          maskImage: `url("${asset}")`,
          WebkitMaskImage: `url("${asset}")`,
        };

        return <span className="winter-snowflakes__flake" key={asset} style={style} />;
      })}
    </div>
  );
}
