import React from 'react';

interface SymbolProps {
  className?: string;
}

/**
 * Refined gold heraldic double-headed eagle insignia.
 * Constructed with mathematically mirrored left/right halves around x=60.
 */
const EagleWingAndHeadHalf: React.FC = () => (
  <g>
    {/* Neck & noble eagle head facing left */}
    <path d="M58.5 41.5 C57.2 35, 53.5 30, 50 24.5 C48.2 21.5, 47.4 18.2, 44.5 16.5 C42 15, 39.2 15.8, 37.8 18 C36.2 18.4, 34 19.6, 33.4 21.8 C35.3 21.2, 37 21.2, 38.4 22 C37.2 22.8, 36.2 23.8, 35.8 25 C38 24.6, 40.4 24.1, 42.6 24.6 C44.2 26.8, 46.8 29.8, 49.4 35.5 C51.2 39.2, 52.8 42.2, 54.4 44.5" />
    {/* Subtle back-head crest feathers */}
    <path d="M46.2 17.5 C47.6 15.2, 49 13.8, 50.6 13.2" />
    <path d="M47.8 19.6 C49.4 17.8, 51 16.8, 52.4 16.4" />
    {/* Calm eye mark */}
    <circle cx="42.4" cy="19.6" r="0.9" fill="currentColor" stroke="none" />
    {/* Neck plumage lines */}
    <path d="M51 28 C53.2 29.2, 54.5 31.2, 55.2 33.8" opacity="0.65" />
    <path d="M52.8 33.5 C54.8 34.8, 56 36.8, 56.6 39" opacity="0.55" />

    {/* Sweeping heraldic wing silhouette */}
    <path d="M54.2 44 C46.5 35.2, 33.5 29, 17 26.5 C12.5 25.8, 8.2 26.2, 5.5 27.6 C10.5 29.5, 16.2 31.8, 22.5 34.2 C16.4 33.5, 11.4 33.9, 7.6 35.8 C13.6 37.6, 19.8 39.2, 26 40.4 C19.8 40.6, 15.2 41.6, 11.6 43.8 C17.8 45.2, 24 46, 30.2 46.2 C24.6 47.4, 20.4 49, 17.2 51.4 C23.2 52, 29.2 51.8, 35 51.2 C30.4 53.2, 26.8 55.2, 24 57.6 C29.8 57.4, 35.8 56.2, 41.4 54.6 C38 56.8, 35.2 59, 33.4 61.2 C39.4 60.2, 45.4 57.6, 51.2 54.2" />

    {/* Interior engraved wing rib curves */}
    <path d="M51 45.5 C43.2 39, 33 34.5, 21.5 31.6" opacity="0.5" />
    <path d="M49.5 48 C42.4 43.2, 33.2 40, 23.5 38.2" opacity="0.45" />
    <path d="M48 50.6 C41.8 47.5, 34.8 45.6, 27.8 44.8" opacity="0.4" />
    <path d="M47 53 C41.8 51.2, 36.4 50.2, 31.6 50" opacity="0.35" />

    {/* Torso flank contour */}
    <path d="M51.2 54.2 C51 60.2, 53.6 66.2, 58 70.6" />
    {/* Internal breast engraving */}
    <path d="M56.5 48.2 C55.6 53.8, 56 59.5, 58.2 64.5" opacity="0.45" />

    {/* Heraldic leg & open talons (no extra emblems held) */}
    <path d="M53.2 64.2 C50.2 67.2, 47.2 69.5, 44.6 71.2" />
    <path d="M44.6 71.2 C42.2 70.6, 40.4 71.4, 39.4 73.2" />
    <path d="M44.6 71.2 C42.8 72.8, 42.2 74.6, 42.6 76.6" />
    <path d="M44.6 71.2 C45.2 73.2, 45.8 74.8, 47.2 76" />

    {/* Split tail plumage (left side) */}
    <path d="M57.6 70.6 C55.2 74.8, 51.8 78.8, 46.8 81.4 C49.4 78, 51.6 74.6, 53.4 70.6" />
    <path d="M58.8 71.2 C57.2 76.6, 55 81.6, 51.4 85.4 C54.2 82.8, 56.8 79, 59 74.4" />
  </g>
);

export const DoubleHeadedEagleMark: React.FC<SymbolProps> = ({ className = 'w-14 h-11' }) => (
  <svg
    viewBox="0 0 120 92"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.35"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Left mirrored half */}
    <EagleWingAndHeadHalf />
    {/* Right mirrored half */}
    <g transform="translate(120,0) scale(-1,1)">
      <EagleWingAndHeadHalf />
    </g>
    {/* Central axis spine & central tail feather tip */}
    <path d="M60 40.8 L60 66.5" opacity="0.45" />
    <path d="M59 71.2 C59.4 77.6, 59.8 83.2, 60 88 C60.2 83.2, 60.6 77.6, 61 71.2" />
    {/* Subtle chest joining collar arc */}
    <path d="M55.5 42.2 Q60 44.8 64.5 42.2" opacity="0.65" />
  </svg>
);

