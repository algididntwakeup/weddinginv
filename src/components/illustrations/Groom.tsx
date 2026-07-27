/**
 * Ilustrasi placeholder pengantin pria: jas/beskap + peci.
 * Kaki dipisah jadi dua grup (`js-groom-leg-a` / `js-groom-leg-b`) supaya bisa
 * dianimasikan jadi walk-cycle yang terikat progress scroll.
 */
export default function Groom({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 130 280"
      className={className}
      fill="none"
      stroke="#2b3a30"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className="js-groom-body">
        {/* kaki belakang */}
        <g className="js-groom-leg-b">
          <path
            d="M66 156 L66 254 Q66 262 73 262 Q80 262 80 254 L80 156 Z"
            fill="#3c4f42"
          />
          <ellipse cx="75" cy="266" rx="11" ry="5" fill="#25332b" stroke="none" />
        </g>

        {/* lengan belakang */}
        <g className="js-groom-arm-b">
          <path d="M48 104 C42 124 42 142 45 158" strokeWidth="9" stroke="#41563f" />
        </g>

        {/* kaki depan */}
        <g className="js-groom-leg-a">
          <path
            d="M50 156 L50 254 Q50 262 57 262 Q64 262 64 254 L64 156 Z"
            fill="#46594a"
          />
          <ellipse cx="57" cy="266" rx="11" ry="5" fill="#2b3a30" stroke="none" />
        </g>

        {/* jas */}
        <path
          d="M65 84 L45 95 C41 112 40 140 41 164 L89 164 C90 140 89 112 85 95 Z"
          fill="#46594a"
        />
        <path d="M65 95 L57 120 L65 142 L73 120 Z" fill="#f4efe6" stroke="none" />
        <path d="M65 95 L57 120 L65 142 L73 120 Z" opacity="0.5" strokeWidth="1.1" />
        <circle cx="76" cy="106" r="4" fill="#c9d6c2" stroke="none" />

        {/* lengan depan */}
        <g className="js-groom-arm-a">
          <path d="M84 104 C90 124 90 142 87 158" strokeWidth="9" stroke="#4d6350" />
        </g>

        {/* kepala + peci */}
        <path d="M65 78 L65 86" strokeWidth="9" stroke="#f1ddcd" />
        <circle cx="65" cy="62" r="16" fill="#f6e3d5" />
        <path
          d="M49 56 L49 44 C49 36 81 36 81 44 L81 56 C74 60 56 60 49 56 Z"
          fill="#25332b"
        />
      </g>
    </svg>
  );
}
