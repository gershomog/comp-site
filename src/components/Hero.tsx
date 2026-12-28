import type { ReactNode } from 'react';
import type { ImageKey } from '@/content/media';
import { Container } from './Container';
import { Photo } from './Photo';

type Props = { title: string; intro: string; image?: ImageKey; large?: boolean; children?: ReactNode };

export function Hero({ title, intro, image, large = false, children }: Props) {
  return (
    <section className="border-b border-line bg-tint">
      <Container
        className={`grid items-center gap-10 py-14 lg:gap-16 ${image ? 'lg:grid-cols-2' : ''} ${large ? 'sm:py-24' : 'sm:py-16'}`}
      >
        <div>
          <h1 className={`text-4xl leading-tight ${large ? 'sm:text-5xl sm:leading-[1.12]' : 'sm:text-[2.75rem]'}`}>{title}</h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl sm:leading-relaxed">{intro}</p>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && <Photo image={image} preload sizes="(min-width: 1024px) 34rem, 100vw" className="aspect-4/3" />}
      </Container>
    </section>
  );
}
