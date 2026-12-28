import Link from 'next/link';
import type { ServicePage } from '@/content/services';
import { Photo } from './Photo';

export function IndustryCard({ service }: { service: ServicePage }) {
  return (
    <article className="overflow-hidden rounded-md border border-line bg-white">
      <Photo image={service.image} sizes="(min-width: 768px) 34rem, 100vw" className="aspect-2/1 rounded-none" />
      <div className="p-7">
        <h3 className="text-2xl">{service.title}</h3>
        <p className="mt-2 mb-5">{service.summary}</p>
        <Link href={`/services/${service.slug}`} className="inline-block py-1 font-semibold text-accent underline underline-offset-4 hover:text-accent-dark">
          Learn more<span className="sr-only"> about {service.title}</span>
        </Link>
      </div>
    </article>
  );
}
