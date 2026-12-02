import type { Metadata } from 'next';
import {
  BlueberryIcon,
  CombIcon,
  DryerIcon,
  NailFileIcon,
  PawBalmIcon,
  PawIcon,
  ToothbrushIcon,
} from '../../components/artwork/icons';
import { BoneTag, ClipperCombMotif, PackageTub } from '../../components/artwork/tub-motifs';
import {
  AmbientBubbles,
  BubbleTrail,
  TileTrimBorder,
  WaveSplashBorder,
} from '../../components/artwork/dividers';
import { CtaBand } from '../../components/cta-band';
import { GroomingPriceBoard } from '../../components/grooming-price-board';
import { PageHead } from '../../components/page-head';
import { addOns, formatPrice, packages } from '../../content/grooming';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Grooming & prices',
  description:
    'Full grooming price chart by coat size, what is included in Wash, Tidy and Full Groom packages, plus add-ons and coat-care notes.',
  alternates: { canonical: absoluteUrl('/grooming/') },
};

const TUB_LEVELS: Record<string, 'empty' | 'half' | 'full'> = {
  wash: 'empty',
  tidy: 'half',
  'full-groom': 'full',
};

function AddOnIcon({ id }: { id: string }) {
  const cls = 'h-5 w-5 text-accent-ink';
  switch (id) {
    case 'nail-grind':
      return <NailFileIcon className={cls} />;
    case 'teeth-brush':
      return <ToothbrushIcon className={cls} />;
    case 'blueberry-facial':
      return <BlueberryIcon className={cls} />;
    case 'paw-balm':
      return <PawBalmIcon className={cls} />;
    case 'de-shed':
      return <CombIcon className={cls} />;
    default:
      return <DryerIcon className={cls} />;
  }
}

export default function GroomingPage() {
  return (
    <>
      <PageHead eyebrow="Packages & prices" title="Grooming & prices" motif={<ClipperCombMotif />}>
        <p>
          Clear prices by coat size and honest timing estimates. Pick your dog&apos;s weight tier below to highlight its column in the chart.
        </p>
      </PageHead>

      {/* Interactive height-chart size selector + tiled-wall price chart */}
      <section className="bg-tile-wall py-12 sm:py-16">
        <div className="wrap">
          <GroomingPriceBoard />
        </div>
      </section>

      {/* What's in each package — three enamel tubs */}
      <section className="relative overflow-hidden bg-cream-paper">
        <WaveSplashBorder topFill="var(--tile)" bottomFill="var(--bg)" />
        <AmbientBubbles position="top-right" className="opacity-45" />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Every step listed</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-5xl">
              What&apos;s in each package
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex flex-col rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]"
              >
                <div className="flex justify-center border-b-2 border-dashed border-line pb-4">
                  <PackageTub level={TUB_LEVELS[pkg.id] ?? 'half'} className="h-28 w-44" />
                </div>
                <h3 className="font-display-face mt-5 text-2xl text-ink sm:text-3xl">{pkg.name}</h3>
                <p className="mt-2 text-sm text-muted">{pkg.summary}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-ink">
                  {pkg.includes.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <PawIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons as bone-shaped hang tags on a wooden peg rail */}
      <section className="relative overflow-hidden bg-towel-stripe">
        <TileTrimBorder />
        <AmbientBubbles position="bottom-left" className="opacity-40" />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Extras</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-5xl">Add-ons</h2>
            <p className="mt-3 text-base text-ink/85">
              Add any extra to a Wash, Tidy or Full Groom — just mention it in your enquiry message.
            </p>
          </div>

          {/* Wooden peg rail */}
          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="h-4 w-full rounded-full border-[2.5px] border-ink bg-wood shadow-[0_3px_0_var(--text)]"
            />
            <ul className="mt-1 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {addOns.map((extra) => (
                <li key={extra.id}>
                  <BoneTag>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <AddOnIcon id={extra.id} />
                        <h3 className="font-display-face text-xl text-ink">{extra.name}</h3>
                      </div>
                      {extra.available ? (
                        <span className="shrink-0 font-display-face text-xl tabular-nums text-accent-ink">
                          {extra.price !== null ? formatPrice(extra.price) : 'Quote'}
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-full border border-ink bg-sun/40 px-2 py-0.5 text-xs font-bold text-ink">
                          Paused for now
                        </span>
                      )}
                    </div>
                    {extra.note ? (
                      <p className="mt-2 text-xs leading-relaxed text-muted">{extra.note}</p>
                    ) : null}
                  </BoneTag>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Coat notes pinned to tiles */}
      <section className="relative overflow-hidden bg-tile-wall">
        <WaveSplashBorder topFill="var(--bg)" bottomFill="var(--tile)" flip />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">How we work</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-5xl">Coat notes</h2>
          </div>
          <BubbleTrail className="my-4" />
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]">
              <span aria-hidden="true" className="mb-3 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-coral" />
              <h3 className="font-display-face text-2xl text-ink">Matted coats</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Matted coats are quoted after a gentle look on the table. Comfort always comes first, so we&apos;ll talk through your options before we start.
              </p>
            </article>
            <article className="rounded-2xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]">
              <span aria-hidden="true" className="mb-3 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-sun" />
              <h3 className="font-display-face text-2xl text-ink">Double coats</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Double coats are never shaved down. Instead we use a warm soak, high-velocity blowout and gentle undercoat rake to keep their coat healthy.
              </p>
            </article>
            <article className="rounded-2xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]">
              <span aria-hidden="true" className="mb-3 block h-3.5 w-3.5 rounded-full border-2 border-ink bg-accent" />
              <h3 className="font-display-face text-2xl text-ink">Finished by hand</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every groom is finished by hand with quiet dryers and scissor work — no cage dryers, and one groomer stays with your dog from tub to bandana.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready to plan your dog's next bath?"
        body="Tell us their breed, rough weight and a few days that suit you. We'll reply with an open tub time."
        action="Send an appointment enquiry"
      />
    </>
  );
}
