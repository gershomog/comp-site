import Link from 'next/link';
import type { ServicePage } from '@/content/services';
import { Photo } from './Photo';

/** One industry: a photo and a worked example on one side, the explanation and solutions on the other. */
export function ServiceFeature({ service, reversed = false }: { service: ServicePage; reversed?: boolean }) {
  return (
    <article className={`grid gap-10 lg:gap-14 ${reversed ? 'lg:grid-cols-[7fr_5fr]' : 'lg:grid-cols-[5fr_7fr]'}`}>
      <div className={`flex flex-col gap-6 ${reversed ? 'lg:order-last' : ''}`}>
        <Photo image={service.image} sizes="(min-width: 1024px) 28rem, 100vw" className="aspect-3/2 lg:aspect-auto lg:min-h-72 lg:grow" />
        <div className="rounded-md border border-line bg-white p-6">
          <p className="text-sm font-semibold text-accent">Illustrative example</p>
          <h4 className="mt-1 text-lg font-semibold text-ink">{service.example.title}</h4>
          <ol className="mt-4 space-y-2.5">
            {service.example.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span aria-hidden className="w-4 shrink-0 font-semibold text-accent">
                  {i + 1}
                </span>
                {step.title}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div>
        <h3 className="text-2xl sm:text-3xl">{service.title}</h3>
        <p className="mt-4 text-lg">{service.lead}</p>
        <dl className="mt-8 border-t border-control/40">
          {service.solutions.map((solution) => (
            <div key={solution.title} className="border-b border-control/40 py-5">
              <dt className="text-lg font-semibold text-ink">{solution.title}</dt>
              <dd className="mt-1.5">{solution.text}</dd>
            </div>
          ))}
        </dl>
        <Link
          href={`/services/${service.slug}`}
          className="mt-7 inline-block py-1 font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
        >
          More about {service.title}
        </Link>
      </div>
    </article>
  );
}
