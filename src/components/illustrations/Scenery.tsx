/**
 * Elemen latar: barisan pohon pinus (nuansa Green Forest Lembang) dan
 * pelaminan berbentuk lengkungan bunga.
 *
 * Semua posisi ditulis eksplisit (bukan Math.random) supaya render di server
 * dan client selalu identik -- menghindari hydration mismatch.
 */

interface PineRowProps {
  className?: string;
  tone: "far" | "mid";
}

const FAR_TREES: Array<[x: number, scale: number]> = [
  [40, 0.72],
  [120, 0.9],
  [196, 0.66],
  [268, 0.84],
  [352, 0.7],
  [430, 0.94],
  [512, 0.68],
  [590, 0.86],
  [668, 0.74],
  [748, 0.9],
  [830, 0.7],
  [910, 0.8],
];

const MID_TREES: Array<[x: number, scale: number]> = [
  [20, 1.15],
  [150, 1.35],
  [290, 1.05],
  [430, 1.4],
  [580, 1.1],
  [720, 1.3],
  [860, 1.18],
  [960, 1.38],
];

function Pine({ x, scale, fill }: { x: number; scale: number; fill: string }) {
  return (
    <g transform={`translate(${x} 300) scale(${scale})`}>
      <path d="M0 0 L-26 0 L0 -54 L26 0 Z" fill={fill} />
      <path d="M0 -34 L-21 -34 L0 -82 L21 -82 Z" fill={fill} />
      <path d="M0 -66 L-16 -66 L0 -106 L16 -106 Z" fill={fill} />
      <rect x="-3" y="-4" width="6" height="14" fill={fill} />
    </g>
  );
}

export function PineRow({ className, tone }: PineRowProps) {
  const trees = tone === "far" ? FAR_TREES : MID_TREES;
  const fill = tone === "far" ? "#c6d2c1" : "#93a892";

  return (
    <svg
      viewBox="0 0 1000 310"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      {trees.map(([x, scale], index) => (
        <Pine key={`${tone}-${index}`} x={x} scale={scale} fill={fill} />
      ))}
    </svg>
  );
}

const ARCH_FLOWERS: Array<[x: number, y: number, r: number, fill: string]> = [
  [40, 150, 9, "#e3c5b4"],
  [47, 109, 7, "#c9d6c2"],
  [68, 73, 9, "#f0dbcb"],
  [100, 46, 7, "#c9d6c2"],
  [139, 32, 10, "#e3c5b4"],
  [181, 32, 8, "#c9d6c2"],
  [220, 46, 10, "#f0dbcb"],
  [252, 73, 7, "#e3c5b4"],
  [273, 109, 9, "#c9d6c2"],
  [280, 150, 7, "#f0dbcb"],
];

export function Altar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 310" className={className} aria-hidden="true">
      {/* panggung */}
      <ellipse cx="160" cy="292" rx="150" ry="16" fill="#e3ddd0" />
      <ellipse cx="160" cy="288" rx="118" ry="12" fill="#efe8dc" />

      {/* lengkungan */}
      <path
        d="M40 292 L40 150 A120 120 0 0 1 280 150 L280 292"
        fill="none"
        stroke="#a9bda6"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M40 292 L40 150 A120 120 0 0 1 280 150 L280 292"
        fill="none"
        stroke="#7d9279"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* rangkaian bunga di lengkungan */}
      {ARCH_FLOWERS.map(([x, y, r, fill], index) => (
        <g key={index}>
          <circle cx={x} cy={y} r={r} fill={fill} />
          <circle cx={x + r * 0.8} cy={y + r * 0.6} r={r * 0.55} fill="#b9cbb2" />
        </g>
      ))}

      {/* dedaunan bawah */}
      <path d="M40 292 C60 274 62 254 58 236" stroke="#93a892" strokeWidth="3" fill="none" />
      <path d="M280 292 C260 274 258 254 262 236" stroke="#93a892" strokeWidth="3" fill="none" />
    </svg>
  );
}

/** Ranting dekoratif tipis untuk hero. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className} fill="none" aria-hidden="true">
      <path d="M60 200 C58 150 60 90 66 20" stroke="#a9bda6" strokeWidth="2" />
      {[40, 66, 92, 118, 144, 170].map((y, index) => {
        const dir = index % 2 === 0 ? 1 : -1;
        return (
          <ellipse
            key={y}
            cx={60 + dir * 16}
            cy={y}
            rx="15"
            ry="7"
            fill="#c6d2c1"
            opacity="0.85"
            transform={`rotate(${dir * 24} ${60 + dir * 16} ${y})`}
          />
        );
      })}
    </svg>
  );
}
