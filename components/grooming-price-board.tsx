'use client';

import { useEffect, useState } from 'react';
import {
  coatSizes,
  formatPrice,
  formatWeightRange,
  packages,
  type CoatSizeId,
} from '../content/grooming';
import { DogSilhouette } from './artwork/height-chart-dogs';

function parseSizeHash(hash: string): CoatSizeId | null {
  const cleaned = hash.replace(/^#/, '');
  if (!cleaned.startsWith('size-')) return null;
  const candidate = cleaned.slice('size-'.length);
  return coatSizes.some((s) => s.id === candidate) ? (candidate as CoatSizeId) : null;
}

/**
 * Interactive coat-size height chart selector paired with the tiled-wall price chart.
 * - Reads `#size-<id>` from the URL hash on mount and on hashchange.
 * - Clicking a size tab updates the URL hash and visibly highlights that column in marigold.
 * - Without JavaScript, all sizes are displayed and each tab is a plain anchor link to `#size-<id>`.
 */
export function GroomingPriceBoard() {
  const [selected, setSelected] = useState<CoatSizeId | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseSizeHash(window.location.hash);
      if (parsed) setSelected(parsed);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  function chooseSize(id: CoatSizeId) {
    setSelected(id);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#size-${id}`);
    }
  }

  return (
    <div className="space-y-8">
      {/* Compact horizontal coat-size height chart tabs */}
      <div
        role="region"
        aria-label="Coat-size selector"
        className="rounded-3xl border-[2.5px] border-ink bg-surface p-4 shadow-[0_5px_0_var(--text)] sm:p-5"
      >
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm font-extrabold tracking-wide uppercase text-muted">
            Pick a coat size to highlight its column
          </p>
          {selected ? (
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                if (typeof window !== 'undefined' && window.history?.replaceState) {
                  window.history.replaceState(null, '', window.location.pathname);
                }
              }}
              className="text-link text-xs font-bold"
            >
              Show all equally
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {coatSizes.map((size) => {
            const isActive = selected === size.id;
            return (
              <a
                key={size.id}
                href={`#size-${size.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  chooseSize(size.id);
                }}
                className={`group flex flex-col items-center rounded-2xl border-2 px-3 py-3 text-center no-underline hover:no-underline ${
                  isActive
                    ? 'border-ink bg-sun text-sun-ink shadow-[0_3px_0_var(--text)]'
                    : 'border-ink/25 bg-bg/70 text-ink hover:border-ink hover:bg-tile/55'
                }`}
              >
                <DogSilhouette sizeId={size.id} active={isActive} className="h-14 w-16" />
                <span className="font-display-face mt-1 text-lg">{size.label}</span>
                <span
                  className={`text-xs font-extrabold tabular-nums ${
                    isActive ? 'text-sun-ink/85' : 'text-muted'
                  }`}
                >
                  {formatWeightRange(size)}
                </span>
                <span
                  className={`mt-0.5 text-[0.72rem] leading-tight ${
                    isActive ? 'text-sun-ink/80' : 'text-muted'
                  }`}
                >
                  {size.example}
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Tiled-wall price chart table */}
      <div className="overflow-x-auto rounded-3xl border-[2.5px] border-ink bg-tile-surface shadow-[0_6px_0_var(--text)]">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b-[2.5px] border-ink bg-tile/75">
              <th
                scope="col"
                className="sticky left-0 z-10 border-r-2 border-ink bg-tile px-4 py-4 font-display-face text-lg text-ink sm:px-5"
              >
                Package
              </th>
              {coatSizes.map((size) => {
                const isActive = selected === size.id;
                return (
                  <th
                    key={size.id}
                    id={`size-${size.id}`}
                    scope="col"
                    className={`border-r border-line px-4 py-4 last:border-r-0 ${
                      isActive ? 'bg-sun text-sun-ink' : 'text-ink'
                    }`}
                  >
                    <span className="font-display-face block text-xl">{size.label}</span>
                    <span
                      className={`block text-xs font-bold tabular-nums ${
                        isActive ? 'text-sun-ink/85' : 'text-muted'
                      }`}
                    >
                      {formatWeightRange(size)}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {packages.map((pkg) => (
              <tr key={pkg.id} className="border-b border-line last:border-b-0">
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r-2 border-ink bg-surface px-4 py-5 align-top sm:px-5"
                >
                  <span className="font-display-face block text-xl text-ink">{pkg.name}</span>
                  <span className="mt-1 block max-w-[13rem] text-xs font-normal leading-snug text-muted">
                    {pkg.summary}
                  </span>
                </th>

                {pkg.available ? (
                  coatSizes.map((size) => {
                    const isActive = selected === size.id;
                    return (
                      <td
                        key={size.id}
                        className={`border-r border-line px-4 py-5 align-middle last:border-r-0 ${
                          isActive ? 'bg-sun/35 font-semibold' : 'bg-surface/85'
                        }`}
                      >
                        <span className="font-display-face block text-2xl tabular-nums text-ink">
                          {formatPrice(pkg.prices[size.id])}
                        </span>
                        <span className="mt-0.5 block text-xs font-semibold tabular-nums text-muted">
                          {pkg.minutes[size.id]} min
                        </span>
                      </td>
                    );
                  })
                ) : (
                  <td
                    colSpan={coatSizes.length}
                    className="bg-surface/85 px-5 py-6 text-center text-sm font-bold text-muted"
                  >
                    Paused for now
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
