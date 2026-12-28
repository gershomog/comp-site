import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/Button';
import { ContactBand } from '@/components/ContactBand';
import { Container } from '@/components/Container';
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { SolutionDetails } from '@/components/SolutionDetails';
import { Steps } from '@/components/Steps';
import { services } from '@/content/services';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return { title: service?.title, description: service?.summary };
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-3xl divide-y divide-line border-y border-line text-lg text-ink">
      {items.map((item) => (
        <li key={item} className="py-4">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <Hero title={service.title} intro={service.summary} image={service.image}>
        <Button href="/contact">Talk to us</Button>
      </Hero>
      <Section heading="Problems we help solve">
        <PlainList items={service.problems} />
      </Section>
      <Section heading="Example solutions" tinted>
        <SolutionDetails solutions={service.solutions} />
      </Section>
      <section className="py-16 sm:py-20">
        <Container>
          <p className="font-semibold text-accent">Illustrative example</p>
          <h2 className="mt-1 text-3xl sm:text-4xl">{service.example.title}</h2>
          <div className="mt-10">
            <Steps steps={service.example.steps} />
          </div>
        </Container>
      </section>
      <Section heading="How an engagement works" tinted>
        <Steps steps={service.steps} />
      </Section>
      <Section heading="Security and responsible AI">
        <PlainList items={service.security} />
      </Section>
      <ContactBand />
    </>
  );
}
