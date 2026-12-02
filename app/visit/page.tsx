import type { Metadata } from 'next';
import { AmbientBubbles, TileTrimBorder, WaveSplashBorder } from '../../components/artwork/dividers';
import {
  ChevronDownIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  TowelIcon,
} from '../../components/artwork/icons';
import { GoogleMap } from '../../components/google-map';
import { HoursTable } from '../../components/hours-table';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { SiteLink } from '../../components/site-link';
import { business, formatTelHref } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Your visit',
  description:
    'Parlour hours, where to find us, parking details and practical answers for your dog’s first grooming appointment.',
  alternates: { canonical: absoluteUrl('/visit/') },
};

const FAQ_STRIPE_COLORS = [
  'border-l-coral',
  'border-l-sun',
  'border-l-accent',
  'border-l-coral',
  'border-l-sun',
] as const;

export default function VisitPage() {
  const hasAddress = Boolean(business.address.trim());
  const hasHours = business.hours.length > 0;
  const telHref = formatTelHref(business.phone);

  return (
    <>
      <PageHead eyebrow="Practical details" title="Your visit">
        <p>
          Everything helpful to know before you walk up to the porch — opening hours, parking, and answers to the questions owners ask most.
        </p>
      </PageHead>

      {/* Hours enamel sign panel */}
      {hasHours ? (
        <section className="bg-cream-paper py-12 sm:py-16">
          <div className="wrap max-w-3xl">
            <div className="rounded-3xl border-[3px] border-ink bg-surface p-6 shadow-[0_6px_0_var(--text)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-dashed border-line pb-5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-sun text-sun-ink"
                  >
                    <ClockIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="eyebrow">Enamel sign</p>
                    <h2 className="font-display-face text-3xl text-ink">Parlour hours</h2>
                  </div>
                </div>
                <OpenBadge hours={business.hours} />
              </div>

              <div className="mt-6">
                <HoursTable hours={business.hours} note={business.lastDropOffNote} />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Find us block with porthole map */}
      <section className="relative overflow-hidden bg-tile-wall">
        <WaveSplashBorder topFill="var(--bg)" bottomFill="var(--tile)" />
        <AmbientBubbles position="top-right" className="opacity-45" />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className={`grid items-center gap-10 ${hasAddress ? 'lg:grid-cols-12' : ''}`}>
            <div className={`rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_6px_0_var(--text)] sm:p-8 ${hasAddress ? 'lg:col-span-5' : 'mx-auto max-w-2xl w-full'}`}>
              <p className="eyebrow">Location &amp; parking</p>
              <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-4xl">Find us</h2>

              {hasAddress ? (
                <div className="mt-5 flex items-start gap-3">
                  <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-coral" />
                  <div>
                    <p className="text-base font-bold text-ink">{business.address}</p>
                    <a
                      className="text-link mt-2 inline-block text-sm font-bold"
                      href={mapDirectionsUrl(business.address)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Get directions
                    </a>
                  </div>
                </div>
              ) : null}

              <p className="mt-4 text-sm leading-relaxed text-muted">
                We&apos;re a few blocks east of Balboa Park, with street parking on Juniper.
              </p>

              {business.phone && telHref ? (
                <p className="mt-5 flex items-center gap-2.5 border-t border-dashed border-line pt-4 text-sm font-bold text-ink">
                  <PhoneIcon className="h-4 w-4 shrink-0 text-accent-ink" />
                  <a className="text-link" href={`tel:${telHref}`}>
                    {business.phone}
                  </a>
                </p>
              ) : null}

              <div className="mt-6">
                <SiteLink href="/contact/" className="button text-sm">
                  Send an appointment enquiry
                </SiteLink>
              </div>
            </div>

            {hasAddress ? (
              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-[2.5rem] border-[3px] border-ink bg-surface p-3 shadow-[0_8px_0_var(--text)]">
                  <span aria-hidden="true" className="absolute top-3 left-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                  <span aria-hidden="true" className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                  <span aria-hidden="true" className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border border-ink bg-brass" />
                  <div className="overflow-hidden rounded-[1.85rem] border-2 border-ink">
                    <GoogleMap
                      address={business.address}
                      title="Map showing the grooming parlour"
                      className="min-h-[22rem]"
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Good to know FAQ as a stack of folded striped towels */}
      <section className="relative overflow-hidden bg-cream-paper">
        <TileTrimBorder />
        <AmbientBubbles position="bottom-left" className="opacity-45" />
        <div className="wrap relative z-10 max-w-3xl py-14 sm:py-20">
          <div className="flex items-center gap-3">
            <TowelIcon className="h-7 w-7 text-coral" />
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 className="font-display-face text-3xl text-ink sm:text-5xl">Good to know</h2>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <details
              open
              className={`towel-faq rounded-2xl border-[2.5px] border-l-[10px] border-ink bg-surface shadow-[0_4px_0_var(--text)] ${FAQ_STRIPE_COLORS[0]}`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display-face text-xl text-ink">
                <span>How long does a groom take?</span>
                <ChevronDownIcon className="towel-chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <div className="border-t border-dashed border-line px-5 py-4 text-sm leading-relaxed text-muted">
                Most washes take 45 to 90 minutes and full grooms take 90 minutes to three hours, depending on coat size and thickness. Every estimate is listed in our{' '}
                <SiteLink href="/grooming/" className="text-link font-bold">
                  price chart
                </SiteLink>
                , and we&apos;ll message you as soon as your dog is ready.
              </div>
            </details>

            <details
              className={`towel-faq rounded-2xl border-[2.5px] border-l-[10px] border-ink bg-surface shadow-[0_4px_0_var(--text)] ${FAQ_STRIPE_COLORS[1]}`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display-face text-xl text-ink">
                <span>Can I stay?</span>
                <ChevronDownIcon className="towel-chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <div className="border-t border-dashed border-line px-5 py-4 text-sm leading-relaxed text-muted">
                You&apos;re very welcome to linger on the sunny front porch for drop-off and a quick chat, though most dogs settle more calmly on the table once their person pops out for coffee and comes back at pick-up.
              </div>
            </details>

            <details
              className={`towel-faq rounded-2xl border-[2.5px] border-l-[10px] border-ink bg-surface shadow-[0_4px_0_var(--text)] ${FAQ_STRIPE_COLORS[2]}`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display-face text-xl text-ink">
                <span>What if my dog is anxious?</span>
                <ChevronDownIcon className="towel-chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <div className="border-t border-dashed border-line px-5 py-4 text-sm leading-relaxed text-muted">
                Tell us in your enquiry message. Because we run one table per groomer with no cage dryers, we can schedule a quieter morning slot, take short breaks and go at your dog&apos;s pace.
              </div>
            </details>

            <details
              className={`towel-faq rounded-2xl border-[2.5px] border-l-[10px] border-ink bg-surface shadow-[0_4px_0_var(--text)] ${FAQ_STRIPE_COLORS[3]}`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display-face text-xl text-ink">
                <span>Do you groom cats?</span>
                <ChevronDownIcon className="towel-chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <div className="border-t border-dashed border-line px-5 py-4 text-sm leading-relaxed text-muted">
                Short-haired cats on quiet Tuesday mornings, by enquiry only.
              </div>
            </details>

            <details
              className={`towel-faq rounded-2xl border-[2.5px] border-l-[10px] border-ink bg-surface shadow-[0_4px_0_var(--text)] ${FAQ_STRIPE_COLORS[4]}`}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display-face text-xl text-ink">
                <span>What if I need to cancel?</span>
                <ChevronDownIcon className="towel-chevron h-5 w-5 shrink-0 transition-transform" />
              </summary>
              <div className="border-t border-dashed border-line px-5 py-4 text-sm leading-relaxed text-muted">
                Let us know by email or phone at least a day ahead so another dog can have the tub.
              </div>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
