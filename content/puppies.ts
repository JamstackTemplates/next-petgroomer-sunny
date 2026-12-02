/**
 * Gentle puppy introduction visits, ordered from youngest to oldest.
 * Set `available: false` to show "Paused for now" instead of the price.
 */

export interface PuppyIntro {
  /** URL-safe, unique identifier. */
  id: string;
  /** Display name of the intro visit. */
  name: string;
  /** Plain-text age guidance, e.g. "10–16 weeks". */
  ageRange: string;
  /** Typical visit length in minutes. */
  minutes: number;
  /** Whole US dollar price. */
  price: number;
  /** Gentle steps covered during the visit. */
  includes: readonly string[];
  /** Set to false to show "Paused for now" instead of the price. */
  available: boolean;
}

export const puppyIntros: readonly PuppyIntro[] = [
  {
    id: 'first-splash',
    name: 'First Splash',
    ageRange: '10–16 weeks',
    minutes: 30,
    price: 35,
    includes: [
      'A shallow warm bath',
      'Towel dry and a quiet dryer hello',
      'Lots of praise',
    ],
    available: true,
  },
  {
    id: 'brush-and-biscuit',
    name: 'Brush & Biscuit',
    ageRange: '16 weeks to 6 months',
    minutes: 45,
    price: 50,
    includes: [
      'Bath and blow-dry',
      'A gentle brush-out',
      'Nail tap and trim',
      'Clipper buzz near the paws',
    ],
    available: true,
  },
  {
    id: 'first-little-tidy',
    name: 'First Little Tidy',
    ageRange: '5 to 8 months',
    minutes: 60,
    price: 65,
    includes: [
      'Bath and blow-dry',
      'Face, feet and sanitary tidy',
      'A first look at the table',
    ],
    available: true,
  },
];

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validatePuppyIntros(list: readonly PuppyIntro[] = puppyIntros): void {
  if (!list.length) throw new Error('puppyIntros: at least one intro visit is required');
  const ids = new Set<string>();
  for (const intro of list) {
    if (!URL_SAFE_ID.test(intro.id)) throw new Error(`puppyIntros[${intro.id}].id: must be URL-safe lowercase`);
    if (ids.has(intro.id)) throw new Error(`puppyIntros[${intro.id}].id: duplicate ID`);
    ids.add(intro.id);
    if (!intro.name.trim()) throw new Error(`puppyIntros[${intro.id}].name: required`);
    if (!intro.ageRange.trim()) throw new Error(`puppyIntros[${intro.id}].ageRange: required`);
    if (!Number.isInteger(intro.minutes) || intro.minutes <= 0) {
      throw new Error(`puppyIntros[${intro.id}].minutes: must be a positive whole number`);
    }
    if (!Number.isInteger(intro.price) || intro.price <= 0) {
      throw new Error(`puppyIntros[${intro.id}].price: must be a positive whole dollar amount`);
    }
    if (!intro.includes.length) throw new Error(`puppyIntros[${intro.id}].includes: must list at least one item`);
  }
}
