import type { Metadata } from 'next';
import { ContactBand } from '@/components/ContactBand';
import { Hero } from '@/components/Hero';
import { PhotoGrid } from '@/components/PhotoGrid';
import { Section } from '@/components/Section';
import { TextGrid } from '@/components/TextGrid';
import { VideoSection } from '@/components/VideoSection';
import { about } from '@/content/about';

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
      <VideoSection />
      <Section heading="Our team at work">
        <PhotoGrid images={['teamAroundLaptop', 'planningSession', 'developers']} />
      </Section>
      <ContactBand />
    </>
  );
}
