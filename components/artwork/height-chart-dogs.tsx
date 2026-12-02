import type { CoatSizeId } from '../../content/grooming';

/**
 * Five distinct dog silhouettes for the signature coat-size height chart:
 * toy (Chihuahua), small (Westie), medium (Spaniel), large (Labrador), giant (Newfoundland).
 * Each silhouette scales proportionally so visitors can visually gauge coat size at a glance.
 */
export function DogSilhouette({
  sizeId,
  active = false,
  className = '',
}: {
  sizeId: CoatSizeId;
  active?: boolean;
  className?: string;
}) {
  const fill = active ? 'var(--sun)' : 'var(--surface)';
  const collar = active ? 'var(--coral)' : 'var(--accent)';

  return (
    <svg
      viewBox="0 0 110 96"
      fill="none"
      aria-hidden="true"
      className={`${active ? 'anim-dog-hop' : ''} ${className}`}
    >
      {/* Baseline ruler floor */}
      <line x1="8" y1="88" x2="102" y2="88" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" opacity="0.35" />

      {sizeId === 'toy' && (
        /* Chihuahua — perky tall ears, dainty stance */
        <g>
          <path d="M36 72 L30 62" stroke="var(--text)" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M36 72 C36 62 46 60 60 60 L66 52 L64 41 L71 49 L79 41 L77 52 C83 54 85 60 80 64 L74 65 L74 86 H68 V75 H48 V86 H42 V75 Z"
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="62" y1="60" x2="71" y2="63" stroke={collar} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="75" cy="56" r="1.8" fill="var(--text)" />
        </g>
      )}

      {sizeId === 'small' && (
        /* Westie — compact sturdy terrier with pointed ears & carrot tail */
        <g>
          <path d="M28 60 L24 46" stroke="var(--text)" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M28 60 C28 50 40 48 60 48 L66 38 L66 28 L73 36 L80 28 L80 39 C88 41 91 49 85 55 L78 57 L78 86 H69 V72 H43 V86 H34 V72 C30 70 28 66 28 60 Z"
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="62" y1="49" x2="74" y2="54" stroke={collar} strokeWidth="4" strokeLinecap="round" />
          <circle cx="78" cy="45" r="2" fill="var(--text)" />
        </g>
      )}

      {sizeId === 'medium' && (
        /* Cocker Spaniel — wavy floppy ears, feathered chest */
        <g>
          <path d="M22 52 Q14 44 18 36" stroke="var(--text)" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M22 52 C24 40 40 38 62 38 L68 26 C72 20 84 22 86 30 L94 34 C96 40 90 46 82 46 L78 54 L78 86 H69 V66 H39 V86 H30 V66 C24 64 21 58 22 52 Z"
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Floppy spaniel ear */}
          <path
            d="M72 28 C64 32 62 48 68 54 C74 56 78 46 76 34 Z"
            fill={active ? 'var(--coral)' : 'var(--tile)'}
            stroke="var(--text)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <line x1="63" y1="41" x2="76" y2="47" stroke={collar} strokeWidth="4" strokeLinecap="round" />
          <circle cx="84" cy="34" r="2.2" fill="var(--text)" />
        </g>
      )}

      {sizeId === 'large' && (
        /* Labrador — tall athletic build, otter tail, friendly head */
        <g>
          <path d="M18 44 L8 36" stroke="var(--text)" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M18 44 C20 30 38 28 66 28 L74 16 C80 11 90 14 92 21 L101 25 C103 31 97 37 88 37 L83 47 L83 86 H74 V60 H35 V86 H26 V60 C20 58 17 51 18 44 Z"
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Folded lab ear */}
          <path
            d="M78 19 C72 22 71 33 76 37 C81 37 83 29 82 21 Z"
            fill={active ? 'var(--coral)' : 'var(--tile)'}
            stroke="var(--text)"
            strokeWidth="2.2"
          />
          <line x1="67" y1="30" x2="81" y2="38" stroke={collar} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="90" cy="24" r="2.3" fill="var(--text)" />
        </g>
      )}

      {sizeId === 'giant' && (
        /* Newfoundland — broad fluffy giant filling the ruler */
        <g>
          <path d="M14 40 Q6 52 12 62" stroke="var(--text)" strokeWidth="6" strokeLinecap="round" />
          <path
            d="M14 40 C16 20 34 16 66 16 L76 8 C84 5 94 10 95 19 L104 23 C106 31 99 38 89 39 L86 50 L86 86 H75 V60 H33 V86 H22 V60 C15 56 13 48 14 40 Z"
            fill={fill}
            stroke="var(--text)"
            strokeWidth="2.7"
            strokeLinejoin="round"
          />
          {/* Heavy fluffy ear */}
          <path
            d="M78 14 C71 18 70 31 76 36 C82 36 84 26 83 16 Z"
            fill={active ? 'var(--coral)' : 'var(--tile)'}
            stroke="var(--text)"
            strokeWidth="2.3"
          />
          <line x1="66" y1="20" x2="84" y2="33" stroke={collar} strokeWidth="5" strokeLinecap="round" />
          <circle cx="92" cy="21" r="2.4" fill="var(--text)" />
        </g>
      )}
    </svg>
  );
}
