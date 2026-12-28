import Link from 'next/link';
import type { ServicePage } from '@/content/services';
import { Photo } from './Photo';

export function ServiceCard({ service }: { service: ServicePage }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-line bg-white">
      <Photo image={service.image} sizes="(min-width: 768px) 34rem, 100vw" className="aspect-2/1 rounded-none" />
      <div className="flex grow flex-col p-6 sm:p-8">
        <h3 className="text-2xl">{service.title}</h3>
        <p className="mt-3">{service.summary}</p>
        <ul className="mt-5 mb-6 space-y-2 border-t border-line pt-5 text-ink">
          {service.solutions.map((s) => (
            <li key={s.title}>{s.title}</li>
          ))}
        </ul>
        <Link
          href={`/services/${service.slug}`}
          className="mt-auto self-start py-1 font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
        >
          See {service.title}
        </Link>
      </div>
    </article>
  );
}
