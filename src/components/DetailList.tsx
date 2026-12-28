import type { ReactNode } from 'react';

/** Label and value pairs. Skips anything left empty. */
export function DetailList({ items }: { items: [label: string, value: ReactNode][] }) {
  return (
    <dl className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
      {items
        .filter(([, value]) => value)
        .map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="font-medium text-ink">{label}</dt>
            <dd className="whitespace-pre-line wrap-anywhere">{value}</dd>
          </div>
        ))}
    </dl>
  );
}
