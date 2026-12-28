import { testimonials, type Testimonial } from '@/content/testimonials';
import { SampleLabel } from './SampleLabel';

export function Testimonials({ audience }: { audience?: Testimonial['audience'] }) {
  const shown = testimonials.filter((t) => !audience || t.audience === audience);
  return (
    <ul className={`grid gap-6 ${shown.length > 2 ? 'lg:grid-cols-3' : shown.length === 2 ? 'lg:grid-cols-2' : 'max-w-2xl'}`}>
      {shown.map((t, i) => (
        <li key={i}>
          <figure className="flex h-full flex-col items-start rounded-md border border-line bg-white p-6 sm:p-8">
            {t.status !== 'confirmed' && <SampleLabel text="Sample testimonial" className="mb-4" />}
            <blockquote className="text-lg text-ink">
              <p>“{t.quote}”</p>
            </blockquote>
            <figcaption className="mt-auto pt-6 text-sm font-medium">{t.attribution}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
