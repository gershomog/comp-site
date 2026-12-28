import { Button } from '@/components/Button';
import { CompanyVideo } from '@/components/CompanyVideo';
import { ContactBand } from '@/components/ContactBand';
import { Container } from '@/components/Container';
import { Hero } from '@/components/Hero';
import { Photo } from '@/components/Photo';
import { PhotoGrid } from '@/components/PhotoGrid';
import { SampleLabel } from '@/components/SampleLabel';
import { Section } from '@/components/Section';
import { ServiceFeature } from '@/components/ServiceFeature';
import { Steps } from '@/components/Steps';
import { Testimonials } from '@/components/Testimonials';
import { TextGrid } from '@/components/TextGrid';
import { home } from '@/content/home';
import { companyVideo } from '@/content/media';
import { services } from '@/content/services';

export default function HomePage() {
  return (
    <>
      <Hero title={home.title} intro={home.intro} image="clientMeeting" large>
        <Button href="/services">Our services</Button>
        <Button href="/careers" variant="secondary">
          Careers
        </Button>
      </Hero>

      <Section heading="Who we help" intro={home.audience.intro}>
        <TextGrid items={home.audience.items} columns={3} />
      </Section>

      <Section heading="Our AI services" intro={home.servicesIntro} tinted>
        <div className="space-y-20">
          {services.map((service, i) => (
            <ServiceFeature key={service.slug} service={service} reversed={i % 2 === 1} />
          ))}
        </div>
      </Section>

      <Section heading="How we work">
        <Steps steps={home.steps} />
      </Section>

      <Section heading="Security and responsible AI" intro={home.trust.intro} tinted>
        <TextGrid items={home.trust.items} />
      </Section>

      <Section heading="Inside our company" intro={home.insideIntro}>
        <div className="mb-5">
          <CompanyVideo />
          {companyVideo.status !== 'confirmed' && <SampleLabel text="Sample video" className="mt-4" />}
        </div>
        <PhotoGrid images={['teamAtScreen', 'developers', 'planningSession']} />
      </Section>

      <Section heading="What people say" tinted>
        <Testimonials />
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