/**
 * Minimalist alchemical Sun and Moon conjunction.
 * Refined gold line art with restrained deep purple shading.
 */
const SUN_RAYS = Array.from({ length: 16 }, (_, i) => {
  const angleDeg = i * 22.5;
  const rad = (angleDeg * Math.PI) / 180;
  const isCardinal = i % 4 === 0;
  const isDiagonal = i % 2 === 0 && !isCardinal;
  const rInner = 23;
  const rOuter = isCardinal ? 47 : isDiagonal ? 40 : 32.5;
  const x1 = 60 + Math.cos(rad) * rInner;
  const y1 = 60 + Math.sin(rad) * rInner;
  const x2 = 60 + Math.cos(rad) * rOuter;
  const y2 = 60 + Math.sin(rad) * rOuter;
  return { x1, y1, x2, y2, isCardinal, isDiagonal };
});

export const SunAndMoonMark: React.FC<SymbolProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle celestial horizon circle */}
    <circle cx="60" cy="60" r="52" strokeWidth="0.85" opacity="0.48" />
    <circle
      cx="60"
      cy="60"
      r="49"
      strokeWidth="0.7"
      strokeDasharray="1.5 5"
      opacity="0.42"
    />

    {/* Radiating solar rays (slightly muted behind the moon side) */}
    {SUN_RAYS.map((ray, idx) => (
      <line
        key={idx}
        x1={ray.x1.toFixed(2)}
        y1={ray.y1.toFixed(2)}
        x2={ray.x2.toFixed(2)}
        y2={ray.y2.toFixed(2)}
        strokeWidth={ray.isCardinal ? '1.35' : ray.isDiagonal ? '1.05' : '0.85'}
        opacity={ray.isCardinal ? '0.96' : ray.isDiagonal ? '0.8' : '0.58'}
      />
    ))}

    {/* Solar disc with deep purple inner atmosphere */}
    <circle
      cx="60"
      cy="60"
      r="20.5"
      fill="rgba(61, 9, 102, 0.58)"
      strokeWidth="1.4"
    />
    <circle cx="60" cy="60" r="16" strokeWidth="0.85" opacity="0.6" />

    {/* Crescent Moon resting in balanced conjunction over the left limb */}
    <path
      d="M64 39.2 A21 21 0 1 0 64 80.8 A16.8 16.8 0 1 1 64 39.2 Z"
      fill="rgba(22, 4, 38, 0.94)"
      strokeWidth="1.4"
    />
    {/* Fine inner arc shimmer on the solar right edge */}
    <path
      d="M69 44.5 A17 17 0 0 1 69 75.5"
      strokeWidth="0.65"
      opacity="0.55"
    />
  </svg>
);

/**
 * Mathematically tapered Ouroboros serpent geometry computed at module load
 * so the circular silhouette and dorsal engravings are completely seamless.
 */
function buildOuroborosPaths() {
  const cx = 100;
  const cy = 100;
  const baseRadius = 70;
  const steps = 110;
  // Clockwise from 14° (just behind neck at top-right) around to 349° (tail entering mouth)
  const startAngleDeg = -76;
  const sweepDeg = 335;

  const outerPoints: string[] = [];
  const innerPoints: string[] = [];
  const scaleTicks: Array<{ d: string; opacity: number }> = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = neck, 1 = tail tip
    const angleDeg = startAngleDeg + t * sweepDeg;
    const rad = (angleDeg * Math.PI) / 180;

    // Graceful anatomical taper: fuller through shoulders/midbody, slender toward tail
    const halfWidth =
      6.4 * Math.pow(1 - t, 0.82) + 1.3 * (1 - t * 0.45) + 1.1 * Math.sin(t * Math.PI * 0.65);

    const rOut = baseRadius + halfWidth;
    const rIn = baseRadius - halfWidth;

    const ox = cx + Math.cos(rad) * rOut;
    const oy = cy + Math.sin(rad) * rOut;
    const ix = cx + Math.cos(rad) * rIn;
    const iy = cy + Math.sin(rad) * rIn;

    outerPoints.push(`${i === 0 ? 'M' : 'L'}${ox.toFixed(2)} ${oy.toFixed(2)}`);
    innerPoints.unshift(`L${ix.toFixed(2)} ${iy.toFixed(2)}`);

    // Delicate engraved dorsal chevron ticks along the body
    if (i >= 3 && i <= steps - 14 && i % 4 === 0) {
      const prevRad = ((angleDeg - 2.6) * Math.PI) / 180;
      const rMid = baseRadius;
      const tickSpan = halfWidth * 0.72;
      const xA = cx + Math.cos(prevRad) * (rMid - tickSpan);
      const yA = cy + Math.sin(prevRad) * (rMid - tickSpan);
      const xTip = cx + Math.cos(rad) * rMid;
      const yTip = cy + Math.sin(rad) * rMid;
      const xB = cx + Math.cos(prevRad) * (rMid + tickSpan);
      const yB = cy + Math.sin(prevRad) * (rMid + tickSpan);
      scaleTicks.push({
        d: `M${xA.toFixed(2)} ${yA.toFixed(2)} L${xTip.toFixed(2)} ${yTip.toFixed(2)} L${xB.toFixed(2)} ${yB.toFixed(2)}`,
        opacity: Math.max(0.2, 0.65 * (1 - t * 0.7)),
      });
    }
  }

  return {
    bodyPath: `${outerPoints.join(' ')} ${innerPoints.join(' ')} Z`,
    scaleTicks,
  };
}

