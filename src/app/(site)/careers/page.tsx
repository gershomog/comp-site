import type { Metadata } from 'next';
import { ApplicationForm } from '@/components/ApplicationForm';
import { Button } from '@/components/Button';
import { PhotoGrid } from '@/components/PhotoGrid';
import { PhotoHero } from '@/components/PhotoHero';
import { PositionList } from '@/components/PositionList';
import { Section } from '@/components/Section';
import { TextGrid } from '@/components/TextGrid';
import { careers } from '@/content/careers';
import { positions } from '@/content/positions';

export const metadata: Metadata = { title: careers.title, description: careers.intro };

export default function CareersPage() {
  return (
    <>
      <PhotoHero
        title={careers.title}
        intro={careers.intro}
        image="teamAtScreen"
        size="medium"
        eyebrow="Join our team"
        trail={[{ label: 'Careers' }]}
      >
        <Button href="#open-positions" variant="secondary" className="focus-visible:outline-white">
          See open positions
        </Button>
        <Button href="#apply" variant="outline">
          Apply now
        </Button>
      </PhotoHero>
      <Section id="why-work-here" heading="Why work here">
        <TextGrid items={careers.reasons} columns={3} />
        <div className="mt-12">
          <PhotoGrid images={['planningSession', 'developers', 'teamAroundLaptop']} />
        </div>
      </Section>
      <Section heading="Open positions" id="open-positions" tinted>
        <PositionList positions={positions} />
      </Section>
      <Section heading="Apply" intro="Choose a position, or send a general application if none of them fits." id="apply" tinted>
        <ApplicationForm positions={positions.map(({ slug, title }) => ({ slug, title }))} />
      </Section>
    </>
  );
}
