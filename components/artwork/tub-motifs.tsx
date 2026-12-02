import type { ReactNode } from 'react';

/** Three front-on enamel tubs (empty, half full, overflowing with bubbles) for Grooming packages. */
export function PackageTub({ level, className = 'h-28 w-44' }: { level: 'empty' | 'half' | 'full'; className?: string }) {
  return (
    <svg viewBox="0 0 180 120" fill="none" aria-hidden="true" className={className}>
      {/* Bubbles */}
      {level !== 'empty' && (
        <g>
          <circle cx="52" cy="48" r="14" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="76" cy="42" r="16" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="104" cy="44" r="15" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="128" cy="49" r="13" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="71" cy="36" r="3" fill="#FFFFFF" />
          <circle cx="100" cy="38" r="2.8" fill="#FFFFFF" />
        </g>
      )}
      {level === 'full' && (
        <g>
          <circle cx="66" cy="24" r="12" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="92" cy="20" r="15" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="116" cy="26" r="11" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="144" cy="24" r="7" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.2" className="anim-bubble" />
          <circle cx="38" cy="26" r="6" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.2" className="anim-bubble-slow" />
          <circle cx="88" cy="14" r="3.2" fill="#FFFFFF" />
          <circle cx="62" cy="20" r="2.4" fill="#FFFFFF" />
        </g>
      )}

      {/* Brass faucet */}
      <path d="M148 56V36a10 10 0 0 0-20 0v5" stroke="var(--brass)" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M148 56V36a10 10 0 0 0-20 0v5" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />

      {/* Enamel tub body */}
      <path
        d="M24 54 H156 V66 C156 88 136 98 90 98 C44 98 24 88 24 66 Z"
        fill="var(--surface)"
        stroke="var(--text)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Enamel shine */}
      <path d="M36 68 C38 80 50 86 68 88" stroke="var(--tile)" strokeWidth="4" strokeLinecap="round" />
      {/* Rolled rim */}
      <rect x="18" y="48" width="144" height="10" rx="5" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
      {/* Claw feet */}
      <path d="M46 97 L38 110 M134 97 L142 110" stroke="var(--brass)" strokeWidth="6" strokeLinecap="round" />
      <path d="M46 97 L38 110 M134 97 L142 110" stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="38" cy="110" r="4" fill="var(--brass)" stroke="var(--text)" strokeWidth="2.2" />
      <circle cx="142" cy="110" r="4" fill="var(--brass)" stroke="var(--text)" strokeWidth="2.2" />
    </svg>
  );
}

