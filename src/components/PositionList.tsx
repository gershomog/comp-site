import { careers } from '@/content/careers';
import type { Position } from '@/content/positions';
import { FormattedText } from './FormattedText';
import { OpenLinkedPosition } from './OpenLinkedPosition';

export function PositionList({ positions }: { positions: Position[] }) {
  if (positions.length === 0) return <p className="text-lg">{careers.empty}</p>;
  return (
    <div className="border-t border-line">
      <OpenLinkedPosition />
      {positions.map((p) => (
        <details key={p.slug} id={`job-${p.slug}`} className="group border-b border-line wrap-anywhere">
          <summary className="flex items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span>
              <h3 className="text-xl group-hover:text-accent">{p.title}</h3>
              <span className="mt-1 block">
                {p.department} · {p.location} · {p.jobType}
              </span>
            </span>
            <svg aria-hidden viewBox="0 0 16 10" className="w-4 shrink-0 fill-none stroke-ink stroke-2 transition-transform group-open:rotate-180">
              <path d="M1 1.5l7 7 7-7" />
            </svg>
          </summary>
          <div className="max-w-3xl pb-8">
            <FormattedText text={p.description} />
            <h4 className="mt-6 mb-3 font-semibold text-ink">What we are looking for</h4>
            <FormattedText text={p.requirements} />
            <a
              href="#apply"
              data-apply={p.slug}
              className="mt-8 inline-flex min-h-11 items-center rounded-md bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Apply for this position
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}
