# Bramble & Suds Grooming

A sunny neighbourhood dog grooming parlour website built with Next.js static export and Tailwind CSS v4. Shows Wash, Tidy and Full Groom packages priced by coat size, gentle puppy introductions, opening hours, directions and an appointment enquiry page.

## Local development

Requires Node 24 or later and npm.

```sh
npm ci
npm run dev
```

To run the full test suite, typecheck and static export:

```sh
npm run check
npm start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home page: bath-porch hero, coat-size height chart, laundry-ticket packages, puppy intro teaser, four-step guide, Find us + LocalBusiness JSON-LD |
| `/grooming/` | Interactive coat-size height chart selector, full price & duration chart, package breakdowns, bone-tag add-ons and coat notes |
| `/puppies/` | Gentle puppy introduction growth ladder and first-visit checklist |
| `/visit/` | Parlour hours, open-now badge, map, parking notes and folded-towel FAQ |
| `/contact/` | Appointment enquiry page with always-visible email, message guide and optional hosted Jamstacks support form |
| `/404.html` | Friendly static error page |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Business display name (`name`), meta description (`description`), custom domain (`domain`), IANA `timeZone` (`America/Los_Angeles`) and Jamstacks form ID (`jamstacks.siteId`) |
| `content/business.ts` | Email, phone (blank hides it), street address (blank hides map & address), 7-day opening hours, last drop-off note and Contact page enquiry copy |
| `content/grooming.ts` | Coat sizes (`coatSizes`), package prices & durations (`packages[].prices`, `packages[].minutes`), package availability (`available`) and add-ons (`addOns`) |
| `content/puppies.ts` | Puppy intro visits (`puppyIntros`), ages, durations, prices and availability |
| `app/page.tsx`, `app/grooming/page.tsx`, `app/puppies/page.tsx`, `app/visit/page.tsx`, `app/contact/page.tsx` | Page-specific headings, prose, FAQ answers and calls to action |
| `app/tailwind.input.css` | Morning-porch (light) and evening-bath-house (dark) colour tokens, textures and motion rules |
| `lib/structured-data.ts` | `LocalBusiness` JSON-LD derived from `site.config.json`, `content/business.ts` and `content/grooming.ts` |
| `app/sitemap.ts` | Public routes included in `sitemap.xml` |

### Most frequent owner edits

- **Change a grooming price:** edit the whole-dollar number in `content/grooming.ts` under `packages[].prices` (for example, changing Medium Full Groom from `110` to `115`). The Grooming chart, Home "from" prices, `LocalBusiness` structured data and tests all update automatically.
- **Pause a package, add-on or puppy intro:** set `available: false` on that item in `content/grooming.ts` or `content/puppies.ts` to show `"Paused for now"` without a price.
- **Update opening hours or contact details:** edit `content/business.ts`. Leave `phone` blank to hide the phone link and icon; leave `address` blank to hide the map and address lines.
- **Rename the parlour:** change `name` in `site.config.json`. The header wordmark, footer brass plate, page titles, metadata and structured data all read from there.

## Fonts and appearance

Self-hosted via npm (both licensed under the SIL Open Font License 1.1):
- Display: **Bagel Fat One** (`@fontsource/bagel-fat-one`)
- Body & tabular numerals: **Figtree** (`@fontsource-variable/figtree`)

Light ("morning porch") and dark ("evening bath house") themes are wired through CSS tokens in `app/tailwind.input.css` and the `jamstacks` theme provider and toggle. All illustrations are inline SVG components using those tokens, and animations respect `prefers-reduced-motion`.

## Contact form and public configuration

When `jamstacks.siteId` (or the `JAMSTACKS_SITE` build variable) is configured, `/contact/` renders one `<jamstacks-support-form>` host and loads `{cdn}/sites/{siteId}/embed.js`. Without a site ID, `/contact/` renders no script or embed host and directs visitors to the always-visible public email address. All requests are framed as enquiries confirmed only when the parlour replies.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains `site.config.json`, absent ID shows email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding `site.config.json` `domain` |
| `SITE_TIME_ZONE` | IANA zone overriding `site.config.json` `timeZone` |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

## Checks and deployment

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

GitHub Pages deployment is handled by `.github/workflows/pages.yml` using static export (`out/`). The `jamstacks/` directory contains optional gallery publishing metadata and can be removed in customer repositories without affecting builds, tests or Pages deployment.
