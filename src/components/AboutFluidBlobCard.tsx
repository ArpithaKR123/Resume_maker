import { ReactNode } from 'react';

interface AboutFluidBlobCardProps {
  variant: 0 | 1;
  children: ReactNode;
}

const FRAME_VARIANTS = [
  {
    mainPath:
      'M44,128 C38,76 82,58 134,54 C180,50 214,26 266,34 C318,42 356,74 374,116 C394,162 368,214 316,226 C268,238 232,258 176,246 C122,234 52,196 44,128 Z',
    backBlobTopLeft:
      'M52,92 C60,44 118,22 162,48 C204,72 192,126 146,144 C98,162 44,142 52,92 Z',
    backBlobBottomLeft:
      'M66,184 C98,154 166,158 194,202 C222,246 176,276 122,268 C72,260 36,212 66,184 Z',
    backBlobBottomRight:
      'M264,196 C294,168 352,172 364,208 C376,244 332,266 292,254 C256,242 238,220 264,196 Z',
    topArc: 'M122,48 C178,12 262,14 322,62',
    bottomLeftArc: 'M36,118 C22,188 76,244 146,244',
    whiteWave: 'M262,242 C292,236 306,204 338,196 C356,192 370,180 380,170',
    halftoneTop: { cx: 288, cy: 74, r: 66 },
    halftoneBottom: { cx: 248, cy: 222, r: 44 },
    ringLeft: { cx: 88, cy: 72, r: 10 },
    ringRight: { cx: 374, cy: 162, r: 12 },
    dotRingTopLeft: { cx: 118, cy: 58, r: 10 },
    dotRingBottom: { cx: 176, cy: 246, r: 12 },
    whiteDots: [
      { cx: 64, cy: 78, r: 4.5 },
      { cx: 386, cy: 126, r: 4.5 },
    ],
    pinkDot: { cx: 146, cy: 246, r: 4.5 },
  },
  {
    mainPath:
      'M38,136 C34,82 78,44 134,36 C188,28 228,54 278,56 C332,58 378,86 376,138 C374,192 324,234 268,244 C212,254 168,236 122,230 C68,224 42,188 38,136 Z',
    backBlobTopLeft:
      'M208,46 C248,18 320,24 344,72 C366,114 332,148 282,144 C228,140 168,74 208,46 Z',
    backBlobBottomLeft:
      'M48,176 C72,148 134,154 156,198 C176,238 132,268 84,262 C38,256 26,202 48,176 Z',
    backBlobBottomRight:
      'M244,196 C276,162 344,174 358,218 C372,262 316,278 272,264 C232,250 218,224 244,196 Z',
    topArc: 'M88,54 C146,12 232,16 294,50',
    bottomLeftArc: 'M378,128 C388,196 336,248 266,248',
    whiteWave: 'M46,192 C70,214 94,218 124,236 C144,248 160,252 176,252',
    halftoneTop: { cx: 122, cy: 74, r: 62 },
    halftoneBottom: { cx: 184, cy: 226, r: 42 },
    ringLeft: { cx: 44, cy: 148, r: 12 },
    ringRight: { cx: 332, cy: 70, r: 10 },
    dotRingTopLeft: { cx: 300, cy: 58, r: 10 },
    dotRingBottom: { cx: 244, cy: 246, r: 12 },
    whiteDots: [
      { cx: 356, cy: 82, r: 4.5 },
      { cx: 34, cy: 112, r: 4.5 },
    ],
    pinkDot: { cx: 274, cy: 248, r: 4.5 },
  },
] as const;

export function AboutFluidBlobCard({ variant, children }: AboutFluidBlobCardProps) {
  const v = FRAME_VARIANTS[variant];
  const uid = `about-fluid-${variant}`;

  return (
    <article className="group hover-pop-front relative flex items-center justify-center min-h-[290px] sm:min-h-[305px] px-8 py-12">
      {/* Abstract Fluid Blob Frame Artwork */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 280"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`${uid}-grad`} x1="0%" y1="55%" x2="100%" y2="38%">
            <stop offset="0%" stopColor={variant === 0 ? '#6A3AC8' : '#7A2CB5'} />
            <stop offset="48%" stopColor="#B51B83" />
            <stop offset="100%" stopColor="#EC1D7B" />
          </linearGradient>
          <linearGradient id={`${uid}-arc`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A50065" />
            <stop offset="100%" stopColor="#EC1D7B" />
          </linearGradient>
          <filter id={`${uid}-shadow`} x="-10%" y="-12%" width="120%" height="128%">
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="12"
              floodColor="#4A1259"
              floodOpacity="0.22"
            />
          </filter>
          <pattern
            id={`${uid}-dots`}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(24)"
          >
            <circle cx="3" cy="3" r="2" fill="#65004F" fillOpacity="0.22" />
          </pattern>
        </defs>

        {/* Halftone dot circles */}
        <circle
          cx={v.halftoneTop.cx}
          cy={v.halftoneTop.cy}
          r={v.halftoneTop.r}
          fill={`url(#${uid}-dots)`}
        />
        <circle
          cx={v.halftoneBottom.cx}
          cy={v.halftoneBottom.cy}
          r={v.halftoneBottom.r}
          fill={`url(#${uid}-dots)`}
        />

        {/* Deep plum layered back blobs */}
        <path d={v.backBlobTopLeft} fill="#65004F" fillOpacity="0.34" />
        <path d={v.backBlobBottomLeft} fill="#4D1969" fillOpacity="0.38" />
        <path d={v.backBlobBottomRight} fill="#65004F" fillOpacity="0.28" />

        {/* Outer curved stroke arcs */}
        <path
          d={v.topArc}
          fill="none"
          stroke={`url(#${uid}-arc)`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d={v.bottomLeftArc}
          fill="none"
          stroke="#7A42D4"
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.82"
        />

        {/* Main vibrant violet-to-magenta organic blob */}
        <path d={v.mainPath} fill={`url(#${uid}-grad)`} filter={`url(#${uid}-shadow)`} />

        {/* Crisp white wavy accent */}
        <path
          d={v.whiteWave}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Floating pink rings */}
        <circle
          cx={v.ringLeft.cx}
          cy={v.ringLeft.cy}
          r={v.ringLeft.r}
          fill="none"
          stroke="#EC1D7B"
          strokeWidth="3.2"
        />
        <circle
          cx={v.ringRight.cx}
          cy={v.ringRight.cy}
          r={v.ringRight.r}
          fill="none"
          stroke="#EC1D7B"
          strokeWidth="3.2"
        />

        {/* Dotted circular rings */}
        <circle
          cx={v.dotRingTopLeft.cx}
          cy={v.dotRingTopLeft.cy}
          r={v.dotRingTopLeft.r}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeDasharray="1 5.6"
          strokeLinecap="round"
        />
        <circle
          cx={v.dotRingBottom.cx}
          cy={v.dotRingBottom.cy}
          r={v.dotRingBottom.r}
          fill="none"
          stroke="#EC1D7B"
          strokeWidth="2.8"
          strokeDasharray="1 5.6"
          strokeLinecap="round"
        />

        {/* Floating white & pink solid dots */}
        {v.whiteDots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#FFFFFF" />
        ))}
        <circle cx={v.pinkDot.cx} cy={v.pinkDot.cy} r={v.pinkDot.r} fill="#EC1D7B" />
      </svg>

      {/* Foreground Content safely inset inside the fluid blob */}
      <div className="relative z-10 w-full max-w-[290px] flex flex-col items-center text-center gap-3 text-white">
        {children}
      </div>
    </article>
  );
}
