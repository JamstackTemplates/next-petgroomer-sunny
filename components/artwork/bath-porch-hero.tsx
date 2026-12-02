/**
 * Bath-porch hero scene:
 * - Sun disc rising behind a scalloped cream-and-marigold striped awning
 * - Square glazed wall tiles with halftone shadow & hand-painted "BATH" sign
 * - Brass wall hook with hanging wooden scrub brush
 * - Stack of striped towels with a small curious dog peeking out
 * - White enamel claw-foot tub overflowing with soap bubbles
 * - Shaggy medium dog in the tub wearing a striped towel wrap on its head
 *
 * Generic wording only ("BATH"). All fills/strokes use CSS tokens so dark mode re-themes as an evening bath house.
 */
export function BathPorchHero({
  className = 'w-full h-auto',
  crop = 'full',
}: {
  className?: string;
  /** 'full' for desktop split, 'tub' for 390px mobile crop focused on tub and dog. */
  crop?: 'full' | 'tub';
}) {
  const viewBox = crop === 'tub' ? '125 90 540 375' : '0 0 760 520';
  const tileId = `hero-tiles-${crop}`;
  const halftoneId = `hero-halftone-${crop}`;

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      role="img"
      aria-label="A shaggy dog having a bubble bath in a claw-foot tub on a sunny tiled porch while a small dog peeks from a stack of striped towels"
      className={className}
    >
      <defs>
        <pattern id={tileId} width="44" height="44" patternUnits="userSpaceOnUse">
          <rect width="44" height="44" fill="var(--tile)" />
          <path d="M 44 0 L 0 0 0 44" fill="none" stroke="var(--grout)" strokeWidth="2" />
        </pattern>
        <pattern id={halftoneId} width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.4" fill="var(--text)" opacity="0.18" />
        </pattern>
      </defs>

      {/* Sunlit tiled porch wall */}
      <rect x="0" y="0" width="760" height="440" rx="28" fill={`url(#${tileId})`} stroke="var(--text)" strokeWidth="2.8" />

      {/* Warm morning sun disc / evening lamp glow rising behind awning */}
      <circle cx="628" cy="112" r="96" fill="var(--sun)" opacity="0.28" />
      <circle cx="628" cy="112" r="68" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.6" />
      {/* Sun rays */}
      {[200, 225, 250, 175, 150].map((deg) => (
        <line
          key={deg}
          x1="628"
          y1="112"
          x2={628 + Math.cos((deg * Math.PI) / 180) * 102}
          y2={112 + Math.sin((deg * Math.PI) / 180) * 102}
          stroke="var(--sun)"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
      ))}

      {/* Scalloped striped awning along top edge */}
      <g>
        {Array.from({ length: 12 }).map((_, i) => {
          const x = i * 64 - 4;
          const fill = i % 2 === 0 ? 'var(--sun)' : 'var(--surface)';
          return (
            <path
              key={i}
              d={`M ${x} 0 H ${x + 64} V 54 A 32 18 0 0 1 ${x} 54 Z`}
              fill={fill}
              stroke="var(--text)"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          );
        })}
      </g>

      {/* Hand-painted "BATH" ceramic sign on tile wall */}
      <g transform="translate(86 106)">
        {/* Halftone shadow */}
        <rect x="6" y="7" width="136" height="54" rx="12" fill={`url(#${halftoneId})`} />
        <rect x="0" y="0" width="136" height="54" rx="12" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.6" />
        <rect x="6" y="6" width="124" height="42" rx="7" fill="none" stroke="var(--coral)" strokeWidth="2" />
        <circle cx="15" cy="15" r="2.5" fill="var(--brass)" stroke="var(--text)" strokeWidth="1.5" />
        <circle cx="121" cy="15" r="2.5" fill="var(--brass)" stroke="var(--text)" strokeWidth="1.5" />
        <circle cx="15" cy="39" r="2.5" fill="var(--brass)" stroke="var(--text)" strokeWidth="1.5" />
        <circle cx="121" cy="39" r="2.5" fill="var(--brass)" stroke="var(--text)" strokeWidth="1.5" />
        <text
          x="68"
          y="35"
          textAnchor="middle"
          fill="var(--text)"
          fontSize="24"
          fontWeight="800"
          letterSpacing="3"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          BATH
        </text>
      </g>

      {/* Brass wall hook + hanging wooden scrub brush */}
      <g transform="translate(652 214)">
        <circle cx="16" cy="16" r="10" fill="var(--brass)" stroke="var(--text)" strokeWidth="2.5" />
        <path d="M16 24 V38 A8 8 0 0 0 26 38" stroke="var(--brass)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M16 24 V38 A8 8 0 0 0 26 38" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Cord */}
        <path d="M22 39 V54" stroke="var(--text)" strokeWidth="2" />
        {/* Brush handle & head */}
        <rect x="13" y="52" width="18" height="46" rx="9" fill="var(--wood)" stroke="var(--text)" strokeWidth="2.5" />
        <ellipse cx="22" cy="108" rx="22" ry="15" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.5" />
        <path d="M10 108 H34 M12 114 H32 M14 102 H30" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Porch floor */}
      <rect x="0" y="424" width="760" height="96" rx="24" fill="var(--bg)" stroke="var(--text)" strokeWidth="2.6" />
      <line x1="20" y1="448" x2="740" y2="448" stroke="var(--line)" strokeWidth="2" />

      {/* Halftone shadows under towels & tub */}
      <ellipse cx="122" cy="456" rx="88" ry="16" fill={`url(#${halftoneId})`} />
      <ellipse cx="430" cy="466" rx="212" ry="22" fill={`url(#${halftoneId})`} />

      {/* Small dog peeking out from behind/top of stacked striped towels */}
      <g transform="translate(32 276)">
        {/* Small peeking dog head & paws */}
        <path d="M58 28 L46 6 L72 18 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M102 28 L114 6 L88 18 Z" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="80" cy="44" rx="28" ry="24" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.6" />
        {/* Cute scruffy beard tufts */}
        <circle cx="70" cy="39" r="3.4" fill="var(--text)" />
        <circle cx="91" cy="39" r="3.4" fill="var(--text)" />
        <circle cx="71" cy="38" r="1.2" fill="#FFFFFF" />
        <circle cx="92" cy="38" r="1.2" fill="#FFFFFF" />
        <ellipse cx="80" cy="48" rx="5" ry="3.8" fill="var(--text)" />
        <path d="M74 54 Q80 59 86 54" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
        {/* Tiny paws resting on top towel */}
        <ellipse cx="56" cy="68" rx="9" ry="7" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.4" />
        <ellipse cx="104" cy="68" rx="9" ry="7" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.4" />

        {/* Stack of 3 folded striped towels */}
        {/* Top towel (marigold stripe) */}
        <rect x="18" y="68" width="128" height="36" rx="14" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.6" />
        <rect x="18" y="80" width="128" height="12" fill="var(--sun)" stroke="var(--text)" strokeWidth="2" />
        {/* Middle towel (coral stripe) */}
        <rect x="10" y="104" width="144" height="38" rx="14" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.6" />
        <rect x="10" y="117" width="144" height="12" fill="var(--coral)" stroke="var(--text)" strokeWidth="2" />
        {/* Bottom towel (teal stripe) */}
        <rect x="4" y="142" width="156" height="40" rx="14" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.6" />
        <rect x="4" y="156" width="156" height="12" fill="var(--accent)" stroke="var(--text)" strokeWidth="2" />
      </g>

      {/* Brass standing faucet on right side of tub */}
      <g transform="translate(590 226)">
        <path d="M36 90 V28 A22 22 0 0 0 -8 28 V42" stroke="var(--brass)" strokeWidth="10" strokeLinecap="round" />
        <path d="M36 90 V28 A22 22 0 0 0 -8 28 V42" stroke="var(--text)" strokeWidth="2.6" strokeLinecap="round" />
        {/* Cross handles */}
        <line x1="20" y1="62" x2="52" y2="62" stroke="var(--brass)" strokeWidth="6" strokeLinecap="round" />
        <line x1="20" y1="62" x2="52" y2="62" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Shaggy medium dog sitting in the claw-foot tub */}
      <g transform="translate(274 128)">
        {/* Shaggy ears */}
        <path
          d="M96 92 C66 96 54 134 66 158 C74 170 92 162 98 136 Z"
          fill="var(--wood)"
          stroke="var(--text)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M204 92 C234 96 246 134 234 158 C226 170 208 162 202 136 Z"
          fill="var(--wood)"
          stroke="var(--text)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Shaggy shoulders & chest */}
        <path
          d="M78 188 C78 142 222 142 222 188 Z"
          fill="var(--sun-soft)"
          stroke="var(--text)"
          strokeWidth="2.8"
        />

        {/* Dog head */}
        <ellipse cx="150" cy="116" rx="58" ry="50" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.8" />
        {/* Shaggy cheek tufts */}
        <path d="M92 118 Q82 126 92 134 M208 118 Q218 126 208 134" stroke="var(--text)" strokeWidth="2.6" strokeLinecap="round" />

        {/* Striped towel wrap perched on dog's head */}
        <path
          d="M96 86 C96 42 132 22 156 26 C182 30 206 54 204 86 Z"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d="M108 66 Q150 50 194 66" stroke="var(--coral)" strokeWidth="10" strokeLinecap="round" />
        <path d="M122 44 Q152 34 182 46" stroke="var(--sun)" strokeWidth="8" strokeLinecap="round" />
        {/* Towel wrap fold outline */}
        <path
          d="M94 86 Q150 72 206 86"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Happy eyes */}
        <circle cx="128" cy="112" r="5.5" fill="var(--text)" />
        <circle cx="130" cy="110" r="1.8" fill="#FFFFFF" />
        <circle cx="172" cy="112" r="5.5" fill="var(--text)" />
        <circle cx="174" cy="110" r="1.8" fill="#FFFFFF" />

        {/* Muzzle, nose & smile */}
        <ellipse cx="150" cy="134" rx="24" ry="16" fill="var(--surface)" stroke="var(--text)" strokeWidth="2.4" />
        <ellipse cx="150" cy="126" rx="9" ry="6.5" fill="var(--text)" />
        <path d="M150 132.5 V139 M140 139 Q150 146 160 139" stroke="var(--text)" strokeWidth="2.6" strokeLinecap="round" />
        {/* Happy pink/coral tongue */}
        <path d="M144 142 C144 152 156 152 156 142 Z" fill="var(--coral)" stroke="var(--text)" strokeWidth="2.2" />

        {/* Paws resting on tub rim */}
        <ellipse cx="104" cy="182" rx="18" ry="12" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.6" />
        <ellipse cx="196" cy="182" rx="18" ry="12" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.6" />
      </g>

      {/* Overflowing foam mound along tub rim */}
      <g>
        <circle cx="248" cy="306" r="24" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="282" cy="296" r="28" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="322" cy="306" r="24" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="364" cy="312" r="22" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="486" cy="308" r="26" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="526" cy="298" r="30" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <circle cx="566" cy="308" r="24" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        {/* Specular highlights on foam */}
        <circle cx="274" cy="286" r="4.5" fill="#FFFFFF" />
        <circle cx="518" cy="288" r="5" fill="#FFFFFF" />
        <circle cx="558" cy="300" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Claw-foot enamel tub */}
      <g>
        {/* Tub body */}
        <path
          d="M214 316 H616 V346 C616 408 564 438 415 438 C266 438 214 408 214 346 Z"
          fill="var(--surface)"
          stroke="var(--text)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Subtle teal ceramic belly stripe */}
        <path
          d="M236 374 C272 412 340 424 415 424 C490 424 558 412 594 374"
          stroke="var(--tile)"
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Enamel white highlight stroke */}
        <path d="M244 348 C252 374 282 392 332 400" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />

        {/* Rolled enamel rim */}
        <rect x="202" y="302" width="426" height="20" rx="10" fill="var(--foam)" stroke="var(--text)" strokeWidth="3" />

        {/* Brass claw feet */}
        <path d="M280 434 L262 462 M550 434 L568 462" stroke="var(--brass)" strokeWidth="11" strokeLinecap="round" />
        <path d="M280 434 L262 462 M550 434 L568 462" stroke="var(--text)" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="262" cy="462" r="7" fill="var(--brass)" stroke="var(--text)" strokeWidth="2.5" />
        <circle cx="568" cy="462" r="7" fill="var(--brass)" stroke="var(--text)" strokeWidth="2.5" />
      </g>

      {/* Floating soap bubbles drifting gently */}
      <g className="anim-bubble">
        <circle cx="238" cy="212" r="18" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />
        <path d="M230 204 A9 9 0 0 1 241 199" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="anim-bubble-slow">
        <circle cx="546" cy="186" r="22" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
        <path d="M536 176 A11 11 0 0 1 549 170" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g className="anim-bubble">
        <circle cx="496" cy="142" r="11" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.2" />
        <circle cx="492" cy="138" r="2.5" fill="#FFFFFF" />
      </g>
      <g className="anim-bubble-slow">
        <circle cx="308" cy="144" r="12" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.2" />
        <circle cx="304" cy="140" r="2.5" fill="#FFFFFF" />
      </g>
      <circle cx="596" cy="236" r="9" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.2" className="anim-bubble" />
    </svg>
  );
}
