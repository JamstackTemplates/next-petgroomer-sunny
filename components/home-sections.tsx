import type { ReactNode } from 'react';
import { business, formatTelHref } from '../content/business';
import {
  coatSizes,
  formatPrice,
  formatWeightRange,
  getPackageMinPrice,
  packages,
} from '../content/grooming';
import { mapDirectionsUrl } from '../lib/maps';
import {
  AmbientBubbles,
  AwningDivider,
  BubbleTrail,
  TileTrimBorder,
  WaveSplashBorder,
} from './artwork/dividers';
import { DogSilhouette } from './artwork/height-chart-dogs';
import { ClockIcon, MapPinIcon, PawIcon, PhoneIcon } from './artwork/icons';
import { PuppyBubbles } from './artwork/tub-motifs';
import { GoogleMap } from './google-map';
import { HoursTable } from './hours-table';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';

/* ============================================================================
 * 1. Coat-size height chart band (Home — full-bleed glazed tile wall)
 * ========================================================================== */
export function SizeChartBand({
  heading,
  intro,
}: {
  heading: ReactNode;
  intro: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-tile-wall">
      <AwningDivider variant="coral" height="regular" />
      <AmbientBubbles position="bottom-left" className="opacity-50" />

      <div className="wrap relative z-10 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Intro + painted wall ruler callout */}
          <div className="lg:col-span-4">
            <p className="eyebrow">Coat-size height chart</p>
            <h2 className="font-display-face mt-2 text-3xl leading-tight text-ink sm:text-4xl lg:text-[2.6rem]">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink/85">{intro}</p>
            <div className="mt-6">
              <SiteLink href="/grooming/" className="button button-quiet text-sm">
                Compare every package
              </SiteLink>
            </div>
          </div>

          {/* Interactive wall ruler marks */}
          <div className="lg:col-span-8">
            <div className="relative rounded-3xl border-[2.5px] border-ink bg-surface/95 p-4 shadow-[0_6px_0_var(--text)] sm:p-6">
              {/* Painted marigold ruler strip on desktop left edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 bottom-6 left-4 hidden w-5 flex-col justify-between rounded-full border-2 border-ink bg-sun/85 py-3 pr-0.5 lg:flex"
              >
                {Array.from({ length: 21 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`block h-[2px] self-end bg-ink/80 ${idx % 4 === 0 ? 'w-3.5' : 'w-2'}`}
                  />
                ))}
              </div>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:pl-9">
                {coatSizes.map((size) => (
                  <li key={size.id}>
                    <SiteLink
                      href={`/grooming/#size-${size.id}`}
                      className="group flex items-center gap-4 rounded-2xl border-2 border-ink/25 bg-bg/75 px-4 py-3 text-ink no-underline transition hover:border-ink hover:bg-sun/35 hover:no-underline hover:shadow-[0_3px_0_var(--text)]"
                    >
                      <div className="flex h-16 w-20 shrink-0 items-end justify-center">
                        <DogSilhouette
                          sizeId={size.id}
                          className="h-16 w-20 transition-transform group-hover:-translate-y-1"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display-face text-xl text-ink">{size.label}</span>
                          <span className="rounded-full border border-ink/40 bg-surface px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-ink">
                            {formatWeightRange(size)}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm text-muted">{size.example}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden shrink-0 rounded-full border-2 border-ink bg-surface px-3 py-1 text-xs font-bold text-ink group-hover:bg-accent group-hover:text-on-accent sm:inline-flex"
                      >
                        See prices
                      </span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 2. Three packages as laundry tickets on a brass towel rail (Home — cream)
 * ========================================================================== */
const TICKET_TILTS = ['-rotate-[1.4deg]', 'rotate-[0.8deg]', '-rotate-[1deg]'] as const;

export function PackageRailBand({
  heading,
  intro,
}: {
  heading: ReactNode;
  intro: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream-paper">
      <WaveSplashBorder topFill="var(--tile)" bottomFill="var(--bg)" />
      <AmbientBubbles position="top-right" className="opacity-50" />

      <div className="wrap relative z-10 py-12 sm:py-18">
        <div className="max-w-2xl">
          <p className="eyebrow">Packages</p>
          <h2 className="font-display-face mt-2 text-3xl leading-tight text-ink sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">{intro}</p>
        </div>

        {/* Full-width brass towel rail with end brackets */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden h-4 w-full items-center justify-between rounded-full border-[2.5px] border-ink bg-brass px-2 shadow-[0_3px_0_var(--text)] lg:flex"
          >
            <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
            <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
          </div>
          <div className="grid gap-8 lg:-mt-2 lg:grid-cols-3 lg:gap-7">
            {packages.map((pkg, index) => {
              const minPrice = getPackageMinPrice(pkg);
              const tilt = TICKET_TILTS[index % TICKET_TILTS.length];
              return (
                <article
                  key={pkg.id}
                  className={`laundry-ticket relative flex flex-col rounded-2xl border-[2.5px] border-ink bg-surface p-6 pt-8 shadow-[0_6px_0_var(--text)] ${tilt}`}
                >
                  {/* Wooden clothes-peg clip */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-5 left-1/2 flex -translate-x-1/2 flex-col items-center"
                  >
                    <span className="h-7 w-4 rounded-sm border-2 border-ink bg-wood shadow-xs" />
                  </div>
                  {/* Perforated ticket side notches */}
                  <span aria-hidden="true" className="ticket-notch-left" />
                  <span aria-hidden="true" className="ticket-notch-right" />
                  {/* Punched brass grommet hole + perforated tear line */}
                  <div aria-hidden="true" className="mx-auto mb-3 h-3.5 w-3.5 rounded-full border-2 border-ink bg-bg ring-2 ring-brass/60" />
                  <div aria-hidden="true" className="mb-5 border-t-2 border-dashed border-line" />

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display-face text-2xl text-ink sm:text-3xl">{pkg.name}</h3>
                    {pkg.available ? (
                      <div className="text-right">
                        <span className="block text-[0.7rem] font-extrabold tracking-wider uppercase text-muted">
                          from
                        </span>
                        <span className="font-display-face text-3xl tabular-nums text-accent-ink">
                          {formatPrice(minPrice)}
                        </span>
                      </div>
                    ) : (
                      <span className="rounded-full border-2 border-ink bg-sun/40 px-3 py-1 text-xs font-extrabold text-ink">
                        Paused for now
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{pkg.summary}</p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-4 text-sm text-ink">
                    {pkg.includes.slice(0, 3).map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <PawIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <SiteLink href="/grooming/" className="text-link text-sm font-bold">
                      See all sizes and times
                    </SiteLink>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 3. Puppy intros teaser band (Home — marigold sun band with overlapping art)
 * ========================================================================== */
export function PuppyTeaserBand({
  heading,
  body,
  action,
}: {
  heading: ReactNode;
  body: ReactNode;
  action: ReactNode;
}) {
  return (
    <section className="relative bg-sun text-sun-ink">
      <WaveSplashBorder topFill="var(--bg)" bottomFill="var(--sun)" flip />
      <div className="wrap relative z-10 grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-5 lg:-mt-20">
          <div className="rounded-[2.25rem] border-[3px] border-ink bg-surface/95 p-4 shadow-[0_7px_0_var(--text)]">
            <PuppyBubbles className="w-60 sm:w-72" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-sun-ink/80">
            Gentle first visits
          </p>
          <h2 className="font-display-face mt-2 text-3xl leading-tight text-sun-ink sm:text-5xl">
            {heading}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-sun-ink/90 sm:text-lg">
            {body}
          </p>
          <div className="mt-6">
            <SiteLink href="/puppies/" className="button text-base">
              {action}
            </SiteLink>
          </div>
        </div>
      </div>
      <WaveSplashBorder topFill="var(--sun)" bottomFill="var(--bg)" />
    </section>
  );
}

/* ============================================================================
 * 4. "How a groom goes" (Home — four numbered steps along a bubble trail)
 * ========================================================================== */
function StepsSection({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cream-paper py-12 sm:py-18">
      <AmbientBubbles position="bottom-left" className="opacity-45" />
      <div className="wrap relative z-10">
        <div className="max-w-xl">
          <p className="eyebrow">Step by step</p>
          <h2 className="font-display-face mt-2 text-3xl leading-tight text-ink sm:text-5xl">
            {heading}
          </h2>
        </div>
        <BubbleTrail className="my-6" />
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{children}</ol>
      </div>
    </section>
  );
}

function StepItem({
  number,
  title,
  children,
}: {
  number: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="relative rounded-2xl border-[2.5px] border-ink bg-surface p-5 shadow-[0_5px_0_var(--text)] transition-transform hover:-translate-y-1">
      <span
        aria-hidden="true"
        className="font-display-face inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-tile text-2xl text-ink shadow-[0_2px_0_var(--text)]"
      >
        {number}
      </span>
      <h3 className="font-display-face mt-4 text-2xl text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </li>
  );
}

export const StepsBand = Object.assign(StepsSection, { Item: StepItem });

/* ============================================================================
 * 5. Find us band (Home — teal tile wall, surface card + porthole GoogleMap)
 * ========================================================================== */
export function FindUsBand({
  heading,
  locationNote,
}: {
  heading: ReactNode;
  locationNote: ReactNode;
}) {
  const telHref = formatTelHref(business.phone);
  const hasAddress = Boolean(business.address.trim());
  const hasHours = business.hours.length > 0;

  return (
    <section className="relative overflow-hidden bg-tile-wall">
      <TileTrimBorder />
      <AmbientBubbles position="top-right" className="opacity-50" />

      <div className="wrap relative z-10 py-14 sm:py-20">
        <div className={`grid items-center gap-10 ${hasAddress ? 'lg:grid-cols-12' : ''}`}>
          <div
            className={`rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_6px_0_var(--text)] sm:p-8 ${
              hasAddress ? 'lg:col-span-6' : 'mx-auto w-full max-w-2xl'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow">Walk-up parlour</p>
                <h2 className="font-display-face mt-1 text-3xl text-ink sm:text-4xl">{heading}</h2>
              </div>
              {hasHours ? <OpenBadge hours={business.hours} /> : null}
            </div>

            {hasAddress ? (
              <div className="mt-5 flex items-start gap-3 text-base font-bold text-ink">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                <div>
                  <p>{business.address}</p>
                  <p className="mt-1 text-sm font-normal text-muted">{locationNote}</p>
                  <a
                    className="text-link mt-1.5 inline-block text-sm font-bold"
                    href={mapDirectionsUrl(business.address)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open directions in Google Maps
                  </a>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">{locationNote}</p>
            )}

            {business.phone && telHref ? (
              <p className="mt-4 flex items-center gap-2.5 text-sm font-bold text-ink">
                <PhoneIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                <a className="text-link" href={`tel:${telHref}`}>
                  {business.phone}
                </a>
              </p>
            ) : null}

            {hasHours ? (
              <div className="mt-6 border-t-2 border-dashed border-line pt-5">
                <div className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-muted">
                  <ClockIcon className="h-4 w-4 text-accent-ink" />
                  <span>Opening hours</span>
                </div>
                <HoursTable hours={business.hours} note={business.lastDropOffNote} compact />
              </div>
            ) : null}
          </div>

          {hasAddress ? (
            <div className="lg:col-span-6">
              {/* Porthole map frame with brass corner rivets */}
              <div className="relative overflow-hidden rounded-[2.5rem] border-[3px] border-ink bg-surface p-3 shadow-[0_8px_0_var(--text)]">
                <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                <div className="overflow-hidden rounded-[1.85rem] border-2 border-ink">
                  <GoogleMap
                    address={business.address}
                    title="Map showing the grooming parlour location"
                    className="min-h-[22rem]"
                  />
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
