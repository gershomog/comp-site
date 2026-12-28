import type { ReactNode } from 'react';
import { Container } from './Container';

type Props = { eyebrow?: string; heading: string; intro?: string; aside?: string; tinted?: boolean; id?: string; children: ReactNode };

export function Section({ eyebrow, heading, intro, aside, tinted = false, id, children }: Props) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tinted ? 'bg-tint' : ''}`}>
      <Container>
        {eyebrow && <p className="mb-3 text-sm font-bold tracking-wider text-accent uppercase">{eyebrow}</p>}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-3xl sm:text-4xl">{heading}</h2>
          {aside && <p className="lg:max-w-56">{aside}</p>}
        </div>
        {intro && <p className="mt-4 max-w-2xl text-lg">{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
