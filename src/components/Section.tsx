import type { ReactNode } from 'react';
import { Container } from './Container';

type Props = { heading: string; intro?: string; tinted?: boolean; id?: string; children: ReactNode };

export function Section({ heading, intro, tinted = false, id, children }: Props) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${tinted ? 'bg-tint' : ''}`}>
      <Container>
        <h2 className="text-3xl sm:text-4xl">{heading}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg">{intro}</p>}
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
