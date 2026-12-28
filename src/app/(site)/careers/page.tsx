import type { Metadata } from 'next';
import { connection } from 'next/server';
import { ApplicationForm } from '@/components/ApplicationForm';
import { Button } from '@/components/Button';
import { Hero } from '@/components/Hero';
import { PhotoGrid } from '@/components/PhotoGrid';
import { PositionList } from '@/components/PositionList';
import { Section } from '@/components/Section';
import { Testimonials } from '@/components/Testimonials';
import { TextGrid } from '@/components/TextGrid';
import { careers } from '@/content/careers';
import { listOpenPositions } from '@/lib/positions';

export const metadata: Metadata = { title: careers.title, description: careers.intro };

type Props = { searchParams: Promise<{ sent?: string; error?: string }> };

export default async function CareersPage({ searchParams }: Props) {
  await connection();
  const { sent, error } = await searchParams;
  const positions = listOpenPositions();
  return (
    <>
      <Hero title={careers.title} intro={careers.intro} image="teamAtScreen">
        <Button href="#open-positions">See open positions</Button>
      </Hero>
      <Section heading="Why work here">
        <TextGrid items={careers.reasons} columns={3} />
        <div className="mt-12">
          <PhotoGrid images={['planningSession', 'developers', 'teamAroundLaptop']} />
        </div>
      </Section>
      <Section heading="From our team" tinted>
        <Testimonials audience="team" />
      </Section>
      <Section heading="Open positions" id="open-positions">
        <PositionList positions={positions} />
      </Section>
      <Section heading="Apply" intro="Choose a position, or send a general application if none of them fits." id="apply" tinted>
        <ApplicationForm
          positions={positions.map(({ id, title }) => ({ id, title }))}
          sentBefore={sent === '1'}
          failedBefore={error === '1'}
        />
      </Section>
    </>
  );
}
