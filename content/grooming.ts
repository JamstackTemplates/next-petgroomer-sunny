/**
 * Core grooming packages, coat sizes and add-ons.
 * Owners edit prices in `packages[].prices`, toggle `available`, or adjust add-ons here.
 */

export const COAT_SIZE_IDS = ['toy', 'small', 'medium', 'large', 'giant'] as const;
export type CoatSizeId = (typeof COAT_SIZE_IDS)[number];

export interface CoatSize {
  /** URL-safe, unique identifier used for #size-<id> anchors and price keys. */
  id: CoatSizeId;
  /** Short human label shown on the height chart and price table. */
  label: string;
  /** Lower bound in pounds (inclusive). */
  weightLbMin: number;
  /** Upper bound in pounds (inclusive), or null for the open-ended largest tier. */
  weightLbMax: number | null;
  /** Familiar breed examples to help owners pick a size. */
  example: string;
}

export interface GroomingPackage {
  /** URL-safe, unique identifier. */
  id: string;
  /** Display name of the package. */
  name: string;
  /** One-sentence description. */
  summary: string;
  /** Steps included in the package. */
  includes: readonly string[];
  /** Whole US dollar prices keyed by every coat-size ID. */
  prices: Record<CoatSizeId, number>;
  /** Typical appointment duration in minutes keyed by every coat-size ID. */
  minutes: Record<CoatSizeId, number>;
  /** Set to false to show "Paused for now" instead of prices. */
  available: boolean;
}

export interface GroomingAddOn {
  /** URL-safe, unique identifier. */
  id: string;
  /** Display name on the bone hang tag. */
  name: string;
  /** Whole US dollar price, or null for "Priced after a look". */
  price: number | null;
  /** Optional short note shown beneath the name. */
  note?: string;
  /** Set to false to show "Paused for now" instead of the price. */
  available: boolean;
}

export const coatSizes: readonly CoatSize[] = [
  { id: 'toy', label: 'Toy', weightLbMin: 0, weightLbMax: 10, example: 'Chihuahua, Yorkie' },
  { id: 'small', label: 'Small', weightLbMin: 10, weightLbMax: 25, example: 'Shih Tzu, Westie' },
  { id: 'medium', label: 'Medium', weightLbMin: 25, weightLbMax: 50, example: 'Cocker Spaniel, Border Collie' },
  { id: 'large', label: 'Large', weightLbMin: 50, weightLbMax: 90, example: 'Labrador, Standard Poodle' },
  { id: 'giant', label: 'Giant', weightLbMin: 90, weightLbMax: null, example: 'Newfoundland, Great Dane' },
];

export const packages: readonly GroomingPackage[] = [
  {
    id: 'wash',
    name: 'Wash',
    summary: 'A warm bath, a proper blow-dry and a brush-out.',
    includes: [
      'Warm bath with oatmeal shampoo',
      'Conditioning rinse',
      'Blow-dry and brush-out',
      'Nail trim',
      'Ear clean',
    ],
    prices: { toy: 40, small: 50, medium: 65, large: 80, giant: 100 },
    minutes: { toy: 45, small: 60, medium: 75, large: 90, giant: 120 },
    available: true,
  },
  {
    id: 'tidy',
    name: 'Tidy',
    summary: 'Everything in the wash, plus a neaten where it matters.',
    includes: [
      'Everything in the Wash',
      'Face and eye trim',
      'Paw pads and feet',
      'Sanitary trim',
      'Light shaping',
    ],
    prices: { toy: 55, small: 70, medium: 85, large: 105, giant: 130 },
    minutes: { toy: 60, small: 75, medium: 90, large: 105, giant: 135 },
    available: true,
  },
  {
    id: 'full-groom',
    name: 'Full Groom',
    summary: 'A head-to-tail haircut in the style you choose.',
    includes: [
      'Everything in the Tidy',
      'Full body clip or scissor cut',
      'Breed or custom style',
      'Finishing spritz and a bandana',
    ],
    prices: { toy: 75, small: 90, medium: 110, large: 135, giant: 165 },
    minutes: { toy: 90, small: 105, medium: 120, large: 150, giant: 180 },
    available: true,
  },
];

export const addOns: readonly GroomingAddOn[] = [
  { id: 'nail-grind', name: 'Nail grind and file', price: 12, available: true },
  { id: 'teeth-brush', name: 'Teeth brushing', price: 10, available: true },
  { id: 'blueberry-facial', name: 'Blueberry face wash', price: 8, available: true },
  { id: 'paw-balm', name: 'Paw balm finish', price: 6, available: true },
  { id: 'de-shed', name: 'De-shed treatment', price: 25, note: 'For double coats; adds about 30 minutes.', available: true },
  { id: 'dematting', name: 'Gentle dematting', price: null, note: 'Priced after a look, by the quarter hour.', available: true },
];

export function formatWeightRange(size: CoatSize): string {
  return size.weightLbMax === null ? `${size.weightLbMin}+ lb` : `${size.weightLbMin}–${size.weightLbMax} lb`;
}

export function formatPrice(dollars: number): string {
  return `$${dollars}`;
}

export function getPackageMinPrice(pkg: GroomingPackage): number {
  return Math.min(...coatSizes.map((s) => pkg.prices[s.id]));
}

export function getPackageMaxPrice(pkg: GroomingPackage): number {
  return Math.max(...coatSizes.map((s) => pkg.prices[s.id]));
}

