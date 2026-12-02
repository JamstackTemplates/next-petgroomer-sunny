import { business, formatTelHref } from '../content/business.ts';
import { getPackageMaxPrice, getPackageMinPrice, getPriceRange, packages } from '../content/grooming.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/**
 * LocalBusiness JSON-LD derived from site.config.json, content/business.ts and content/grooming.ts.
 * Schema.org has no dedicated pet-grooming type, and PetStore implies retail.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const priceRange = getPriceRange(packages);
  const openingHoursSpecification = business.hours
    .filter((entry) => entry.opens && entry.closes)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const offers = packages
    .filter((pkg) => pkg.available)
    .map((pkg) => ({
      '@type': 'Offer',
      name: pkg.name,
      description: pkg.summary,
      priceSpecification: {
        '@type': 'PriceSpecification',
        minPrice: getPackageMinPrice(pkg),
        maxPrice: getPackageMaxPrice(pkg),
        priceCurrency: 'USD',
      },
    }));

  const telephone = formatTelHref(business.phone);

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: site.name,
    description: site.description,
    email: business.email,
    ...(telephone ? { telephone } : {}),
    ...(business.address ? { address: business.address } : {}),
    ...(url ? { url } : {}),
    ...(priceRange ? { priceRange } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(offers.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Dog grooming packages',
            itemListElement: offers,
          },
        }
      : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
