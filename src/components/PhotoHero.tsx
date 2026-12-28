import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { images, type ImageKey } from '@/content/media';
import { Container } from './Container';

type Props = {
  title: string;
  intro: string;
  image: ImageKey;
  /** screen: fills the first screen (home). medium: left aligned. banner: short and centered. */
  size?: 'screen' | 'medium' | 'banner';
  eyebrow?: string;
  /** Pages above and including this one, after Home. The last one is the current page. */
  trail?: { label: string; href?: string }[];
  children?: ReactNode;
};

const styles = {
  screen: {
    section: 'min-h-[36rem] md:min-h-[min(100svh,54rem)]',
    shade: 'bg-hero/45',
    image: 'object-right',
    title: 'max-w-3xl sm:text-5xl sm:leading-[1.12] lg:text-6xl lg:leading-[1.1]',
  },
  medium: { section: 'md:min-h-[38rem]', shade: 'bg-hero/65', image: '', title: 'max-w-3xl sm:text-5xl lg:text-6xl' },
  banner: { section: 'md:min-h-[27rem]', shade: 'bg-hero/75', image: '', title: 'mx-auto max-w-4xl sm:text-5xl' },
};

/** Opening picture of every page. On wide screens it starts underneath the menu. */
export function PhotoHero({ title, intro, image, size = 'banner', eyebrow, trail, children }: Props) {
  const style = styles[size];
  const centered = size === 'banner';
  return (
    <section
      className={`relative isolate flex items-center bg-hero text-white md:-mt-[calc(4.5rem+1px)] md:pt-18 ${style.section}`}
    >
      <Image src={images[image].src} alt="" fill preload sizes="100vw" className={`-z-10 object-cover ${style.image}`} />
      {/* These darken the picture so white text is always readable. */}
      <div className={`absolute inset-0 -z-10 ${style.shade}`} />
      {!centered && <div className="absolute inset-0 -z-10 bg-linear-to-r from-hero/90 via-hero/55 to-transparent" />}
      <Container className={`w-full ${centered ? 'py-14 text-center' : 'py-16 sm:py-20'}`}>
        {eyebrow && <p className="mb-4 text-sm font-bold tracking-wider uppercase">{eyebrow}</p>}
        <h1 className={`text-4xl leading-tight text-white ${style.title}`}>{title}</h1>
        <p className={`mt-6 text-lg sm:text-xl sm:leading-relaxed ${centered ? 'mx-auto max-w-2xl' : 'max-w-xl'}`}>{intro}</p>
        {children && <div className={`mt-8 flex flex-wrap gap-4 ${centered ? 'justify-center' : ''}`}>{children}</div>}
        {trail && (
          <nav aria-label="Breadcrumb" className="mt-8 text-sm font-semibold">
            <ol className={`flex flex-wrap items-center gap-y-1 ${centered ? 'justify-center' : ''}`}>
              {[{ label: 'Home', href: '/' }, ...trail].map(({ label, href }, i) => (
                <li key={label} className="flex items-center">
                  {i > 0 && <span aria-hidden className="mx-3 h-px w-5 bg-white/70" />}
                  {href ? (
                    <Link href={href} className="py-1 underline-offset-4 hover:underline focus-visible:outline-white">
                      {label}
                    </Link>
                  ) : (
                    <span aria-current="page">{label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </Container>
    </section>
  );
}
