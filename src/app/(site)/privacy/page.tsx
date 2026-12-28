import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { SampleLabel } from '@/components/SampleLabel';
import { site } from '@/config/site';
import { privacy } from '@/content/privacy';

export const metadata: Metadata = { title: 'Privacy policy', description: privacy.intro };

export default function PrivacyPage() {
  return (
    <Container className="py-14 sm:py-20">
      <div className="max-w-3xl">
        {privacy.status !== 'confirmed' && <SampleLabel text="Draft: needs legal review" className="mb-4" />}
        <h1 className="text-4xl sm:text-[2.75rem]">Privacy policy</h1>
        <p className="mt-6 text-lg">{privacy.intro}</p>
        {privacy.sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-2xl">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
        <p className="mt-6">
          <a href={`mailto:${site.contact.email}`} className="font-semibold text-accent underline underline-offset-4">
            {site.contact.email}
          </a>
        </p>
      </div>
    </Container>
  );
}
