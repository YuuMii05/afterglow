/* Custom line illustrations. Loss-journey art is botanical / celestial only — never babies. */

interface ArtProps {
  className?: string;
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** Birth journey: a soft rising sun over gentle hills. */
export function SunriseArt({ className = '' }: ArtProps) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden>
      <defs>
        <radialGradient id="sunrise-sun" cx="50%" cy="60%" r="60%">
          <stop offset="0" stopColor="#F8F4F0" />
          <stop offset="1" stopColor="#F3CBDD" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="66" r="30" fill="url(#sunrise-sun)" />
      <g {...stroke} stroke="#A98CC3" opacity=".7">
        <path d="M80 22v-10M52 34l-7-7M108 34l7-7M40 60H30M120 60h10" />
      </g>
      <path d="M8 96c22-18 44-18 66-6s48 14 78-4v24H8z" fill="#F8E3EC" />
      <path d="M8 104c30-12 60-12 90-2s40 6 54 0" {...stroke} stroke="#A98CC3" opacity=".5" />
    </svg>
  );
}

/** Loss journey: leaves on a stem with small stars and light. */
export function BotanicalArt({ className = '' }: ArtProps) {
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden>
      <circle cx="112" cy="34" r="20" fill="#F8F4F0" />
      <g {...stroke} stroke="#624A72">
        <path d="M62 104C64 78 72 54 92 30" />
        <path d="M70 72c-14-2-24-12-26-26 14 0 25 10 26 26z" fill="#EFE6F5" />
        <path d="M78 52c4-14 16-22 30-22-2 14-14 24-30 22z" fill="#EFE6F5" />
        <path d="M66 88c10-8 22-10 32-4-10 8-22 10-32 4z" fill="#EFE6F5" />
      </g>
      <g fill="#A98CC3">
        <path d="M30 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M136 72l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" />
        <circle cx="44" cy="46" r="1.6" />
        <circle cx="128" cy="96" r="1.6" />
      </g>
    </svg>
  );
}

/** Small icon-style illustration for a supportive card. */
export function CardArt({ name, className = '' }: ArtProps & { name: string }) {
  const paths: Record<string, JSX.Element> = {
    sun: (
      <>
        <circle cx="24" cy="24" r="8" />
        <path d="M24 8v4M24 36v4M8 24h4M36 24h4M12.7 12.7l2.8 2.8M32.5 32.5l2.8 2.8M12.7 35.3l2.8-2.8M32.5 15.5l2.8-2.8" />
      </>
    ),
    moon: <path d="M31 9a15 15 0 1 0 8 25A13 13 0 0 1 31 9z" />,
    light: (
      <>
        <circle cx="24" cy="24" r="6" />
        <circle cx="24" cy="24" r="12" opacity=".45" />
        <circle cx="24" cy="24" r="18" opacity=".2" />
      </>
    ),
    heart: <path d="M24 38S9 29 9 19a7.5 7.5 0 0 1 15-2 7.5 7.5 0 0 1 15 2c0 10-15 19-15 19z" />,
    hands: (
      <>
        <path d="M8 30c6-2 10-2 14 0l6 3c2 1 2 4-1 4h-7" />
        <path d="M8 36c5 3 12 5 18 4l12-4c2-1 2-4 0-4l-6 1" />
        <circle cx="30" cy="16" r="5" />
      </>
    ),
    leaf: (
      <>
        <path d="M12 36C12 20 22 10 38 10c0 16-10 26-26 26z" />
        <path d="M12 36L28 20" />
      </>
    ),
    star: <path d="M24 8l3.6 10.2L38 22l-10.4 3.8L24 36l-3.6-10.2L10 22l10.4-3.8z" />,
    flower: (
      <>
        <circle cx="24" cy="20" r="3.5" />
        <path d="M24 16.5c-2-5 2-8 0-8s2 3 0 8zM27.5 20c5-2 8 2 8 0s-3 2-8 0zM24 23.5c2 5-2 8 0 8s-2-3 0-8zM20.5 20c-5 2-8-2-8 0s3-2 8 0z" />
        <path d="M24 31v9M24 36c3-3 6-3 8-2" />
      </>
    ),
    orb: (
      <>
        <circle cx="24" cy="24" r="10" />
        <ellipse cx="24" cy="24" rx="18" ry="6" transform="rotate(-18 24 24)" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden {...stroke}>
      {paths[name] ?? paths.light}
    </svg>
  );
}
