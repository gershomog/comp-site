import Image from 'next/image';
import { testimonials, type Testimonial } from '@/content/testimonials';

const labels = { partner: 'Partner testimonial', team: 'Team testimonial' };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

/** Numbered quotes, two to a row on wide screens, separated by thin lines. */
export function Testimonials({ audience }: { audience: Testimonial['audience'] }) {
  const shown = testimonials.filter((t) => t.audience === audience);
  return (
    <ul className={`border-t border-slate-300 ${shown.length > 1 ? 'lg:grid lg:grid-cols-2' : 'max-w-2xl'}`}>
      {shown.map((t, i) => (
        <li
          key={i}
          className={`border-b border-slate-300 py-8 ${shown.length > 1 ? 'lg:odd:border-r lg:odd:pr-12 lg:even:pl-12' : ''}`}
        >
          <figure className="flex h-full flex-col">
            <p className="flex gap-4 text-xs font-semibold tracking-wider uppercase">
              <span aria-hidden className="text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              {labels[t.audience]}
            </p>
            <svg aria-hidden viewBox="0 0 26 18" className="mt-8 w-7 fill-accent">
              <path d="M11 1C5 2 1 6 1 12a5 5 0 1 0 5-5c1-2 3-3 5-4zM25 1c-6 1-10 5-10 11a5 5 0 1 0 5-5c1-2 3-3 5-4z" />
            </svg>
            <blockquote className="mt-5">
              <p className="text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-[1.7rem]">{t.headline}</p>
              <p className="mt-4 text-lg">{t.quote}</p>
            </blockquote>
            <figcaption className="mt-auto flex items-center gap-5 pt-8">
              <span
                aria-hidden
                className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-lg font-semibold text-accent"
              >
                {t.photo ? (
                  <Image src={t.photo} alt="" width={64} height={64} className="size-full object-cover" />
                ) : t.logo ? (
                  <Image src={t.logo} alt="" width={64} height={64} className="size-full object-contain p-2" />
                ) : (
                  initials(t.name)
                )}
              </span>
              <span>
                <span className="block font-semibold text-ink">{t.name}</span>
                <span className="block text-sm">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
