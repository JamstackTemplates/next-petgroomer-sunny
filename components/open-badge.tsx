'use client';
import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/**
 * Enamel-tag open/closed badge.
 * Static/no-JS output stays neutral ("See today's hours"); the browser computes the status
 * in the parlour's configured IANA time zone and refreshes every minute.
 */
export function OpenBadge({
  hours,
  className = '',
}: {
  hours: readonly OpeningHours[];
  className?: string;
}) {
  const [label, setLabel] = useState("See today's hours");

  useEffect(() => {
    if (!hours.length) return;
    const update = () => {
      const next = openingLabel(hours, site.timeZone);
      setLabel(next === 'See opening hours' ? "See today's hours" : next);
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);

  if (!hours.length) return null;

  const isOpen = label.startsWith('Open now');
  const isClosed = label.startsWith('Closed');
  const dotClass = isOpen ? 'bg-accent' : isClosed ? 'bg-coral' : 'bg-sun';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 border-ink bg-surface px-3.5 py-1.5 text-sm font-bold text-ink shadow-[0_2px_0_var(--text)] ${className}`}
    >
      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full border border-ink ${dotClass}`} />
      <span>{label}</span>
    </span>
  );
}
