import React from 'react';

/**
 * Custom monogram crest SVG inspired by Angel Beauty salon's own
 * antique-gold "A" botanical wreath mark on its Google Maps menu posters.
 */
export function CrestLogo({ light = true, compact = false }) {
  const accent = light ? '#D9B25F' : '#8F1545';
  const titleColor = light ? 'text-[#FBF7F2]' : 'text-[#2A0826]';
  const subColor = light ? 'text-[#D9B25F]' : 'text-[#6A3B54]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer fine botanical ring */}
        <circle cx="32" cy="32" r="28" stroke={accent} strokeWidth="1.2" opacity="0.85" />
        <circle cx="32" cy="32" r="24" stroke={accent} strokeWidth="0.6" strokeDasharray="2 3" opacity="0.65" />
        {/* Delicate side leaf sprigs */}
        <path
          d="M11 38C9 33 10 27 14 23M11 32C8 31 7 29 8 27M13 26C11 25 10 23 11 21"
          stroke={accent}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M53 38C55 33 54 27 50 23M53 32C56 31 57 29 56 27M51 26C53 25 54 23 53 21"
          stroke={accent}
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Serif monogram A */}
        <path
          d="M32 16L20 45M32 16L44 45M24 35.5H40M17.5 45H23M41 45H46.5"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="12" r="1.4" fill={accent} />
      </svg>

      <div className="leading-none">
        <span
          className={`block font-display text-xl sm:text-2xl font-semibold tracking-[0.22em] ${titleColor}`}
        >
          ANGEL
        </span>
        <span
          className={`block mt-1 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.28em] ${subColor}`}
        >
          Beauty Salon
        </span>
      </div>
    </div>
  );
}
