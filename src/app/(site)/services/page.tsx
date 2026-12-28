import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { ServiceFeature } from '@/components/ServiceFeature';
import { Steps } from '@/components/Steps';
import { TextGrid } from '@/components/TextGrid';
import { home } from '@/content/home';
import { included, services } from '@/content/services';

export const metadata: Metadata = { title: 'Our AI services', description: home.servicesIntro };

export default function ServicesPage() {
  return (
    <>
      <Hero title="Our AI services" intro={home.servicesIntro} image="partnership" />
      <Section heading="Industries we serve">
        <div className="space-y-20">
          {services.map((service, i) => (
            <ServiceFeature key={service.slug} service={service} reversed={i % 2 === 1} />
          ))}
        </div>
      </Section>
      <Section heading="What every project includes" tinted>
        <TextGrid items={included} />
      </Section>
      <Section heading="How we work">
        <Steps steps={home.steps} />
      </Section>
      <Section heading="Security and responsible AI" intro={home.trust.intro} tinted>
        <TextGrid items={home.trust.items} />
      </Section>
      <ContactBand />
    </>
  );
}
