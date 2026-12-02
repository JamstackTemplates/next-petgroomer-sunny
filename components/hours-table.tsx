import type { ParlourHours } from '../content/business';

export function HoursTable({
  hours,
  note,
  compact = false,
}: {
  hours: readonly ParlourHours[];
  note?: string;
  compact?: boolean;
}) {
  if (!hours.length) return null;

  return (
    <div>
      <dl className={compact ? 'space-y-1.5 text-sm' : 'space-y-2.5 text-base'}>
        {hours.map((entry) => {
          const isOpenDay = Boolean(entry.opens && entry.closes);
          return (
            <div
              key={entry.day}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-line pb-2 last:border-b-0 last:pb-0"
            >
              <dt className="font-bold text-ink">{entry.day}</dt>
              <dd className="flex items-center gap-2 tabular-nums">
                {isOpenDay ? (
                  <>
                    <span className="font-semibold text-ink">
                      {entry.opens}–{entry.closes}
                    </span>
                    {entry.note ? (
                      <span className="rounded-full border border-ink/40 bg-sun/40 px-2 py-0.5 text-xs font-bold text-ink">
                        {entry.note}
                      </span>
                    ) : null}
                  </>
                ) : (
                  <span className="text-muted">Closed</span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
      {note ? <p className="mt-4 text-sm font-medium text-muted">{note}</p> : null}
    </div>
  );
}