/** Derived priceRange string (e.g. "$40–$165") across all available packages. */
export function getPriceRange(list: readonly GroomingPackage[] = packages): string | undefined {
  const available = list.filter((p) => p.available);
  if (!available.length) return undefined;
  const allPrices = available.flatMap((p) => coatSizes.map((s) => p.prices[s.id]));
  return `$${Math.min(...allPrices)}–$${Math.max(...allPrices)}`;
}

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateGroomingData(
  sizes: readonly CoatSize[] = coatSizes,
  pkgs: readonly GroomingPackage[] = packages,
  extras: readonly GroomingAddOn[] = addOns,
): void {
  if (!sizes.length) throw new Error('coatSizes: at least one coat size is required');
  const sizeIds = new Set<string>();
  for (const size of sizes) {
    if (!URL_SAFE_ID.test(size.id)) throw new Error(`coatSizes[${size.id}].id: must be URL-safe lowercase`);
    if (sizeIds.has(size.id)) throw new Error(`coatSizes[${size.id}].id: duplicate coat-size ID`);
    sizeIds.add(size.id);
  }
  sizes.forEach((size, idx) => {
    if (!size.label.trim()) throw new Error(`coatSizes[${size.id}].label: required`);
    if (!size.example.trim()) throw new Error(`coatSizes[${size.id}].example: required`);
    if (!Number.isFinite(size.weightLbMin) || size.weightLbMin < 0) {
      throw new Error(`coatSizes[${size.id}].weightLbMin: must be >= 0`);
    }
    const isLast = idx === sizes.length - 1;
    if (isLast) {
      if (size.weightLbMax !== null) {
        throw new Error(`coatSizes[${size.id}].weightLbMax: last coat size must be open-ended (null)`);
      }
    } else {
      if (size.weightLbMax === null || size.weightLbMax <= size.weightLbMin) {
        throw new Error(`coatSizes[${size.id}].weightLbMax: must be greater than weightLbMin`);
      }
      const next = sizes[idx + 1];
      if (next.weightLbMin !== size.weightLbMax) {
        throw new Error(
          `coatSizes[${next.id}].weightLbMin: expected ${size.weightLbMax} to be contiguous with ${size.id}`,
        );
      }
    }
  });

  const pkgIds = new Set<string>();
  for (const pkg of pkgs) {
    if (!URL_SAFE_ID.test(pkg.id)) throw new Error(`packages[${pkg.id}].id: must be URL-safe lowercase`);
    if (pkgIds.has(pkg.id)) throw new Error(`packages[${pkg.id}].id: duplicate package ID`);
    pkgIds.add(pkg.id);
    if (!pkg.name.trim()) throw new Error(`packages[${pkg.id}].name: required`);
    if (!pkg.summary.trim()) throw new Error(`packages[${pkg.id}].summary: required`);
    if (!pkg.includes.length) throw new Error(`packages[${pkg.id}].includes: must list at least one item`);

    for (const key of Object.keys(pkg.prices)) {
      if (!sizeIds.has(key)) throw new Error(`packages[${pkg.id}].prices.${key}: unknown coat-size key`);
    }
    for (const key of Object.keys(pkg.minutes)) {
      if (!sizeIds.has(key)) throw new Error(`packages[${pkg.id}].minutes.${key}: unknown coat-size key`);
    }

    let prevPrice = 0;
    let prevMinutes = 0;
    for (const size of sizes) {
      const price = pkg.prices[size.id];
      const mins = pkg.minutes[size.id];
      if (!Number.isInteger(price) || price <= 0) {
        throw new Error(`packages[${pkg.id}].prices.${size.id}: must be a positive whole dollar amount`);
      }
      if (!Number.isInteger(mins) || mins <= 0) {
        throw new Error(`packages[${pkg.id}].minutes.${size.id}: must be a positive whole number of minutes`);
      }
      if (price < prevPrice) {
        throw new Error(`packages[${pkg.id}].prices.${size.id}: price (${price}) must not decrease from previous size (${prevPrice})`);
      }
      if (mins < prevMinutes) {
        throw new Error(`packages[${pkg.id}].minutes.${size.id}: duration (${mins}) must not decrease from previous size (${prevMinutes})`);
      }
      prevPrice = price;
      prevMinutes = mins;
    }
  }

  // Enforce wash <= tidy <= full-groom for every size when all three exist
  const byId = new Map(pkgs.map((p) => [p.id, p]));
  const wash = byId.get('wash');
  const tidy = byId.get('tidy');
  const full = byId.get('full-groom');
  if (wash && tidy && full) {
    for (const size of sizes) {
      if (wash.prices[size.id] > tidy.prices[size.id]) {
        throw new Error(`packages[wash].prices.${size.id}: must be <= tidy (${tidy.prices[size.id]})`);
      }
      if (tidy.prices[size.id] > full.prices[size.id]) {
        throw new Error(`packages[tidy].prices.${size.id}: must be <= full-groom (${full.prices[size.id]})`);
      }
    }
  }

  const addOnIds = new Set<string>();
  for (const extra of extras) {
    if (!URL_SAFE_ID.test(extra.id)) throw new Error(`addOns[${extra.id}].id: must be URL-safe lowercase`);
    if (addOnIds.has(extra.id)) throw new Error(`addOns[${extra.id}].id: duplicate add-on ID`);
    addOnIds.add(extra.id);
    if (!extra.name.trim()) throw new Error(`addOns[${extra.id}].name: required`);
    if (extra.price !== null && (!Number.isInteger(extra.price) || extra.price <= 0)) {
      throw new Error(`addOns[${extra.id}].price: must be a positive whole dollar amount or null`);
    }
  }
}
