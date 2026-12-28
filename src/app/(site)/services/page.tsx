import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { ServiceCard } from '@/components/ServiceCard';
import { Steps } from '@/components/Steps';
import { TextGrid } from '@/components/TextGrid';
import { home } from '@/content/home';
import { services } from '@/content/services';

export const metadata: Metadata = { title: 'Our AI services', description: home.servicesIntro };

export default function ServicesPage() {
  return (
    <>
      <Hero title="Our AI services" intro={home.servicesIntro} image="partnership" />
      <Section heading="Industries we serve">
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
      <Section heading="How we work" tinted>
        <Steps steps={home.steps} />
      </Section>
      <Section heading="Security and responsible AI" intro={home.trust.intro}>
        <TextGrid items={home.trust.items} />
      </Section>
      <ContactBand />
    </>
  );
}
