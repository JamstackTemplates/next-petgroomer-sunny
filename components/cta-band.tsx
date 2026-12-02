import type { ReactNode } from 'react';
import { AmbientBubbles, WaveSplashBorder } from './artwork/dividers';
import { SiteLink } from './site-link';

/** Reusable enquiry call-to-action band with bath-wave top border and ambient bubble decor. */
export function CtaBand({
  heading,
  body,
  action,
  topFill = 'var(--tile)',
}: {
  heading: ReactNode;
  body: ReactNode;
  action: ReactNode;
  topFill?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-sun text-sun-ink">
      <WaveSplashBorder topFill={topFill} bottomFill="var(--sun)" />
      <AmbientBubbles position="top-right" className="opacity-35" />
      <div className="wrap relative z-10 flex flex-col items-start justify-between gap-6 py-11 sm:py-14 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="font-display-face text-3xl leading-tight text-sun-ink sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-2 text-base text-sun-ink/90">{body}</p>
        </div>
        <SiteLink href="/contact/" className="button shrink-0 text-base">
          {action}
        </SiteLink>
      </div>
    </section>
  );
}
