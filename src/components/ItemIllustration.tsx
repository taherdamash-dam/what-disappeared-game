import React from 'react';

interface ItemIllustrationProps {
  id: string;
  className?: string;
}

const INK = '#3B2F2F';

/**
 * Hand-crafted flat-storybook vector SVG library for all 54 game items.
 * 100% consistent across devices/browsers and works completely offline.
 */
export const ItemIllustration: React.FC<ItemIllustrationProps> = ({ id, className = 'w-14 h-14' }) => {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {renderArtwork(id)}
    </svg>
  );
};

function renderArtwork(id: string): React.ReactNode {
  switch (id) {
    // ────────── ANIMALS ──────────
    case 'lion':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="40" cy="41" r="26" fill="#E38B29" />
          <circle cx="24" cy="24" r="7" fill="#F6C36B" />
          <circle cx="56" cy="24" r="7" fill="#F6C36B" />
          <circle cx="40" cy="43" r="17" fill="#F9D582" />
          <circle cx="33" cy="40" r="2.2" fill={INK} />
          <circle cx="47" cy="40" r="2.2" fill={INK} />
          <path d="M36 46L40 50L44 46Z" fill="#C9593B" />
          <path d="M40 50V53M35 53C37 55 39 55 40 53C41 55 43 55 45 53" fill="none" strokeWidth="2.2" />
        </g>
      );
    case 'cat':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 36L20 14L35 25Z" fill="#F4A261" />
          <path d="M58 36L60 14L45 25Z" fill="#F4A261" />
          <path d="M24 31L23 20L32 27Z" fill="#F9C6C9" stroke="none" />
          <path d="M56 31L57 20L48 27Z" fill="#F9C6C9" stroke="none" />
          <ellipse cx="40" cy="45" rx="22" ry="19" fill="#F4A261" />
          <ellipse cx="40" cy="51" rx="10" ry="7" fill="#FFF3E0" stroke="none" />
          <circle cx="32" cy="42" r="2.4" fill={INK} />
          <circle cx="48" cy="42" r="2.4" fill={INK} />
          <path d="M37 48L40 51L43 48Z" fill="#E76F51" />
          <path d="M18 47H26M19 52H26M62 47H54M61 52H54" strokeWidth="2" />
        </g>
      );
    case 'fish':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M53 40L68 26V54L53 40Z" fill="#4BA3E3" />
          <path d="M34 25C40 16 49 18 49 27" fill="#70C1F5" />
          <ellipse cx="36" cy="40" rx="23" ry="15" fill="#4BA3E3" />
          <path d="M32 27C37 35 37 45 32 53" fill="none" stroke="#FFF" strokeWidth="3.5" opacity="0.7" />
          <circle cx="24" cy="36" r="3" fill="#FFF" />
          <circle cx="23.2" cy="36" r="1.4" fill={INK} />
          <path d="M15 43C18 44 21 44 23 42" fill="none" strokeWidth="2.2" />
          <path d="M38 41L46 37V45L38 41Z" fill="#F9C74F" />
        </g>
      );
    case 'duck':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 45C15 45 14 59 27 60H53C63 60 66 50 61 42C57 36 47 38 43 41C41 31 39 20 29 20C21 20 18 27 21 34C22 38 22 42 22 45Z" fill="#FFD166" />
          <path d="M19 30L9 32L19 36Z" fill="#F3722C" />
          <circle cx="27" cy="28" r="2.3" fill={INK} />
          <path d="M37 46C42 41 53 42 56 49C51 54 41 54 37 46Z" fill="#F6BD60" />
        </g>
      );
    case 'butterfly':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 38C30 18 12 18 14 34C15 43 27 45 40 42Z" fill="#C77DFF" />
          <path d="M40 38C50 18 68 18 66 34C65 43 53 45 40 42Z" fill="#C77DFF" />
          <path d="M40 42C26 42 18 52 24 60C29 66 38 58 40 48Z" fill="#FF99C8" />
          <path d="M40 42C54 42 62 52 56 60C51 66 42 58 40 48Z" fill="#FF99C8" />
          <circle cx="25" cy="31" r="4" fill="#FFD166" stroke="none" />
          <circle cx="55" cy="31" r="4" fill="#FFD166" stroke="none" />
          <rect x="37" y="25" width="6" height="34" rx="3" fill="#4A3F55" />
          <path d="M38 25L33 17M42 25L47 17" strokeWidth="2.2" />
        </g>
      );
    case 'turtle':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="22" cy="54" rx="6" ry="5" fill="#74C69D" />
          <ellipse cx="52" cy="54" rx="6" ry="5" fill="#74C69D" />
          <path d="M58 41C65 37 70 41 68 47C66 51 59 50 56 48Z" fill="#74C69D" />
          <circle cx="64" cy="43" r="1.7" fill={INK} />
          <path d="M14 50C14 31 27 24 38 24C49 24 60 31 60 50Z" fill="#40916C" />
          <path d="M27 33H49L53 45H22Z" fill="#52B788" strokeWidth="2" />
          <path d="M38 24V33M22 45H14M53 45H60" strokeWidth="2" />
        </g>
      );

    // ────────── FRUITS ──────────
    case 'apple':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 24C40 16 45 12 48 11" fill="none" stroke="#6D4C41" strokeWidth="3.5" />
          <path d="M41 21C49 12 60 15 58 24C52 28 45 26 41 21Z" fill="#52B788" />
          <path d="M40 27C30 20 15 28 17 45C19 59 29 66 37 64C39 63.5 41 63.5 43 64C51 66 61 59 63 45C65 28 50 20 40 27Z" fill="#E63946" />
          <path d="M26 36C24 41 25 47 28 51" fill="none" stroke="#FFF" strokeWidth="3.5" opacity="0.7" />
        </g>
      );
    case 'banana':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M53 16C59 31 53 53 31 62C22 65 15 61 15 56C29 53 42 40 46 21C47 16 50 13 53 16Z" fill="#FFD166" />
          <path d="M48 18C52 33 46 50 27 57" fill="none" stroke="#FFF5C2" strokeWidth="3" />
          <path d="M51 14L54 19" stroke="#6D4C41" strokeWidth="3.5" />
          <circle cx="15" cy="57" r="2.2" fill="#6D4C41" stroke="none" />
        </g>
      );
    case 'strawberry':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 23C25 23 18 35 23 50C27 61 36 67 40 67C44 67 53 61 57 50C62 35 55 23 40 23Z" fill="#F24B6A" />
          <path d="M25 25L33 17L40 24L47 17L55 25L47 29L40 24L33 29Z" fill="#40B37A" />
          <path d="M40 12V20" stroke="#40B37A" strokeWidth="3.5" />
          <g fill="#FFE08A" stroke="none">
            <ellipse cx="32" cy="36" rx="1.7" ry="2.6" />
            <ellipse cx="48" cy="36" rx="1.7" ry="2.6" />
            <ellipse cx="40" cy="44" rx="1.7" ry="2.6" />
            <ellipse cx="31" cy="50" rx="1.7" ry="2.6" />
            <ellipse cx="49" cy="50" rx="1.7" ry="2.6" />
            <ellipse cx="40" cy="58" rx="1.7" ry="2.6" />
          </g>
        </g>
      );
    case 'orange':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="40" cy="44" r="22" fill="#FF922B" />
          <path d="M40 22V14" stroke="#6D4C41" strokeWidth="3.5" />
          <path d="M40 19C49 12 58 16 55 23C49 26 44 24 40 19Z" fill="#52B788" />
          <path d="M26 35C24 41 26 47 30 51" fill="none" stroke="#FFE0B2" strokeWidth="3.5" opacity="0.8" />
          <circle cx="49" cy="51" r="1.4" fill="#D97014" stroke="none" />
          <circle cx="53" cy="44" r="1.4" fill="#D97014" stroke="none" />
          <circle cx="46" cy="56" r="1.4" fill="#D97014" stroke="none" />
        </g>
      );
    case 'watermelon':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 36C12 56 25 65 40 65C55 65 68 56 68 36Z" fill="#40B37A" />
          <path d="M17 36C17 51 28 59 40 59C52 59 63 51 63 36Z" fill="#FFF7EC" stroke="none" />
          <path d="M20 36C20 49 29 56 40 56C51 56 60 49 60 36Z" fill="#F2506E" />
          <g fill={INK} stroke="none">
            <ellipse cx="32" cy="43" rx="1.8" ry="2.8" />
            <ellipse cx="40" cy="48" rx="1.8" ry="2.8" />
            <ellipse cx="48" cy="43" rx="1.8" ry="2.8" />
          </g>
        </g>
      );
    case 'grapes':
      return (
        <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 20V12" stroke="#6D4C41" strokeWidth="3.2" />
          <path d="M41 18C48 12 56 15 53 21C48 24 44 22 41 18Z" fill="#52B788" />
          <circle cx="30" cy="29" r="8.5" fill="#9B5DE5" />
          <circle cx="40" cy="29" r="8.5" fill="#8443D6" />
          <circle cx="50" cy="29" r="8.5" fill="#9B5DE5" />
          <circle cx="34" cy="41" r="8.5" fill="#8443D6" />
          <circle cx="46" cy="41" r="8.5" fill="#9B5DE5" />
          <circle cx="40" cy="53" r="8.5" fill="#7232C4" />
          <circle cx="27" cy="26" r="2" fill="#E3C8FF" stroke="none" />
          <circle cx="47" cy="26" r="2" fill="#E3C8FF" stroke="none" />
          <circle cx="37" cy="50" r="2" fill="#E3C8FF" stroke="none" />
        </g>
      );

    // ────────── VEHICLES ──────────
    case 'car':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M21 40L28 24H52L59 40Z" fill="#F25C54" />
          <path d="M27 38L31 28H49L53 38Z" fill="#C7ECFF" strokeWidth="2" />
          <rect x="11" y="38" width="58" height="16" rx="6" fill="#E63946" />
          <circle cx="24" cy="54" r="8" fill="#495057" />
          <circle cx="24" cy="54" r="3.4" fill="#E9ECEF" />
          <circle cx="56" cy="54" r="8" fill="#495057" />
          <circle cx="56" cy="54" r="3.4" fill="#E9ECEF" />
          <circle cx="64" cy="45" r="2.6" fill="#FFD166" />
        </g>
      );
    case 'bus':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="10" y="24" width="60" height="30" rx="6" fill="#FFD166" />
          <rect x="16" y="30" width="11" height="11" rx="2" fill="#C7ECFF" />
          <rect x="31" y="30" width="11" height="11" rx="2" fill="#C7ECFF" />
          <rect x="46" y="30" width="18" height="11" rx="2" fill="#C7ECFF" />
          <path d="M10 47H70" stroke="#F4A261" strokeWidth="3" />
          <circle cx="24" cy="55" r="7.5" fill="#495057" />
          <circle cx="24" cy="55" r="3" fill="#E9ECEF" />
          <circle cx="56" cy="55" r="7.5" fill="#495057" />
          <circle cx="56" cy="55" r="3" fill="#E9ECEF" />
        </g>
      );
    case 'firetruck':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="10" y="28" width="40" height="26" rx="4" fill="#E03131" />
          <path d="M50 32H62L69 42V54H50Z" fill="#FA5252" />
          <path d="M53 35H60L64 42H53Z" fill="#C7ECFF" strokeWidth="2" />
          <path d="M16 25H44M16 21H44M22 21V25M30 21V25M38 21V25" stroke="#E9ECEF" strokeWidth="2.6" />
          <rect x="52" y="26" width="8" height="5" rx="2" fill="#339AF0" />
          <circle cx="24" cy="55" r="7.5" fill="#495057" />
          <circle cx="24" cy="55" r="3" fill="#E9ECEF" />
          <circle cx="58" cy="55" r="7.5" fill="#495057" />
          <circle cx="58" cy="55" r="3" fill="#E9ECEF" />
        </g>
      );
    case 'racecar':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 41L10 31H20L22 41Z" fill="#1D4ED8" />
          <path d="M14 48C14 39 24 35 36 35H48L68 43C71 45 71 49 66 50H16Z" fill="#3B82F6" />
          <path d="M31 35L36 28H45L48 35Z" fill="#C7ECFF" />
          <path d="M22 43H56" stroke="#FFD166" strokeWidth="3" />
          <circle cx="24" cy="52" r="8" fill="#343A40" />
          <circle cx="24" cy="52" r="3.4" fill="#FFD166" />
          <circle cx="57" cy="52" r="8" fill="#343A40" />
          <circle cx="57" cy="52" r="3.4" fill="#FFD166" />
        </g>
      );
    case 'taxi':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="34" y="19" width="12" height="6" rx="2" fill="#FFF" />
          <path d="M21 40L28 25H52L59 40Z" fill="#FCC419" />
          <path d="M27 38L31 29H49L53 38Z" fill="#C7ECFF" strokeWidth="2" />
          <rect x="11" y="38" width="58" height="16" rx="6" fill="#FAB005" />
          <path d="M20 46H26M32 46H38M44 46H50M56 46H60" stroke={INK} strokeWidth="3.5" />
          <circle cx="24" cy="54" r="8" fill="#495057" />
          <circle cx="24" cy="54" r="3.2" fill="#E9ECEF" />
          <circle cx="56" cy="54" r="8" fill="#495057" />
          <circle cx="56" cy="54" r="3.2" fill="#E9ECEF" />
        </g>
      );
    case 'bicycle':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="22" cy="50" r="13" fill="none" stroke="#495057" strokeWidth="3.8" />
          <circle cx="58" cy="50" r="13" fill="none" stroke="#495057" strokeWidth="3.8" />
          <path d="M22 50L35 33H52L58 50M35 33L41 50H22M52 33L49 23H57" fill="none" stroke="#20C997" strokeWidth="3.6" />
          <path d="M30 28H39" stroke={INK} strokeWidth="4" />
          <circle cx="41" cy="50" r="3" fill="#FFD166" />
        </g>
      );

    // ────────── TOYS ──────────
    case 'teddy':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="24" cy="24" r="8" fill="#C68B59" />
          <circle cx="56" cy="24" r="8" fill="#C68B59" />
          <circle cx="24" cy="24" r="4" fill="#F0C9A2" stroke="none" />
          <circle cx="56" cy="24" r="4" fill="#F0C9A2" stroke="none" />
          <ellipse cx="40" cy="54" rx="16" ry="14" fill="#C68B59" />
          <circle cx="40" cy="36" r="16" fill="#C68B59" />
          <ellipse cx="40" cy="41" rx="7.5" ry="6" fill="#F5D7B8" stroke="none" />
          <circle cx="34" cy="34" r="2.2" fill={INK} />
          <circle cx="46" cy="34" r="2.2" fill={INK} />
          <ellipse cx="40" cy="39.5" rx="3" ry="2.2" fill={INK} />
          <path d="M37 44C38.5 46 41.5 46 43 44" fill="none" strokeWidth="2" />
          <ellipse cx="40" cy="57" rx="8" ry="6.5" fill="#F5D7B8" stroke="none" />
        </g>
      );
    case 'ball':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="40" cy="40" r="25" fill="#FFFFFF" />
          <path d="M40 15C53 20 62 31 65 40C53 45 45 55 40 65C32 52 24 44 15 40C20 27 30 18 40 15Z" fill="#4DABF7" opacity="0.85" />
          <circle cx="40" cy="40" r="8" fill="#FFD166" />
          <path d="M40 15V32M40 48V65M15 40H32M48 40H65" stroke={INK} strokeWidth="2.4" />
          <circle cx="40" cy="40" r="25" fill="none" />
        </g>
      );
    case 'kite':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 11L61 33L40 55L19 33Z" fill="#FF6B6B" />
          <path d="M40 11L61 33H40Z" fill="#FFD166" />
          <path d="M40 33H19L40 55Z" fill="#4ECDC4" />
          <path d="M40 55C46 61 35 65 43 71" fill="none" stroke={INK} strokeWidth="2.4" />
          <circle cx="41" cy="61" r="2.6" fill="#FF9F1C" />
          <circle cx="39" cy="67" r="2.6" fill="#FF9F1C" />
        </g>
      );
    case 'blocks':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="14" y="38" width="24" height="24" rx="4" fill="#FF6B6B" />
          <rect x="42" y="38" width="24" height="24" rx="4" fill="#4DABF7" />
          <rect x="28" y="14" width="24" height="24" rx="4" fill="#FFD166" />
          <path d="M40 20L44 30H36Z" fill="#FFF" stroke="none" />
          <circle cx="26" cy="50" r="5" fill="#FFF" opacity="0.85" stroke="none" />
          <rect x="49" y="45" width="10" height="10" rx="2" fill="#FFF" opacity="0.85" stroke="none" />
        </g>
      );
    case 'robot':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 12V22" strokeWidth="3" />
          <circle cx="40" cy="11" r="4" fill="#FF6B6B" />
          <rect x="20" y="22" width="40" height="26" rx="7" fill="#74C0FC" />
          <rect x="13" y="31" width="7" height="10" rx="3" fill="#FFD166" />
          <rect x="60" y="31" width="7" height="10" rx="3" fill="#FFD166" />
          <circle cx="31" cy="34" r="4.5" fill="#FFF" />
          <circle cx="31" cy="34" r="2" fill={INK} />
          <circle cx="49" cy="34" r="4.5" fill="#FFF" />
          <circle cx="49" cy="34" r="2" fill={INK} />
          <rect x="31" y="41" width="18" height="4" rx="2" fill="#FFF" />
          <rect x="24" y="48" width="32" height="18" rx="4" fill="#4DABF7" />
          <circle cx="33" cy="57" r="3" fill="#FFD166" />
          <circle cx="47" cy="57" r="3" fill="#69DB7C" />
        </g>
      );
    case 'drum':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 14L38 28" stroke="#8D5524" strokeWidth="3.8" />
          <path d="M58 14L42 28" stroke="#8D5524" strokeWidth="3.8" />
          <rect x="16" y="32" width="48" height="30" rx="4" fill="#E63946" />
          <ellipse cx="40" cy="32" rx="24" ry="8" fill="#FFF3DC" />
          <path d="M18 39L29 61L40 40L51 61L62 39" fill="none" stroke="#FFD166" strokeWidth="3" />
        </g>
      );

    // ────────── HOUSEHOLD ──────────
    case 'cup':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M55 34C66 34 66 51 54 51" fill="none" stroke="#4ECDC4" strokeWidth="6" />
          <path d="M55 34C66 34 66 51 54 51" fill="none" stroke={INK} strokeWidth="2.6" />
          <path d="M19 29H57V45C57 57 48 63 38 63C28 63 19 57 19 45Z" fill="#4ECDC4" />
          <ellipse cx="38" cy="29" rx="19" ry="5" fill="#FFF5E1" />
          <path d="M31 19C31 15 34 15 34 12M43 19C43 15 46 15 46 12" fill="none" stroke="#9AA5B1" strokeWidth="2.4" />
        </g>
      );
    case 'lamp':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M26 16H54L62 40H18Z" fill="#FFD166" />
          <path d="M40 40V60" stroke="#7F5539" strokeWidth="5" />
          <ellipse cx="40" cy="63" rx="16" ry="5" fill="#7F5539" />
          <path d="M32 22L28 34" stroke="#FFF" strokeWidth="3" opacity="0.7" />
        </g>
      );
    case 'key':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="27" cy="40" r="14" fill="#FCC419" />
          <circle cx="27" cy="40" r="6" fill="#FFF3BF" />
          <rect x="40" y="36" width="27" height="8" rx="3" fill="#FCC419" />
          <path d="M53 44V54H58V44M61 44V51H66V44" fill="#FCC419" />
        </g>
      );
    case 'clock':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="23" cy="21" r="7" fill="#FF6B6B" />
          <circle cx="57" cy="21" r="7" fill="#FF6B6B" />
          <path d="M26 61L20 67M54 61L60 67" strokeWidth="3.5" />
          <circle cx="40" cy="42" r="22" fill="#FFFFFF" stroke="#E03131" strokeWidth="5" />
          <circle cx="40" cy="42" r="24" fill="none" stroke={INK} strokeWidth="2.4" />
          <path d="M40 42V29M40 42L50 47" strokeWidth="3" />
          <circle cx="40" cy="42" r="2.6" fill={INK} />
        </g>
      );
    case 'umbrella':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 16V58C40 65 31 65 31 58" fill="none" stroke="#6D4C41" strokeWidth="3.6" />
          <path d="M12 42C12 24 25 16 40 16C55 16 68 24 68 42C62 38 56 38 50 42C44 38 36 38 30 42C24 38 18 38 12 42Z" fill="#F06595" />
          <path d="M40 16C34 24 30 33 30 42M40 16C46 24 50 33 50 42" fill="none" strokeWidth="2.2" />
        </g>
      );
    case 'gift':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 24C28 11 19 20 31 24Z" fill="#FFD166" />
          <path d="M40 24C52 11 61 20 49 24Z" fill="#FFD166" />
          <rect x="18" y="34" width="44" height="30" rx="4" fill="#FF6B6B" />
          <rect x="14" y="24" width="52" height="12" rx="3" fill="#FA5252" />
          <rect x="35" y="24" width="10" height="40" fill="#FFD166" />
        </g>
      );

    // ────────── FOOD ──────────
    case 'pizza':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 13L64 59C50 67 30 67 16 59Z" fill="#FFD166" />
          <path d="M16 59C30 67 50 67 64 59L60 52C48 59 32 59 20 52Z" fill="#E39A4A" />
          <circle cx="40" cy="34" r="4.5" fill="#E63946" />
          <circle cx="31" cy="46" r="4.5" fill="#E63946" />
          <circle cx="49" cy="46" r="4.5" fill="#E63946" />
        </g>
      );
    case 'cupcake':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 42H58L52 65H28Z" fill="#F4A261" />
          <path d="M32 42L34 65M48 42L46 65" stroke="#D97B3A" strokeWidth="2.2" />
          <path d="M18 42C16 32 25 25 32 26C33 17 47 17 48 26C55 25 64 32 62 42Z" fill="#FF99C8" />
          <circle cx="40" cy="17" r="5" fill="#E63946" />
        </g>
      );
    case 'bread':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <path d="M22 61V39C14 35 16 20 29 20H51C64 20 66 35 58 39V61Z" fill="#E6A962" />
          <path d="M27 57V36C21 33 23 25 31 25H49C57 25 59 33 53 36V57Z" fill="#FFF0D4" stroke="none" />
          <path d="M22 61V39C14 35 16 20 29 20H51C64 20 66 35 58 39V61Z" fill="none" />
        </g>
      );
    case 'cheese':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M14 40L52 20L66 36V56H14Z" fill="#FFD43B" />
          <path d="M14 40H66" strokeWidth="2.2" />
          <circle cx="28" cy="49" r="4.5" fill="#E6A700" strokeWidth="1.8" />
          <circle cx="47" cy="48" r="5.5" fill="#E6A700" strokeWidth="1.8" />
          <circle cx="41" cy="34" r="3" fill="#E6A700" stroke="none" />
        </g>
      );
    case 'icecream':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M27 42H53L40 69Z" fill="#E6A962" />
          <path d="M32 45L45 58M48 45L35 58" stroke="#C5863F" strokeWidth="2" />
          <circle cx="32" cy="34" r="11" fill="#FF99C8" />
          <circle cx="48" cy="34" r="11" fill="#A0E7E5" />
          <circle cx="40" cy="24" r="11.5" fill="#FFF3B0" />
          <circle cx="40" cy="12" r="4" fill="#E63946" />
        </g>
      );
    case 'cookie':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="40" cy="40" r="24" fill="#D99B5E" />
          <circle cx="32" cy="30" r="3.4" fill="#5C3B23" stroke="none" />
          <circle cx="49" cy="31" r="3" fill="#5C3B23" stroke="none" />
          <circle cx="39" cy="43" r="3.6" fill="#5C3B23" stroke="none" />
          <circle cx="28" cy="49" r="3" fill="#5C3B23" stroke="none" />
          <circle cx="51" cy="48" r="3.5" fill="#5C3B23" stroke="none" />
        </g>
      );

    // ────────── SHAPES ──────────
    case 'circle':
      return (
        <g stroke={INK} strokeWidth="3">
          <circle cx="40" cy="40" r="24" fill="#339AF0" />
          <path d="M26 30C29 24 35 21 41 21" fill="none" stroke="#FFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
        </g>
      );
    case 'square':
      return (
        <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
          <rect x="17" y="17" width="46" height="46" rx="8" fill="#20C997" />
          <path d="M26 26H43" stroke="#FFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
        </g>
      );
    case 'triangle':
      return (
        <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
          <path d="M40 15L66 61H14Z" fill="#FF922B" />
          <path d="M38 28L28 48" stroke="#FFF" strokeWidth="4" strokeLinecap="round" opacity="0.65" />
        </g>
      );
    case 'star':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          <path d="M40 13L47.9 30.1L66.6 32.3L52.8 45.1L56.4 63.5L40 54.4L23.6 63.5L27.2 45.1L13.4 32.3L32.1 30.1Z" fill="#FFD43B" />
          <circle cx="35" cy="36" r="2.2" fill="#FFF" stroke="none" opacity="0.8" />
        </g>
      );
    case 'heart':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          <path d="M40 65C40 65 14 48 14 30C14 20 22 14 30 14C35 14 38 17 40 21C42 17 45 14 50 14C58 14 66 20 66 30C66 48 40 65 40 65Z" fill="#F06595" />
          <path d="M24 27C25 23 28 21 31 21" fill="none" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        </g>
      );
    case 'diamond':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          <path d="M40 13L64 40L40 67L16 40Z" fill="#9775FA" />
          <path d="M40 22L28 38" stroke="#FFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
        </g>
      );

    // ────────── TRANSPORT ──────────
    case 'airplane':
      return (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 42L28 40L43 18H50L43 39L60 39L66 32H70L66 42L70 52H66L60 45L43 45L50 64H43L28 44L12 44Z" fill="#4DABF7" />
          <circle cx="52" cy="42" r="2.2" fill="#FFF" stroke="none" />
          <circle cx="44" cy="42" r="2.2" fill="#FFF" stroke="none" />
        </g>
      );
    case 'boat':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 14V44" stroke="#6D4C41" strokeWidth="3.5" />
          <path d="M40 17L62 40H40Z" fill="#FFFFFF" />
          <path d="M36 22L21 40H36Z" fill="#FF6B6B" />
          <path d="M14 44H66L58 60H22Z" fill="#339AF0" />
          <path d="M12 63C19 60 26 66 33 63C40 60 47 66 54 63C61 60 66 64 68 63" fill="none" stroke="#74C0FC" strokeWidth="3" />
        </g>
      );
    case 'train':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="20" y="18" width="40" height="36" rx="8" fill="#51CF66" />
          <rect x="26" y="25" width="28" height="13" rx="3" fill="#C7ECFF" />
          <circle cx="31" cy="46" r="3.5" fill="#FFD43B" />
          <circle cx="49" cy="46" r="3.5" fill="#FFD43B" />
          <path d="M22 61L28 54M58 61L52 54M16 61H64" stroke="#495057" strokeWidth="3.2" />
          <rect x="35" y="11" width="10" height="7" rx="2" fill="#495057" />
        </g>
      );
    case 'rocket':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 12C51 22 53 38 50 53H30C27 38 29 22 40 12Z" fill="#FFFFFF" />
          <path d="M40 12C45 17 48 23 49 28H31C32 23 35 17 40 12Z" fill="#E63946" />
          <path d="M29 44L18 55H30Z" fill="#E63946" />
          <path d="M51 44L62 55H50Z" fill="#E63946" />
          <circle cx="40" cy="36" r="6" fill="#74C0FC" />
          <path d="M34 55C34 62 40 68 40 68C40 68 46 62 46 55Z" fill="#FF922B" />
        </g>
      );
    case 'helicopter':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M18 20H62M40 20V28" stroke="#495057" strokeWidth="3.5" />
          <path d="M13 38H28M12 31V44" stroke="#495057" strokeWidth="3.5" />
          <ellipse cx="44" cy="40" rx="20" ry="13" fill="#4C6EF5" />
          <path d="M44 29C55 29 61 34 61 40H44Z" fill="#C7ECFF" />
          <path d="M28 59H60M36 53V59M52 53V59" stroke="#495057" strokeWidth="3" />
        </g>
      );
    case 'balloon':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <path d="M34 50L36 57M46 50L44 57" strokeWidth="2" />
          <rect x="33" y="57" width="14" height="10" rx="2" fill="#C68B59" />
          <path d="M40 12C25 12 18 23 22 36C25 45 32 50 40 50C48 50 55 45 58 36C62 23 55 12 40 12Z" fill="#FF6B6B" />
          <path d="M40 12C32 18 30 35 35 50H45C50 35 48 18 40 12Z" fill="#FFD166" />
        </g>
      );

    // ────────── NATURE ──────────
    case 'sun':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinecap="round">
          <g stroke="#F59F00" strokeWidth="4">
            <path d="M40 11V17M40 63V69M11 40H17M63 40H69M19.5 19.5L23.8 23.8M56.2 56.2L60.5 60.5M60.5 19.5L56.2 23.8M23.8 56.2L19.5 60.5" />
          </g>
          <circle cx="40" cy="40" r="17" fill="#FFD43B" />
          <circle cx="34" cy="38" r="2" fill={INK} stroke="none" />
          <circle cx="46" cy="38" r="2" fill={INK} stroke="none" />
          <path d="M35 44C37 47 43 47 45 44" fill="none" strokeWidth="2.2" />
        </g>
      );
    case 'cloud':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          <path d="M23 56H58C65 56 69 50 67 43C65 37 59 34 53 35C51 24 39 19 29 24C22 27 19 34 20 40C13 41 10 47 13 52C15 55 19 56 23 56Z" fill="#E7F5FF" />
        </g>
      );
    case 'tree':
      return (
        <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
          <rect x="34" y="45" width="12" height="20" rx="2" fill="#A06B3E" />
          <circle cx="29" cy="36" r="13" fill="#40C057" />
          <circle cx="51" cy="36" r="13" fill="#40C057" />
          <circle cx="40" cy="24" r="14" fill="#51CF66" />
          <circle cx="33" cy="27" r="2.6" fill="#FF6B6B" stroke="none" />
          <circle cx="48" cy="34" r="2.6" fill="#FF6B6B" stroke="none" />
        </g>
      );
    case 'flower':
      return (
        <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M40 44V67" stroke="#37B24D" strokeWidth="4.5" />
          <path d="M40 58C49 52 55 54 53 60C47 62 43 60 40 58Z" fill="#51CF66" />
          <circle cx="40" cy="22" r="9" fill="#FF8787" />
          <circle cx="53" cy="31" r="9" fill="#FFA8A8" />
          <circle cx="48" cy="45" r="9" fill="#FF8787" />
          <circle cx="32" cy="45" r="9" fill="#FFA8A8" />
          <circle cx="27" cy="31" r="9" fill="#FF8787" />
          <circle cx="40" cy="34" r="9.5" fill="#FFD43B" />
        </g>
      );
    case 'rainbow':
      return (
        <g strokeLinecap="round" fill="none">
          <path d="M13 54C13 33 25 20 40 20C55 20 67 33 67 54" stroke="#FF6B6B" strokeWidth="7" />
          <path d="M20 54C20 37 29 27 40 27C51 27 60 37 60 54" stroke="#FFD43B" strokeWidth="7" />
          <path d="M27 54C27 41 33 34 40 34C47 34 53 41 53 54" stroke="#51CF66" strokeWidth="7" />
          <path d="M34 54C34 45 36.5 41 40 41C43.5 41 46 45 46 54" stroke="#4DABF7" strokeWidth="7" />
          <circle cx="15" cy="56" r="6" fill="#FFF" stroke={INK} strokeWidth="2.2" />
          <circle cx="65" cy="56" r="6" fill="#FFF" stroke={INK} strokeWidth="2.2" />
        </g>
      );
    case 'moon':
      return (
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          <path d="M47 16C34 18 25 29 25 42C25 56 36 66 50 66C56 66 61 64 65 60C62 61 59 61 56 61C42 61 32 50 32 36C32 27 38 20 47 16Z" fill="#FFD43B" />
          <circle cx="56" cy="28" r="3" fill="#FFF3BF" stroke="none" />
          <circle cx="50" cy="40" r="2" fill="#FFF3BF" stroke="none" />
        </g>
      );
    default:
      return (
        <g stroke={INK} strokeWidth="2.8">
          <circle cx="40" cy="40" r="22" fill="#FFD166" />
        </g>
      );
  }
}
