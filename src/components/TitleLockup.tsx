import React from 'react';
import type { Language } from '../game/types';

interface TitleLockupProps {
  language: Language;
}

/**
 * Bespoke inline SVG emblem + bilingual title lockup matching the warm sunlit playroom palette.
 */
export const TitleLockup: React.FC<TitleLockupProps> = ({ language }) => {
  const isAr = language === 'ar';

  return (
    <div className="flex flex-col items-center text-center select-none">
      {/* Custom friendly magnifying glass + mystery tile mark */}
      <div className="animate-float-slow mb-2">
        <svg
          width="88"
          height="78"
          viewBox="0 0 96 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="drop-shadow-md"
        >
          {/* Back ivory tile */}
          <rect
            x="16"
            y="14"
            width="42"
            height="42"
            rx="12"
            transform="rotate(-9 16 14)"
            fill="#FFFDF8"
            stroke="#3B2F2F"
            strokeWidth="3.2"
          />
          <circle cx="33" cy="31" r="8" fill="#52B788" stroke="#3B2F2F" strokeWidth="2.4" />
          {/* Front mystery tile */}
          <rect
            x="34"
            y="24"
            width="44"
            height="44"
            rx="12"
            transform="rotate(6 34 24)"
            fill="#FFD166"
            stroke="#3B2F2F"
            strokeWidth="3.2"
          />
          <text
            x="53"
            y="55"
            textAnchor="middle"
            fill="#3B2F2F"
            fontSize="30"
            fontWeight="800"
            fontFamily="Baloo Bhaijaan 2, system-ui, sans-serif"
            transform="rotate(6 53 46)"
          >
            ؟
          </text>
          {/* Coral magnifying glass */}
          <g transform="translate(46, 30)">
            <line
              x1="28"
              y1="28"
              x2="42"
              y2="42"
              stroke="#C44419"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="28"
              y1="28"
              x2="42"
              y2="42"
              stroke="#3B2F2F"
              strokeWidth="12.5"
              strokeLinecap="round"
              opacity="0.22"
              transform="translate(0, 2)"
            />
            <circle cx="17" cy="17" r="15" fill="#DDF3FF" fillOpacity="0.88" stroke="#F26430" strokeWidth="6.5" />
            <circle cx="17" cy="17" r="18" fill="none" stroke="#3B2F2F" strokeWidth="2.5" />
            <path d="M10 13C11 9.5 14 7.5 18 7.5" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Main Title */}
      <h1
        className="font-display font-extrabold tracking-tight text-[#24303C] leading-[1.08]"
        style={{
          fontSize: 'clamp(2.5rem, 6.2vw, 4.1rem)',
          textWrap: 'balance',
          textShadow: '0 3px 0 rgba(255,255,255,0.9)',
        }}
      >
        {isAr ? 'ماذا اختفى؟' : 'What Disappeared?'}
      </h1>

      {/* Gentle companion subtitle in the secondary language */}
      <p className="font-display font-semibold text-[#C44419] text-lg sm:text-xl mt-0.5 tracking-wide">
        {isAr ? 'What Disappeared?' : 'ماذا اختفى؟'}
      </p>
    </div>
  );
};
