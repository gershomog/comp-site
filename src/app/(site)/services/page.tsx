import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { Hero } from '@/components/Hero';
import { IndustryCard } from '@/components/IndustryCard';
import { Section } from '@/components/Section';
import { ServiceGrid } from '@/components/ServiceGrid';
import { Steps } from '@/components/Steps';
import { home } from '@/content/home';
import { services } from '@/content/services';

export const metadata: Metadata = { title: 'Our AI services', description: home.servicesIntro };

export default function ServicesPage() {
  return (
    <>
      <Hero title="Our AI services" intro={home.servicesIntro} image="partnership" />
      <Section heading="What we do">
        <ServiceGrid />
      </Section>
      <Section heading="Industries we serve" tinted>
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <IndustryCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
      <Section heading="How we work">
        <Steps steps={home.steps} />
      </Section>
      <ContactBand />
    </>
  );
}
