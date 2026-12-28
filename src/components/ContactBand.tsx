import { home } from '@/content/home';
import { Button } from './Button';
import { Container } from './Container';

export function ContactBand() {
  return (
    <section className="bg-linear-to-r from-hero to-accent">
      <Container className="flex flex-col items-start justify-between gap-8 py-14 sm:py-16 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-3xl text-white sm:text-4xl">Talk to us</h2>
          <p className="mt-4 max-w-2xl text-lg text-white">{home.contactText}</p>
        </div>
        <Button href="/contact" variant="secondary" className="shrink-0 focus-visible:outline-white">
          Contact our team
        </Button>
      </Container>
    </section>
  );
}
