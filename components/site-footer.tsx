import { business, formatTelHref } from '../content/business';
import { site } from '../lib/site';
import { TileTrimBorder } from './artwork/dividers';
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from './artwork/icons';
import { FooterTub } from './artwork/tub-motifs';
import { SiteLink } from './site-link';

export function SiteFooter() {
  const telHref = formatTelHref(business.phone);
  const openDays = business.hours.filter((h) => h.opens && h.closes);

  return (
    <footer className="bg-footer-tile text-footer-ink">
      <TileTrimBorder />
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <FooterTub name={site.name} />
          <p className="max-w-xs text-sm text-footer-muted">
            Warm baths, tidy coats and gentle puppy intros in a sunny neighbourhood parlour.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-display-face text-lg text-sun">Visit &amp; contact</h2>
          <ul className="space-y-2.5 text-sm text-footer-ink">
            {business.address ? (
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                <span>{business.address}</span>
              </li>
            ) : null}
            <li className="flex items-start gap-2.5">
              <EnvelopeIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
              <a className="underline decoration-sun/70 underline-offset-4 hover:text-sun" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </li>
            {business.phone && telHref ? (
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                <a className="underline decoration-sun/70 underline-offset-4 hover:text-sun" href={`tel:${telHref}`}>
                  {business.phone}
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        {openDays.length > 0 ? (
          <div className="space-y-3">
            <h2 className="font-display-face text-lg text-sun">Parlour hours</h2>
            <dl className="space-y-1.5 text-sm">
              {business.hours.map((entry) => (
                <div key={entry.day} className="flex justify-between gap-4 border-b border-footer-line/60 pb-1">
                  <dt className="font-semibold text-footer-ink">{entry.day}</dt>
                  <dd className="tabular-nums text-footer-muted">
                    {entry.opens && entry.closes ? `${entry.opens}–${entry.closes}` : 'Closed'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}

        <div className="space-y-3">
          <h2 className="font-display-face text-lg text-sun">Explore</h2>
          <ul className="space-y-2 text-sm font-semibold">
            <li><SiteLink href="/" className="hover:text-sun">Home</SiteLink></li>
            <li><SiteLink href="/grooming/" className="hover:text-sun">Grooming</SiteLink></li>
            <li><SiteLink href="/puppies/" className="hover:text-sun">Puppies</SiteLink></li>
            <li><SiteLink href="/visit/" className="hover:text-sun">Your visit</SiteLink></li>
            <li><SiteLink href="/contact/" className="hover:text-sun">Contact</SiteLink></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-footer-line">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-footer-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{site.name} — Appointments are confirmed by email reply.</p>
          <p>
            Built with{' '}
            <a className="underline hover:text-sun" href="https://jamstacks.net">
              Jamstacks
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
