type AwningProps = {
  variant?: 'sun' | 'coral' | 'teal';
  height?: 'thin' | 'regular';
  className?: string;
};

/** Scalloped striped canvas awning valance with stitched seam detail. */
export function AwningDivider({ variant = 'sun', height = 'regular', className = '' }: AwningProps) {
  const stripe =
    variant === 'sun' ? 'var(--sun)' : variant === 'coral' ? 'var(--coral)' : 'var(--accent)';
  const h = height === 'thin' ? 22 : 34;
  const scallops = 24;
  const step = 60;
  const width = scallops * step;

  return (
    <div className={`w-full overflow-hidden leading-none print-hide ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${h + 8}`}
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: `${h}px` }}
      >
        {/* Subtle cast shadow beneath the fabric scallops */}
        <g transform="translate(0 3)" opacity="0.14">
          {Array.from({ length: scallops }).map((_, i) => {
            const x = i * step;
            return (
              <path
                key={i}
                d={`M ${x} 0 H ${x + step} V ${h - 10} A ${step / 2} 14 0 0 1 ${x} ${h - 10} Z`}
                fill="var(--text)"
              />
            );
          })}
        </g>
        {Array.from({ length: scallops }).map((_, i) => {
          const x = i * step;
          const fill = i % 2 === 0 ? stripe : 'var(--surface)';
          return (
            <path
              key={i}
              d={`M ${x} 0 H ${x + step} V ${h - 10} A ${step / 2} 14 0 0 1 ${x} ${h - 10} Z`}
              fill={fill}
              stroke="var(--text)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Custom bath-foam / scalloped water-wave section border.
 * Transitions smoothly from `topFill` (section above) to `bottomFill` (section below)
 * with an ink-outlined foamy crest.
 */
export function WaveSplashBorder({
  topFill = 'var(--bg)',
  bottomFill = 'var(--tile)',
  flip = false,
  className = '',
}: {
  topFill?: string;
  bottomFill?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden leading-none print-hide ${className}`}
      style={{ backgroundColor: topFill }}
    >
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-11 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M 0 28 C 72 6, 144 6, 216 28 C 288 48, 360 48, 432 28 C 504 6, 576 6, 648 28 C 720 48, 792 48, 864 28 C 936 6, 1008 6, 1080 28 C 1152 48, 1224 48, 1296 28 C 1368 8, 1404 12, 1440 24 V 54 H 0 Z"
          fill={bottomFill}
        />
        <path
          d="M 0 28 C 72 6, 144 6, 216 28 C 288 48, 360 48, 432 28 C 504 6, 576 6, 648 28 C 720 48, 792 48, 864 28 C 936 6, 1008 6, 1080 28 C 1152 48, 1224 48, 1296 28 C 1368 8, 1404 12, 1440 24"
          fill="none"
          stroke="var(--text)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Hand-painted ceramic mosaic trim border (vintage bathhouse bullnose tile band).
 * Used between major bands and above the deep-teal tiled footer.
 */
export function TileTrimBorder({ className = '' }: { className?: string }) {
  const tiles = 36;
  const size = 40;
  const width = tiles * size;
  const palette = ['var(--sun)', 'var(--surface)', 'var(--coral)', 'var(--tile)', 'var(--surface)', 'var(--accent)'];

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden border-y-[2.5px] border-ink leading-none print-hide ${className}`}
    >
      <svg viewBox={`0 0 ${width} 26`} preserveAspectRatio="none" className="block h-5 w-full sm:h-6">
        {Array.from({ length: tiles }).map((_, i) => {
          const x = i * size;
          const fill = palette[i % palette.length];
          return (
            <g key={i}>
              <rect x={x} y={0} width={size} height={26} fill={fill} stroke="var(--text)" strokeWidth="2" />
              {/* Decorative ceramic diamond inlay on every alternate tile */}
              {i % 2 === 0 ? (
                <path
                  d={`M ${x + size / 2} 5 L ${x + size / 2 + 6} 13 L ${x + size / 2} 21 L ${x + size / 2 - 6} 13 Z`}
                  fill="var(--surface)"
                  stroke="var(--text)"
                  strokeWidth="1.6"
                />
              ) : (
                <circle
                  cx={x + size / 2}
                  cy={13}
                  r={3.5}
                  fill="var(--sun)"
                  stroke="var(--text)"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Non-intrusive ambient floating soap-bubble cluster for section corners.
 * Respects prefers-reduced-motion via .anim-bubble / .anim-bubble-slow.
 */
export function AmbientBubbles({
  position = 'top-right',
  className = '',
}: {
  position?: 'top-right' | 'bottom-left' | 'top-left';
  className?: string;
}) {
  const posClass =
    position === 'top-right'
      ? 'top-4 right-4 sm:top-8 sm:right-8'
      : position === 'top-left'
        ? 'top-4 left-4 sm:top-8 sm:left-8'
        : 'bottom-4 left-4 sm:bottom-8 sm:left-8';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 select-none opacity-65 print-hide ${posClass} ${className}`}
    >
      <svg viewBox="0 0 180 160" fill="none" className="h-28 w-32 sm:h-36 sm:w-40">
        <g className="anim-bubble">
          <circle cx="118" cy="52" r="28" fill="var(--foam)" fillOpacity="0.42" stroke="var(--text)" strokeWidth="2.2" />
          <path d="M 103 42 A 16 16 0 0 1 118 30" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <circle cx="52" cy="38" r="13" fill="var(--sun)" fillOpacity="0.55" stroke="var(--text)" strokeWidth="2" />
          <circle cx="48" cy="34" r="3" fill="#FFFFFF" />
        </g>
        <g className="anim-bubble-slow">
          <circle cx="72" cy="108" r="20" fill="var(--tile)" fillOpacity="0.6" stroke="var(--text)" strokeWidth="2.2" />
          <path d="M 62 101 A 11 11 0 0 1 72 93" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="144" cy="118" r="10" fill="var(--coral)" fillOpacity="0.45" stroke="var(--text)" strokeWidth="2" />
          <circle cx="26" cy="84" r="7" fill="var(--foam)" fillOpacity="0.7" stroke="var(--text)" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

/** Wandering row of soap bubbles used as a lighter section break or step trail. */
export function BubbleTrail({ className = '' }: { className?: string }) {
  const bubbles = [
    { cx: 44, cy: 26, r: 10, fill: 'var(--foam)' },
    { cx: 112, cy: 17, r: 6, fill: 'var(--tile)' },
    { cx: 190, cy: 29, r: 13, fill: 'var(--foam)' },
    { cx: 268, cy: 20, r: 8, fill: 'var(--sun)' },
    { cx: 356, cy: 28, r: 11, fill: 'var(--foam)' },
    { cx: 432, cy: 16, r: 7, fill: 'var(--tile)' },
    { cx: 520, cy: 29, r: 14, fill: 'var(--foam)' },
    { cx: 604, cy: 18, r: 8, fill: 'var(--foam)' },
    { cx: 690, cy: 27, r: 10, fill: 'var(--sun)' },
    { cx: 774, cy: 19, r: 7, fill: 'var(--tile)' },
    { cx: 860, cy: 28, r: 13, fill: 'var(--foam)' },
    { cx: 944, cy: 17, r: 9, fill: 'var(--foam)' },
    { cx: 1028, cy: 26, r: 11, fill: 'var(--tile)' },
    { cx: 1110, cy: 18, r: 7, fill: 'var(--sun)' },
    { cx: 1172, cy: 27, r: 10, fill: 'var(--foam)' },
  ];

  return (
    <div className={`w-full overflow-hidden py-2 print-hide ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 46" className="mx-auto block h-10 w-full max-w-6xl">
        <path
          d="M 10 25 Q 160 10, 310 26 T 610 24 T 910 26 T 1190 22"
          fill="none"
          stroke="var(--grout)"
          strokeWidth="2"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        {bubbles.map((b, idx) => (
          <g key={idx}>
            <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} stroke="var(--text)" strokeWidth="2.2" />
            <circle cx={b.cx - b.r * 0.34} cy={b.cy - b.r * 0.34} r={Math.max(1.5, b.r * 0.22)} fill="#FFFFFF" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Hand-drawn marigold squiggle that attaches beneath Hero.Heading regardless of headline length. */
export function HeadlineSquiggle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 22"
      fill="none"
      aria-hidden="true"
      className={`block h-5 w-52 sm:w-64 print-hide ${className}`}
    >
      <path
        d="M 4 14 C 34 4, 62 20, 96 11 C 130 2, 160 19, 194 11 C 226 3, 252 16, 276 9"
        stroke="var(--sun)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 4 14 C 34 4, 62 20, 96 11 C 130 2, 160 19, 194 11 C 226 3, 252 16, 276 9"
        stroke="var(--text)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 0"
        opacity="0.35"
      />
    </svg>
  );
}
