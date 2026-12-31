import { ReactNode } from 'react';

interface FluidSectionCardProps {
  variant: 0 | 1 | 2;
  children: ReactNode;
}

const BLOB_VARIANTS = [
  {
    backPath:
      'M84,68 C118,22 198,10 232,58 C264,102 222,138 258,184 C290,224 236,282 178,274 C118,266 78,236 62,188 C44,134 52,112 84,68 Z',
    frontPath:
      'M56,126 C88,78 160,92 194,68 C236,38 294,74 294,142 C294,218 228,284 148,282 C76,280 24,228 28,176 C30,152 38,154 56,126 Z',
    swooshPath:
      'M26,118 C16,96 34,68 58,64 C66,62 68,72 58,82 C44,96 38,112 34,122 C31,128 28,124 26,118 Z',
    dropPath:
      'M54,238 C46,258 64,284 90,282 C106,280 102,262 86,254 C72,248 64,226 54,238 Z',
    accentLine1: { x1: 96, y1: 38, x2: 126, y2: 12 },
    accentLine2: { x1: 274, y1: 112, x2: 306, y2: 86 },
    pinLine: { x1: 242, y1: 238, x2: 288, y2: 194 },
    orbPair: [
      { cx: 294, cy: 138, r: 9 },
      { cx: 308, cy: 122, r: 13 },
    ],
    orbBottom: [
      { cx: 244, cy: 266, r: 8 },
      { cx: 256, cy: 258, r: 4.5 },
    ],
    stripeTransform: 'rotate(36 168 92)',
    stripeArea: { x: 138, y: 24, width: 88, height: 110 },
  },
  {
    backPath:
      'M66,78 C108,26 196,18 242,64 C282,104 252,158 274,202 C292,240 228,284 166,276 C106,268 58,232 48,176 C40,132 34,118 66,78 Z',
    frontPath:
      'M44,142 C68,78 148,74 188,66 C244,54 294,96 292,158 C290,224 224,286 146,280 C74,274 26,226 32,172 C34,158 38,158 44,142 Z',
    swooshPath:
      'M264,74 C282,58 308,74 302,100 C299,112 288,108 282,96 C276,84 256,82 264,74 Z',
    dropPath:
      'M32,208 C22,232 38,266 64,268 C78,268 76,250 62,240 C48,230 42,196 32,208 Z',
    accentLine1: { x1: 66, y1: 54, x2: 36, y2: 26 },
    accentLine2: { x1: 244, y1: 256, x2: 280, y2: 230 },
    pinLine: { x1: 62, y1: 222, x2: 20, y2: 184 },
    orbPair: [
      { cx: 294, cy: 184, r: 8 },
      { cx: 306, cy: 200, r: 12 },
    ],
    orbBottom: [
      { cx: 88, cy: 28, r: 7 },
      { cx: 102, cy: 20, r: 4.5 },
    ],
    stripeTransform: 'rotate(-34 148 88)',
    stripeArea: { x: 96, y: 18, width: 92, height: 112 },
  },
  {
    backPath:
      'M92,62 C136,14 218,16 250,70 C278,118 242,158 264,198 C286,238 228,284 164,274 C108,266 68,242 56,192 C44,142 54,104 92,62 Z',
    frontPath:
      'M52,132 C84,82 146,84 192,64 C242,42 292,86 290,152 C288,220 228,282 154,282 C80,282 28,232 30,174 C32,152 38,154 52,132 Z',
    swooshPath:
      'M28,128 C14,106 28,74 52,68 C62,66 64,76 54,88 C42,102 40,120 36,128 C33,134 30,132 28,128 Z',
    dropPath:
      'M228,242 C248,224 278,238 272,262 C268,274 252,272 242,260 C234,250 222,248 228,242 Z',
    accentLine1: { x1: 212, y1: 30, x2: 244, y2: 10 },
    accentLine2: { x1: 32, y1: 204, x2: 64, y2: 176 },
    pinLine: { x1: 232, y1: 226, x2: 278, y2: 184 },
    orbPair: [
      { cx: 292, cy: 118, r: 9 },
      { cx: 306, cy: 102, r: 12 },
    ],
    orbBottom: [
      { cx: 88, cy: 272, r: 7.5 },
      { cx: 74, cy: 264, r: 4.5 },
    ],
    stripeTransform: 'rotate(32 186 96)',
    stripeArea: { x: 146, y: 20, width: 92, height: 116 },
  },
] as const;