const OUROBOROS_GEOMETRY = buildOuroborosPaths();

/**
 * Refined ancient Ouroboros line-art emblem (serpent consuming its own tail).
 */
export const OuroborosMark: React.FC<SymbolProps> = ({ className = 'w-64 h-64' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle seal rings framing the serpent */}
    <circle cx="100" cy="100" r="88" strokeWidth="0.85" opacity="0.46" />
    <circle cx="100" cy="100" r="52" strokeWidth="0.85" opacity="0.4" />
    <circle
      cx="100"
      cy="100"
      r="84"
      strokeWidth="0.7"
      strokeDasharray="1.5 6"
      opacity="0.38"
    />

    {/* Smooth tapered serpent body */}
    <path
      d={OUROBOROS_GEOMETRY.bodyPath}
      fill="rgba(43, 6, 74, 0.42)"
      strokeWidth="1.3"
    />

    {/* Engraved dorsal chevrons */}
    {OUROBOROS_GEOMETRY.scaleTicks.map((tick, idx) => (
      <path
        key={idx}
        d={tick.d}
        strokeWidth="0.85"
        opacity={Math.min(0.9, tick.opacity + 0.2).toFixed(2)}
      />
    ))}

    {/* Tail tip flowing cleanly into the jaws at the top */}
    <path
      d="M84 30.8 C88.5 29.8, 93 29.5, 98.5 29.8"
      strokeWidth="0.85"
      opacity="0.75"
    />

    {/* Noble serpent head consuming the tail tip (centered at 12 o'clock) */}
    <path
      d="M116.8 32 C114.2 26.2, 108.4 22.8, 101.8 23.2 C97.2 23.5, 93 25.4, 90.2 28.4 C94.6 28.2, 98.6 28.8, 101.8 30.2 C98.6 31.8, 94.8 32.8, 90.6 33.4 C94.4 36.2, 99.6 38.2, 105.6 38.4 C110.2 38.5, 114.2 37.8, 117 36.4"
      fill="rgba(30, 5, 52, 0.85)"
      strokeWidth="1.15"
    />
    {/* Refined brow ridge & calm eye */}
    <path d="M107.8 26.4 C104.6 25.8, 101.2 26, 98.2 27.2" strokeWidth="0.7" opacity="0.65" />
    <circle cx="102.6" cy="28.1" r="1" fill="currentColor" stroke="none" />
    {/* Subtle neck band separating head and coils */}
    <path d="M115.2 29.6 C113.4 32.6, 113.2 35.6, 114.8 38.2" strokeWidth="0.8" opacity="0.55" />
  </svg>
);

/**
 * Restrained architectural hairline section dividers housing the insignias.
 */
export const HeraldicEagleDivider: React.FC = () => (
  <div
    aria-hidden="true"
    className="mx-auto flex max-w-2xl items-center justify-center gap-5 px-5 py-4 sm:py-6"
  >
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#5B1291]/75 to-[#D99B26]/65" />
    <DoubleHeadedEagleMark className="h-11 w-14 shrink-0 text-[#E8B84B]/90 drop-shadow-[0_0_12px_rgba(217,155,38,0.28)]" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#5B1291]/75 to-[#D99B26]/65" />
  </div>
);

export const CelestialConjunctionDivider: React.FC = () => (
  <div
    aria-hidden="true"
    className="mx-auto flex max-w-2xl items-center justify-center gap-5 px-5 py-4 sm:py-6"
  >
    <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#5B1291]/75 to-[#D99B26]/65" />
    <SunAndMoonMark className="h-12 w-12 shrink-0 text-[#E8B84B]/90 drop-shadow-[0_0_12px_rgba(217,155,38,0.28)]" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#5B1291]/75 to-[#D99B26]/65" />
  </div>
);
