import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { IndustryCard } from '@/components/IndustryCard';
import { PhotoHero } from '@/components/PhotoHero';
import { Section } from '@/components/Section';
import { ServiceGrid } from '@/components/ServiceGrid';
import { Steps } from '@/components/Steps';
import { home } from '@/content/home';
import { services } from '@/content/services';

export const metadata: Metadata = { title: 'Our AI services', description: home.servicesIntro };

export default function ServicesPage() {
  return (
    <>
      <PhotoHero title="Our AI services" intro={home.servicesIntro} image="partnership" trail={[{ label: 'Services' }]} />
      <Section heading="What we do">
        <ServiceGrid />
      </Section>
      <Section id="industries" heading="Industries we serve" tinted>
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <IndustryCard key={service.slug} service={service} />
          ))}
        </div>
      </Section>
      <Section id="how-we-work" heading="How we work">
        <Steps steps={home.steps} />
      </Section>
      <ContactBand />
    </>
  );
}