/** Small puppy sitting in a shallow enamel basin batting a floating soap bubble. */
export function PuppyBubbles({ className = 'w-64 h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 260" fill="none" aria-hidden="true" className={className}>
      <defs>
        <pattern id="puppy-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="var(--text)" opacity="0.16" />
        </pattern>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="160" cy="236" rx="112" ry="14" fill="url(#puppy-dots)" />

      {/* Floating soap bubbles */}
      <g className="anim-bubble">
        <circle cx="252" cy="64" r="24" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
        <path d="M241 53 A12 12 0 0 1 255 47" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="261" cy="74" r="3" fill="var(--tile)" />
      </g>
      <g className="anim-bubble-slow">
        <circle cx="284" cy="108" r="12" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.4" />
        <circle cx="280" cy="104" r="2.2" fill="#FFFFFF" />
      </g>
      <circle cx="72" cy="66" r="10" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" className="anim-bubble-slow" />
      <circle cx="52" cy="96" r="6" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.2" />

      {/* Puppy body in basin */}
      {/* Floppy left ear */}
      <path
        d="M114 96 C94 96 86 122 95 138 C102 148 116 142 120 126 Z"
        fill="var(--wood)"
        stroke="var(--text)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Floppy right ear */}
      <path
        d="M180 94 C198 92 208 114 200 132 C194 144 178 140 176 122 Z"
        fill="var(--wood)"
        stroke="var(--text)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Puppy torso */}
      <path
        d="M112 140 C112 118 182 118 184 142 L190 184 H106 Z"
        fill="var(--sun-soft)"
        stroke="var(--text)"
        strokeWidth="2.6"
      />
      {/* Puppy head */}
      <circle cx="148" cy="102" r="36" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.6" />
      {/* Patch over one eye */}
      <ellipse cx="133" cy="98" rx="13" ry="15" fill="var(--wood)" opacity="0.85" />
      {/* Eyes */}
      <circle cx="134" cy="98" r="4" fill="var(--text)" />
      <circle cx="135.5" cy="96.5" r="1.4" fill="#FFFFFF" />
      <circle cx="163" cy="98" r="4" fill="var(--text)" />
      <circle cx="164.5" cy="96.5" r="1.4" fill="#FFFFFF" />
      {/* Nose & happy mouth */}
      <ellipse cx="149" cy="110" rx="6" ry="4.5" fill="var(--text)" />
      <path d="M149 114.5 V120 M142 120 Q149 125 156 120" stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
      {/* Bubble crown on puppy head */}
      <circle cx="142" cy="64" r="9" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />
      <circle cx="155" cy="62" r="7" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />

      {/* Raised paw batting at bubble */}
      <path
        d="M174 146 C198 134 216 112 224 94 C228 84 215 76 206 86 C196 98 186 112 168 126"
        fill="var(--sun-soft)"
        stroke="var(--text)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front paw resting on rim */}
      <ellipse cx="120" cy="166" rx="12" ry="9" fill="var(--sun-soft)" stroke="var(--text)" strokeWidth="2.6" />

      {/* Foam on basin rim */}
      <circle cx="88" cy="166" r="12" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />
      <circle cx="212" cy="164" r="14" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />
      <circle cx="192" cy="168" r="11" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" />

      {/* Shallow enamel basin */}
      <path
        d="M58 172 H250 L234 222 C228 232 214 236 154 236 C94 236 80 232 74 222 Z"
        fill="var(--surface)"
        stroke="var(--text)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Striped band on basin */}
      <path d="M68 196 H240" stroke="var(--coral)" strokeWidth="6" />
      <path d="M66 193 H242 M70 199 H238" stroke="var(--text)" strokeWidth="2" />
      {/* Rolled rim */}
      <rect x="50" y="164" width="208" height="12" rx="6" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.6" />
      {/* Enamel highlight */}
      <path d="M84 212 H122" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

/** 404 illustration: empty claw-foot tub, abandoned rubber brush, and wet paw prints leading off. */
export function NotFoundTub({ className = 'w-full max-w-md h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 220" fill="none" aria-hidden="true" className={className}>
      {/* Floor line */}
      <path d="M16 196 H404" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />

      {/* Puddle under tub */}
      <ellipse cx="148" cy="196" rx="92" ry="10" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.2" />

      {/* Stray floating bubbles */}
      <circle cx="86" cy="54" r="10" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.4" className="anim-bubble" />
      <circle cx="122" cy="36" r="7" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.2" className="anim-bubble-slow" />
      <circle cx="158" cy="60" r="5" fill="var(--foam)" stroke="var(--text)" strokeWidth="2" />

      {/* Faucet dripping */}
      <path d="M52 106 V68 A12 12 0 0 1 76 68 V74" stroke="var(--brass)" strokeWidth="6" strokeLinecap="round" />
      <path d="M52 106 V68 A12 12 0 0 1 76 68 V74" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M76 84 C73 90 73 95 76 95 C79 95 79 90 76 84 Z" fill="var(--tile)" stroke="var(--text)" strokeWidth="2" />

      {/* Empty enamel tub */}
      <path
        d="M42 104 H228 V124 C228 158 198 174 135 174 C72 174 42 158 42 124 Z"
        fill="var(--surface)"
        stroke="var(--text)"
        strokeWidth="2.8"
      />
      <rect x="34" y="96" width="202" height="12" rx="6" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.6" />
      {/* Claw feet */}
      <path d="M72 172 L62 192 M198 172 L208 192" stroke="var(--brass)" strokeWidth="7" strokeLinecap="round" />
      <path d="M72 172 L62 192 M198 172 L208 192" stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Abandoned rubber brush */}
      <g transform="translate(242 170) rotate(12)">
        <rect x="0" y="6" width="38" height="14" rx="7" fill="var(--coral)" stroke="var(--text)" strokeWidth="2.4" />
        <path d="M6 20 V25 M13 20 V25 M20 20 V25 M27 20 V25 M33 20 V25" stroke="var(--text)" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Trail of wet paw prints leading off right */}
      {[
        { x: 294, y: 174, rot: 14 },
        { x: 332, y: 162, rot: -8 },
        { x: 368, y: 172, rot: 12 },
        { x: 400, y: 158, rot: -4 },
      ].map((p, idx) => (
        <g key={idx} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`} fill="var(--accent)" opacity={0.85 - idx * 0.12}>
          <ellipse cx="0" cy="4" rx="6" ry="4.5" />
          <circle cx="-6" cy="-3" r="2.2" />
          <circle cx="-2" cy="-6" r="2.3" />
          <circle cx="3" cy="-6" r="2.3" />
          <circle cx="7" cy="-3" r="2.1" />
        </g>
      ))}
    </svg>
  );
}

/** Small footer tub with a brass plate overlay carrying the live business name. */
export function FooterTub({ name }: { name: string }) {
  return (
    <div className="relative inline-flex flex-col items-start">
      <svg viewBox="0 0 220 96" fill="none" aria-hidden="true" className="h-20 w-48">
        <circle cx="56" cy="24" r="10" fill="var(--foam)" stroke="var(--footer-ink)" strokeWidth="2.2" />
        <circle cx="78" cy="18" r="12" fill="var(--sun)" stroke="var(--footer-ink)" strokeWidth="2.2" />
        <circle cx="102" cy="22" r="10" fill="var(--foam)" stroke="var(--footer-ink)" strokeWidth="2.2" />
        <path
          d="M22 36 H198 V46 C198 68 176 78 110 78 C44 78 22 68 22 46 Z"
          fill="var(--footer-surface)"
          stroke="var(--footer-ink)"
          strokeWidth="2.4"
        />
        <rect x="16" y="30" width="188" height="9" rx="4.5" fill="var(--foam)" stroke="var(--footer-ink)" strokeWidth="2.4" />
        <path d="M52 77 L46 88 M168 77 L174 88" stroke="var(--brass)" strokeWidth="5.5" strokeLinecap="round" />
      </svg>
      <div className="-mt-9 ml-4 max-w-[16rem] rounded-md border-2 border-footer-ink bg-brass px-3 py-1 text-xs font-extrabold tracking-wide text-sun-ink shadow-sm">
        <span className="font-display-face text-sm leading-tight">{name}</span>
      </div>
    </div>
  );
}

/** Clipper & comb decorative motif for the Grooming page head. */
export function ClipperCombMotif({ className = 'h-16 w-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" aria-hidden="true" className={className}>
      {/* Comb */}
      <g transform="translate(8 36) rotate(-18)">
        <rect x="0" y="0" width="70" height="16" rx="5" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.4" />
        <path d="M10 16 V24 M18 16 V24 M26 16 V24 M34 16 V24 M42 16 V24 M50 16 V24 M58 16 V24" stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Bubbles */}
      <circle cx="96" cy="20" r="9" fill="var(--foam)" stroke="var(--text)" strokeWidth="2.2" />
      <circle cx="108" cy="36" r="5" fill="var(--coral)" stroke="var(--text)" strokeWidth="2" />
    </svg>
  );
}

/** Bone-shaped hang tag frame used for add-ons and 404 navigation links. */
export function BoneTag({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative flex flex-col items-center pt-5 ${className}`}>
      {/* String & peg hole */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-5 w-0.5 -translate-x-1/2 bg-ink"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-ink bg-wood"
      />
      <div className="relative w-full rounded-[1.75rem] border-[2.5px] border-ink bg-surface px-5 py-4 shadow-[0_4px_0_var(--text)]">
        {/* Bone-ear decorative knobs on left & right */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 top-3 h-5 w-5 rounded-full border-[2.5px] border-ink bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 bottom-3 h-5 w-5 rounded-full border-[2.5px] border-ink bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 top-3 h-5 w-5 rounded-full border-[2.5px] border-ink bg-surface"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 bottom-3 h-5 w-5 rounded-full border-[2.5px] border-ink bg-surface"
        />
        {/* Mask inner seams so bone ears blend smoothly */}
        <span aria-hidden="true" className="pointer-events-none absolute left-0 top-2 bottom-2 w-2.5 bg-surface" />
        <span aria-hidden="true" className="pointer-events-none absolute right-0 top-2 bottom-2 w-2.5 bg-surface" />
        {/* Punched tag hole */}
        <span
          aria-hidden="true"
          className="mx-auto mb-2 block h-3 w-3 rounded-full border-2 border-ink bg-bg"
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
