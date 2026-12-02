import type { ReactNode } from 'react';
import { business } from '../content/business';
import { asset } from '../lib/paths';
import { AmbientBubbles, HeadlineSquiggle } from './artwork/dividers';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

type ContentProps = { children: ReactNode };

const HERO_ALT =
  'A sunny dog grooming porch with a happy shaggy golden dog enjoying a bubble bath in a claw-foot tub, a small white terrier peeking over striped towels, glazed wall tiles and a scalloped striped awning.';

function HeroArtwork({ className = '' }: { className?: string }) {
  return (
    <>
      {/* Light mode morning porch artwork */}
      <img
        src={asset('/hero-bath-light.jpg')}
        alt={HERO_ALT}
        width={1200}
        height={896}
        decoding="async"
        fetchPriority="high"
        className={`hero-art-light ${className}`}
      />
      {/* Dark mode evening bath house artwork (exact matching composition) */}
      <img
        src={asset('/hero-bath-dark.jpg')}
        alt={HERO_ALT}
        width={1200}
        height={896}
        decoding="async"
        fetchPriority="high"
        className={`hero-art-dark ${className}`}
      />
    </>
  );
}

function HeroSection({ children }: ContentProps) {
  return (
    <section className="relative overflow-hidden bg-tile-faint">
      {/* Soft decorative bubbles in the top-left corner behind the headline */}
      <AmbientBubbles position="top-left" className="opacity-45" />

      <div className="wrap relative z-10 grid items-center gap-6 py-6 sm:py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
        {/* Mobile cropped tub-and-dog scene above headline (390px) */}
        <div className="relative lg:hidden">
          <div className="overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-tile shadow-[0_6px_0_var(--text)]">
            <HeroArtwork className="h-[225px] w-full object-cover object-[56%_58%] sm:h-[290px]" />
          </div>
          {business.hours.length > 0 ? (
            <div className="mt-3 flex justify-start">
              <OpenBadge hours={business.hours} />
            </div>
          ) : null}
        </div>

        {/* Left column: headline, squiggle, introduction and actions */}
        <div className="relative z-10 lg:col-span-5 xl:col-span-5">{children}</div>

        {/* Right column (desktop): full bath-porch scene bleeding off the right edge */}
        <div className="relative hidden lg:col-span-7 lg:block xl:col-span-7">
          <div className="relative -mr-16 xl:-mr-28">
            {/* Floating SVG soap-bubble accents escaping the top-left of the showcase frame */}
            <svg
              viewBox="0 0 110 110"
              fill="none"
              aria-hidden="true"
              className="anim-bubble pointer-events-none absolute -top-7 -left-7 z-20 h-24 w-24 print-hide"
            >
              <circle cx="48" cy="54" r="26" fill="var(--foam)" fillOpacity="0.65" stroke="var(--text)" strokeWidth="2.5" />
              <path d="M 35 45 A 15 15 0 0 1 48 34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="84" cy="24" r="13" fill="var(--sun)" stroke="var(--text)" strokeWidth="2.4" />
              <circle cx="80" cy="20" r="3.2" fill="#FFFFFF" />
              <circle cx="18" cy="86" r="10" fill="var(--tile)" stroke="var(--text)" strokeWidth="2.2" />
            </svg>

            {/* Sculpted bath-house window frame bleeding off right edge */}
            <div className="overflow-hidden rounded-l-[2.25rem] border-[3px] border-r-0 border-ink bg-tile shadow-[-8px_8px_0_var(--text)]">
              <HeroArtwork className="aspect-[4/3] w-full object-cover object-center" />
            </div>

            {business.hours.length > 0 ? (
              <div className="absolute bottom-5 left-5 z-20 xl:bottom-6 xl:left-6">
                <OpenBadge hours={business.hours} />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Single plain-string heading with a hand-drawn marigold squiggle beneath its final line box. */
function Heading({ children }: ContentProps) {
  return (
    <div>
      <h1 className="font-display-face text-[2.35rem] leading-[1.05] text-ink sm:text-5xl lg:text-[3.9rem] xl:text-[4.35rem]">
        {children}
      </h1>
      <HeadlineSquiggle className="mt-2.5" />
    </div>
  );
}

function Introduction({ children }: ContentProps) {
  return (
    <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
      {children}
    </p>
  );
}

function Actions({ children }: ContentProps) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
      {children}
    </div>
  );
}

function PrimaryAction({ children }: ContentProps) {
  return (
    <SiteLink href="/contact/" className="button w-full text-center text-base sm:w-auto">
      {children}
    </SiteLink>
  );
}

function SecondaryAction({ children }: ContentProps) {
  return (
    <SiteLink href="/grooming/" className="button button-quiet w-full text-center text-base sm:w-auto">
      {children}
    </SiteLink>
  );
}

export const Hero = Object.assign(HeroSection, {
  Heading,
  Introduction,
  Actions,
  PrimaryAction,
  SecondaryAction,
});
