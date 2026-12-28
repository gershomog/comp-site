import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { PhotoHero } from '@/components/PhotoHero';
import { site } from '@/config/site';
import { privacy } from '@/content/privacy';

export const metadata: Metadata = { title: 'Privacy policy', description: privacy.intro };

export default function PrivacyPage() {
  return (
    <>
      <PhotoHero title="Privacy policy" intro={privacy.intro} image="office" trail={[{ label: 'Privacy policy' }]} />
      <Container className="py-14 sm:py-20">
        <div className="max-w-3xl">
          {privacy.sections.map((section) => (
            <section key={section.title} className="mt-10 first:mt-0">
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
    </>
  );
}
