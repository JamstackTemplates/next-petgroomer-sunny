import type { Metadata } from 'next';
import { ClockIcon, EnvelopeIcon, PawIcon, PhoneIcon } from '../../components/artwork/icons';
import { CopyEmail } from '../../components/copy-email';
import { HoursTable } from '../../components/hours-table';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { business, formatTelHref } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: business.enquiries.introduction,
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  const telHref = formatTelHref(business.phone);

  return (
    <>
      <PageHead eyebrow="Enquiries" title={business.enquiries.title}>
        <p>{business.enquiries.introduction}</p>
      </PageHead>

      <section className="bg-cream-paper py-12 sm:py-16">
        <div className="wrap grid items-start gap-10 lg:grid-cols-12">
          {/* Left column (appears before the form on 390px mobile so email is immediately visible) */}
          <aside aria-label="Contact details and message guide" className="space-y-6 lg:col-span-5">
            {/* Email & optional phone card */}
            <div className="rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]">
              <div className="flex items-center gap-2.5">
                <EnvelopeIcon className="h-5 w-5 text-accent-ink" />
                <h2 className="font-display-face text-2xl text-ink">Email us directly</h2>
              </div>
              <p className="mt-3">
                <a className="text-link break-all text-base font-bold" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <CopyEmail email={business.email} />
              </div>

              {business.phone && telHref ? (
                <div className="mt-5 border-t border-dashed border-line pt-4">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-ink">
                    <PhoneIcon className="h-4 w-4 shrink-0 text-coral" />
                    <a className="text-link" href={`tel:${telHref}`}>
                      {business.phone}
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            {/* "Useful to include in your message" styled as a laundry ticket */}
            <div className="relative rounded-2xl border-[2.5px] border-ink bg-surface p-6 pt-7 shadow-[0_5px_0_var(--text)]">
              <span aria-hidden="true" className="ticket-notch-left" />
              <span aria-hidden="true" className="ticket-notch-right" />
              <div aria-hidden="true" className="mx-auto mb-3 h-3.5 w-3.5 rounded-full border-2 border-ink bg-bg ring-2 ring-brass/60" />
              <div aria-hidden="true" className="mb-4 border-t-2 border-dashed border-line" />
              <h2 className="font-display-face text-2xl text-ink">Useful to include in your message</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {business.enquiries.usefulToInclude.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <PawIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compact hours card */}
            {business.hours.length > 0 ? (
              <div className="rounded-3xl border-[2.5px] border-ink bg-surface p-6 shadow-[0_5px_0_var(--text)]">
                <div className="mb-3 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-muted">
                  <ClockIcon className="h-4 w-4 text-accent-ink" />
                  <span>Parlour hours</span>
                </div>
                <HoursTable hours={business.hours} note={business.lastDropOffNote} compact />
              </div>
            ) : null}
          </aside>

          {/* Right column: hosted Jamstacks support form on a tiled surface panel */}
          <section
            aria-label="Appointment enquiry form"
            className="rounded-3xl border-[2.5px] border-ink bg-tile-surface p-6 shadow-[0_6px_0_var(--text)] sm:p-8 lg:col-span-7"
          >
            {hosted ? (
              <JamstacksSupportForm
                siteId={site.jamstacksSite}
                embedUrl={site.jamstacksEmbedUrl}
                email={business.email}
              />
            ) : (
              <div className="rounded-2xl border-2 border-ink bg-surface p-6">
                <h2 className="font-display-face text-2xl text-ink">Write to us by email</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  The online enquiry form is not connected on this preview. Send your message straight to{' '}
                  <a className="text-link font-bold" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>{' '}
                  and we&apos;ll reply with an open tub time.
                </p>
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}