export function FluidSectionCard({ variant, children }: FluidSectionCardProps) {
  const v = BLOB_VARIANTS[variant];
  const uid = `fluid-card-${variant}`;

  return (
    <article className="group hover-pop-front relative flex items-center justify-center min-h-[340px] sm:min-h-[360px]">
      {/* Layered Organic Fluid SVG Artwork */}
      <svg
        aria-hidden="true"
        viewBox="0 0 330 300"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`${uid}-back`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A50065" />
            <stop offset="100%" stopColor="#65004F" />
          </linearGradient>
          <linearGradient id={`${uid}-front`} x1="12%" y1="6%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="58%" stopColor="#FFF5F8" />
            <stop offset="100%" stopColor="#FFECF1" />
          </linearGradient>
          <linearGradient id={`${uid}-accent`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D61F86" />
            <stop offset="100%" stopColor="#A50065" />
          </linearGradient>
          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow
              dx="0"
              dy="12"
              stdDeviation="12"
              floodColor="#65004F"
              floodOpacity="0.14"
            />
          </filter>
          <pattern
            id={`${uid}-stripes`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-42)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="#FFFFFF" strokeWidth="2.2" strokeOpacity="0.72" />
          </pattern>
          <pattern id={`${uid}-dots`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.8" fill="#A50065" fillOpacity="0.14" />
          </pattern>
          <clipPath id={`${uid}-back-clip`}>
            <path d={v.backPath} />
          </clipPath>
        </defs>

        {/* Halftone dot cluster in corner */}
        <rect x="218" y="200" width="98" height="92" fill={`url(#${uid}-dots)`} rx="16" />

        {/* Back vibrant organic blob */}
        <path d={v.backPath} fill={`url(#${uid}-back)`} opacity="0.96" />

        {/* Diagonal white hatch lines clipped to back blob */}
        <g clipPath={`url(#${uid}-back-clip)`}>
          <rect
            x={v.stripeArea.x}
            y={v.stripeArea.y}
            width={v.stripeArea.width}
            height={v.stripeArea.height}
            fill={`url(#${uid}-stripes)`}
            transform={v.stripeTransform}
          />
        </g>

        {/* Floating accent swooshes & droplets */}
        <path d={v.swooshPath} fill={`url(#${uid}-accent)`} opacity="0.95" />
        <path d={v.dropPath} fill={`url(#${uid}-accent)`} opacity="0.9" />

        {/* Fine diagonal strokes */}
        <line
          x1={v.accentLine1.x1}
          y1={v.accentLine1.y1}
          x2={v.accentLine1.x2}
          y2={v.accentLine1.y2}
          stroke="#A50065"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1={v.accentLine2.x1}
          y1={v.accentLine2.y1}
          x2={v.accentLine2.x2}
          y2={v.accentLine2.y2}
          stroke="#65004F"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Foreground fluid white-to-blush blob card */}
        <path
          d={v.frontPath}
          fill={`url(#${uid}-front)`}
          filter={`url(#${uid}-shadow)`}
          stroke="#FFD9E5"
          strokeWidth="1"
        />

        {/* Crisp white diagonal pin line with dot node */}
        <line
          x1={v.pinLine.x1}
          y1={v.pinLine.y1}
          x2={v.pinLine.x2}
          y2={v.pinLine.y2}
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx={v.pinLine.x1} cy={v.pinLine.y1} r="5.5" fill="#FFFFFF" />
        <circle cx={v.pinLine.x2} cy={v.pinLine.y2} r="3" fill="#FFB0CF" />

        {/* Floating paired orbs */}
        {v.orbPair.map((orb, i) => (
          <circle
            key={`pair-${i}`}
            cx={orb.cx}
            cy={orb.cy}
            r={orb.r}
            fill={`url(#${uid}-accent)`}
          />
        ))}
        {v.orbBottom.map((orb, i) => (
          <circle
            key={`btm-${i}`}
            cx={orb.cx}
            cy={orb.cy}
            r={orb.r}
            fill="#A50065"
            opacity="0.88"
          />
        ))}
      </svg>

      {/* Foreground Content safely inset inside the fluid blob */}
      <div className="relative z-10 w-full max-w-[240px] px-5 pt-14 pb-10 flex flex-col items-center text-center gap-3">
        {children}
      </div>
    </article>
  );
}
