import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { business, formatTelHref } from '../content/business.ts';
import {
  addOns,
  coatSizes,
  getPriceRange,
  packages,
  validateGroomingData,
} from '../content/grooming.ts';
import { puppyIntros, validatePuppyIntros } from '../content/puppies.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const rootDir = fileURLToPath(new URL('../', import.meta.url));

function collectFiles(dir: string, ext: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...collectFiles(full, ext));
    else if (full.endsWith(ext)) out.push(full);
  }
  return out;
}

test('business content has actionable required fields', () => {
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.equal(formatTelHref('(619) 555-0147'), '+16195550147');
  assert.equal(formatTelHref(''), '');
  assert.ok(business.lastDropOffNote.trim(), 'business.lastDropOffNote: required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.match(
    business.enquiries.introduction,
    /confirmed only when/i,
    'Contact intro must state appointments are confirmed only when the parlour replies',
  );
  assert.ok(business.enquiries.usefulToInclude.length >= 3, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
});

test('grooming packages, coat sizes and add-ons pass all invariants', () => {
  assert.doesNotThrow(() => validateGroomingData(coatSizes, packages, addOns));
  assert.equal(getPriceRange(packages), '$40–$165');
});

test('grooming validation failures name the offending item and field', () => {
  // Duplicate coat-size ID
  assert.throws(
    () => validateGroomingData([coatSizes[0], coatSizes[0]], packages, addOns),
    /coatSizes\[toy\]\.id/,
  );
  // Non-contiguous weight range
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes.map((s) => (s.id === 'small' ? { ...s, weightLbMin: 12 } : s)),
        packages,
        addOns,
      ),
    /coatSizes\[small\]\.weightLbMin/,
  );
  // Last coat size not open-ended
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes.map((s) => (s.id === 'giant' ? { ...s, weightLbMax: 150 } : s)),
        packages,
        addOns,
      ),
    /coatSizes\[giant\]\.weightLbMax/,
  );
  // Unknown size key in prices
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes,
        packages.map((p) =>
          p.id === 'wash'
            ? { ...p, prices: { ...p.prices, colossal: 200 } as typeof p.prices }
            : p,
        ),
        addOns,
      ),
    /packages\[wash\]\.prices\.colossal/,
  );
  // Decreasing price from small to medium
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes,
        packages.map((p) => (p.id === 'wash' ? { ...p, prices: { ...p.prices, medium: 45 } } : p)),
        addOns,
      ),
    /packages\[wash\]\.prices\.medium/,
  );
  // wash > tidy for a size
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes,
        packages.map((p) => (p.id === 'wash' ? { ...p, prices: { ...p.prices, giant: 140 } } : p)),
        addOns,
      ),
    /packages\[wash\]\.prices\.giant/,
  );
  // Fractional price on add-on
  assert.throws(
    () =>
      validateGroomingData(
        coatSizes,
        packages,
        addOns.map((a) => (a.id === 'paw-balm' ? { ...a, price: 6.5 } : a)),
      ),
    /addOns\[paw-balm\]\.price/,
  );
});

test('puppy intros pass validation and name offending items on failure', () => {
  assert.doesNotThrow(() => validatePuppyIntros(puppyIntros));
  assert.throws(
    () =>
      validatePuppyIntros(
        puppyIntros.map((p) => (p.id === 'first-splash' ? { ...p, price: 0 } : p)),
      ),
    /puppyIntros\[first-splash\]\.price/,
  );
});

test('structured data derives LocalBusiness priceRange and offer catalog from grooming content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'LocalBusiness');
  assert.equal(schema.priceRange, getPriceRange(packages));
  assert.equal(schema.hasOfferCatalog?.itemListElement.length, packages.filter((p) => p.available).length);
  const fullGroomOffer = schema.hasOfferCatalog?.itemListElement.find((o) => o.name === 'Full Groom');
  assert.equal(fullGroomOffer?.priceSpecification.minPrice, 75);
  assert.equal(fullGroomOffer?.priceSpecification.maxPrice, 165);
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('visitor-facing copy phrases requests as enquiries rather than instant bookings', () => {
  const files = collectFiles(join(rootDir, 'app'), '.tsx');
  const forbidden = /\b(book now|book an appointment|book a groom|booked|reserved|instant confirmation)\b/i;
  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    const match = source.match(forbidden);
    assert.equal(match, null, `${file}: avoid booking/reservation wording (${match?.[0]})`);
  }
});
