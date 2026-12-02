import type { ReactNode } from 'react';
import { AmbientBubbles, AwningDivider } from './artwork/dividers';

/** Sun-porch towel-stripe page head with ambient soap bubbles and scalloped awning edge. */
export function PageHead({
  eyebrow,
  title,
  motif,
  children,
}: {
  eyebrow?: string;
  title: string;
  motif?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-towel-stripe-sun">
      <AmbientBubbles position="top-right" className="opacity-45" />
      <div className="wrap relative z-10 flex flex-col gap-6 py-10 sm:py-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 className="font-display-face mt-2 text-4xl leading-tight text-ink sm:text-5xl">
            {title}
          </h1>
          {children ? (
            <div className="mt-4 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg">
              {children}
            </div>
          ) : null}
        </div>
        {motif ? <div className="shrink-0 print-hide">{motif}</div> : null}
      </div>
      <AwningDivider variant="coral" height="regular" />
    </section>
  );
}
