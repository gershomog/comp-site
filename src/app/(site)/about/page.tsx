import type { Metadata } from 'next';
import { CompanyVideo } from '@/components/CompanyVideo';
import { ContactBand } from '@/components/ContactBand';
import { Hero } from '@/components/Hero';
import { PhotoGrid } from '@/components/PhotoGrid';
import { SampleLabel } from '@/components/SampleLabel';
import { Section } from '@/components/Section';
import { TextGrid } from '@/components/TextGrid';
import { about } from '@/content/about';
import { companyVideo } from '@/content/media';

export const metadata: Metadata = { title: 'About us', description: about.intro };

export default function AboutPage() {
  return (
    <>
      <Hero title="About us" intro={about.intro} image="office" />
      <Section heading="Our story">
        <div className="max-w-3xl space-y-5 text-lg">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section heading="What we value" tinted>
        <TextGrid items={about.values} />
      </Section>
      <Section heading="Our team at work">
        <div className="mb-5">
          <CompanyVideo />
          {companyVideo.status !== 'confirmed' && <SampleLabel text="Sample video" className="mt-4" />}
        </div>
        <PhotoGrid images={['teamAroundLaptop', 'planningSession', 'developers']} />
      </Section>
      <ContactBand />
    </>
  );
}
