import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { PhotoHero } from '@/components/PhotoHero';
import { PhotoGrid } from '@/components/PhotoGrid';
import { Section } from '@/components/Section';
import { TextGrid } from '@/components/TextGrid';
import { VideoSection } from '@/components/VideoSection';
import { about } from '@/content/about';

export const metadata: Metadata = { title: 'About us', description: about.intro };

export default function AboutPage() {
  return (
    <>
      <PhotoHero title="About us" intro={about.intro} image="office" trail={[{ label: 'About' }]} />
      <Section id="our-story" eyebrow="Who we are" heading="Our story">
        <div className="max-w-3xl space-y-5 text-lg">
          {about.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
      <Section id="what-we-value" heading="What we value" tinted>
        <TextGrid items={about.values} />
      </Section>
      <VideoSection />
      <Section id="our-team" heading="Our team at work">
        <PhotoGrid images={['teamAroundLaptop', 'planningSession', 'developers']} />
      </Section>
      <ContactBand />
    </>
  );
}
