import Link from 'next/link';
import type { ReactNode } from 'react';

type Row = { id: number; href: string; name: string; cells: ReactNode[] };

/** First column links to the details. Scrolls sideways on narrow screens. */
export function AdminTable({ headings, rows, empty }: { headings: string[]; rows: Row[]; empty: string }) {
  if (rows.length === 0) return <p>{empty}</p>;
  return (
    <div className="overflow-x-auto rounded-md border border-line" tabIndex={0} role="region" aria-label="List">
      <table className="w-full min-w-xl text-left">
        <thead className="bg-tint text-sm text-ink">
          <tr>
            {headings.map((heading) => (
              <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-line align-top">
              <td className="px-4 py-3 wrap-anywhere">
                <Link href={row.href} className="font-semibold text-accent underline underline-offset-4">
                  {row.name}
                </Link>
              </td>
              {row.cells.map((cell, i) => (
                <td key={i} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
