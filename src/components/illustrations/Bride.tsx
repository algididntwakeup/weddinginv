/**
 * Ilustrasi placeholder pengantin wanita: hijab + gaun pernikahan.
 * Gaya paper-cut minimalis (bidang warna lembut + garis tipis), tanpa detail
 * wajah supaya netral dan gampang diganti aset final nanti.
 *
 * Class `js-*` dipakai sebagai hook animasi oleh LoveStory.tsx -- jangan
 * dihapus kalau mengganti bentuknya.
 */
export default function Bride({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 280"
      className={className}
      fill="none"
      stroke="#5c7060"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g className="js-bride-body">
        {/* selendang hijab yang menjuntai -- ikut bergoyang saat berjalan */}
        <g className="js-bride-veil">
          <path
            d="M50 108 C39 132 35 158 40 184 L55 174 C48 152 51 130 57 112 Z"
            fill="#e8d3c4"
            opacity="0.85"
          />
        </g>

        {/* gaun */}
        <g className="js-bride-gown">
          <path
            d="M55 116 C46 123 40 140 36 168 C31 204 26 244 22 272 L118 272 C114 244 109 204 104 168 C100 140 94 123 85 116 Z"
            fill="#fbf7f0"
          />
          <path d="M70 130 L70 266" opacity="0.35" strokeWidth="1.1" />
          <path d="M22 272 C48 266 92 266 118 272" opacity="0.5" strokeWidth="1.1" />
        </g>

        {/* lengan memegang buket */}
        <path d="M57 126 C50 141 53 155 63 161" strokeWidth="5" stroke="#f1ddcd" />
        <path d="M83 126 C90 141 87 155 77 161" strokeWidth="5" stroke="#f1ddcd" />

        {/* buket */}
        <g className="js-bride-bouquet">
          <circle cx="70" cy="166" r="7" fill="#c9d6c2" />
          <circle cx="62" cy="171" r="5.5" fill="#e3c5b4" />
          <circle cx="78" cy="171" r="5.5" fill="#e3c5b4" />
          <circle cx="70" cy="176" r="4.5" fill="#b9cbb2" />
          <path d="M70 180 L70 190" strokeWidth="1.4" />
        </g>

        {/* hijab */}
        <path
          d="M70 32 C51 32 43 49 43 68 C43 85 47 97 50 111 C52 121 54 129 55 137 L85 137 C86 129 88 121 90 111 C93 97 97 85 97 68 C97 49 89 32 70 32 Z"
          fill="#e8d3c4"
        />
        {/* bukaan wajah */}
        <ellipse cx="70" cy="66" rx="12" ry="14.5" fill="#f6e3d5" stroke="none" />
        <path d="M58 60 C62 55 78 55 82 60" opacity="0.4" strokeWidth="1.1" />
      </g>
    </svg>
  );
}
