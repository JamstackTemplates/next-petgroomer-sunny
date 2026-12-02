import type { Metadata } from 'next';
import { AmbientBubbles, TileTrimBorder, WaveSplashBorder } from '../../components/artwork/dividers';
import { PawIcon } from '../../components/artwork/icons';
import { PuppyBubbles } from '../../components/artwork/tub-motifs';
import { CtaBand } from '../../components/cta-band';
import { PageHead } from '../../components/page-head';
import { formatPrice } from '../../content/grooming';
import { puppyIntros } from '../../content/puppies';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Puppy intros',
  description:
    'Gentle, short first visits that introduce puppies to warm water, quiet dryers and clippers before their first full groom.',
  alternates: { canonical: absoluteUrl('/puppies/') },
};

const LADDER_OFFSETS = ['lg:mt-16', 'lg:mt-8', 'lg:mt-0'] as const;

export default function PuppiesPage() {
  return (
    <>
      <PageHead eyebrow="First visits" title="Puppy intros">
        <p>
          Short, cheerful sessions designed to make the tub, dryer and grooming table feel like good news before a puppy ever needs a full haircut.
        </p>
      </PageHead>

      {/* Asymmetric intro beside puppy-and-bubbles illustration */}
      <section className="bg-cream-paper py-12 sm:py-16">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">Gentle start</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-5xl">
              Why start small
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              A puppy&apos;s first visit shouldn&apos;t be a two-hour marathon. By breaking grooming into three short, positive steps, young dogs learn that warm water, gentle brushing and the hum of clippers mean praise and biscuits rather than stress.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-6">
            <PuppyBubbles className="w-72 sm:w-80" />
          </div>
        </div>
      </section>

      {/* Three intro visits as a rising tiled growth ladder */}
      <section className="relative overflow-hidden bg-tile-wall">
        <WaveSplashBorder topFill="var(--bg)" bottomFill="var(--tile)" />
        <AmbientBubbles position="top-right" className="opacity-45" />
        <div className="wrap relative z-10 py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">The growth ladder</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-5xl">
              Three steps to a confident dog
            </h2>
          </div>

          <ol className="mt-10 grid items-start gap-6 lg:grid-cols-3">
            {puppyIntros.map((intro, idx) => (
              <li
                key={intro.id}
                className={`rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_6px_0_var(--text)] ${LADDER_OFFSETS[idx] ?? ''}`}
              >
                <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-line pb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-extrabold text-sun-ink">
                    <PawIcon className="h-4 w-4" />
                    <span>Step {idx + 1}</span>
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    {intro.ageRange}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display-face text-2xl text-ink sm:text-3xl">{intro.name}</h3>
                  {intro.available ? (
                    <div className="text-right">
                      <span className="font-display-face block text-2xl tabular-nums text-accent-ink">
                        {formatPrice(intro.price)}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-muted">
                        {intro.minutes} min
                      </span>
                    </div>
                  ) : (
                    <span className="rounded-full border border-ink bg-sun/40 px-2.5 py-1 text-xs font-bold text-ink">
                      Paused for now
                    </span>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-ink">
                  {intro.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <PawIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Before the first visit checklist on a striped towel band */}
      <section className="relative overflow-hidden bg-towel-stripe">
        <TileTrimBorder />
        <div className="wrap relative z-10 max-w-3xl py-14 sm:py-20">
          <div className="rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_6px_0_var(--text)] sm:p-10">
            <p className="eyebrow">Checklist</p>
            <h2 className="font-display-face mt-2 text-3xl text-ink sm:text-4xl">
              Before the first visit
            </h2>
            <ul className="mt-6 space-y-4 text-base text-ink">
              <li className="flex items-start gap-3">
                <PawIcon className="mt-1 h-5 w-5 shrink-0 text-accent-ink" />
                <span>
                  Vaccinations started — ask your vet if you&apos;re unsure.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PawIcon className="mt-1 h-5 w-5 shrink-0 text-accent-ink" />
                <span>
                  A short walk or garden sniff first so they arrive ready to relax.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PawIcon className="mt-1 h-5 w-5 shrink-0 text-accent-ink" />
                <span>
                  Bring a favourite treat from home so we can reward brave moments.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <PawIcon className="mt-1 h-5 w-5 shrink-0 text-accent-ink" />
                <span>
                  It&apos;s fine if they wriggle — we expect wiggly puppies and go at their speed.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Got a new puppy ready for their first splash?"
        body="Tell us their age, breed and when their vaccinations started, and we'll suggest a quiet morning slot."
        action="Ask about a puppy intro"
        topFill="var(--bg)"
      />
    </>
  );
}
