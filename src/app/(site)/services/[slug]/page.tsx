import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/Button';
import { ContactBand } from '@/components/ContactBand';
import { PhotoHero } from '@/components/PhotoHero';
import { Section } from '@/components/Section';
import { TextGrid } from '@/components/TextGrid';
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
      <PhotoHero
        title={service.title}
        intro={service.summary}
        image={service.image}
        trail={[{ label: 'Services', href: '/services' }, { label: service.name }]}
      >
        <Button href="/contact" variant="outline">
          Talk to us
        </Button>
      </PhotoHero>
      <Section heading="What we offer">
        <TextGrid items={service.solutions} />
      </Section>
      <Section heading="Security and responsible AI" tinted>
        <PlainList items={service.security} />
      </Section>
      <ContactBand />
    </>
  );
}
