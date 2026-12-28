import { Button } from '@/components/Button';
import { ContactBand } from '@/components/ContactBand';
import { Container } from '@/components/Container';
import { Photo } from '@/components/Photo';
import { PhotoGrid } from '@/components/PhotoGrid';
import { PhotoHero } from '@/components/PhotoHero';
import { Section } from '@/components/Section';
import { ServiceGrid } from '@/components/ServiceGrid';
import { Steps } from '@/components/Steps';
import { Testimonials } from '@/components/Testimonials';
import { TextGrid } from '@/components/TextGrid';
import { VideoSection } from '@/components/VideoSection';
import { home } from '@/content/home';

export default function HomePage() {
  return (
    <>
      <PhotoHero title={home.title} intro={home.intro} image="officeTower" size="screen">
        <Button href="/services" variant="secondary" className="focus-visible:outline-white">
          Our services
        </Button>
        <Button href="/careers" variant="outline">
          Careers
        </Button>
      </PhotoHero>

      <Section heading="Who we help" intro={home.audience.intro}>
        <TextGrid items={home.audience.items} columns={3} />
      </Section>

      <Section heading="Our AI services" intro={home.servicesIntro} tinted>
        <ServiceGrid />
        <Button href="/services" variant="secondary" className="mt-10">
          View our services
        </Button>
      </Section>

      <Section heading="How we work">
        <Steps steps={home.steps} />
      </Section>

      <Section id="security" heading="Security and responsible AI" intro={home.trust.intro} tinted>
        <TextGrid items={home.trust.items} />
      </Section>

      <VideoSection />

      <Section heading="Inside our company" intro={home.insideIntro}>
        <PhotoGrid images={['teamAtScreen', 'developers', 'planningSession']} />
      </Section>

      <Section id="partners" eyebrow="Partner perspectives" heading="In our partners’ words" aside={home.testimonialsAside} tinted>
        <Testimonials audience="partner" />
      </Section>

      <section className="py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Photo image="teamAroundLaptop" sizes="(min-width: 1024px) 34rem, 100vw" />
          <div>
            <h2 className="text-3xl sm:text-4xl">Careers</h2>
            <p className="mt-4 mb-8 text-lg">{home.careersText}</p>
            <Button href="/careers" variant="secondary">
              Visit our careers page
            </Button>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
