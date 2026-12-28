import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { Container } from '@/components/Container';
import { PhotoHero } from '@/components/PhotoHero';
import { site } from '@/config/site';
import { home } from '@/content/home';

export const metadata: Metadata = { title: 'Contact', description: home.contactText };

type Props = { searchParams: Promise<{ sent?: string; error?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { sent, error } = await searchParams;
  const { email, phone, address } = site.contact;
  return (
    <>
      <PhotoHero title="Talk to us" intro={home.contactText} image="clientMeeting" trail={[{ label: 'Contact' }]} />
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <p className="mb-3 text-sm font-bold tracking-wider text-accent uppercase">Contact the team</p>
          <h2 className="text-3xl sm:text-4xl">Let’s start with your question</h2>
          <p className="mt-4 text-lg">Send us an email or use the form. Someone from our team will reply.</p>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="font-medium text-ink">Email</dt>
              <dd>
                <a href={`mailto:${email}`} className="font-semibold wrap-anywhere text-accent underline underline-offset-4">
                  {email}
                </a>
              </dd>
            </div>
            {phone && (
              <div>
                <dt className="font-medium text-ink">Phone</dt>
                <dd>{phone}</dd>
              </div>
            )}
            {address && (
              <div>
                <dt className="font-medium text-ink">Office</dt>
                <dd className="whitespace-pre-line">{address}</dd>
              </div>
            )}
          </dl>
          <p className="mt-10">
            Looking for a job? Apply on our{' '}
            <Link href="/careers" className="font-semibold text-accent underline underline-offset-4">
              careers page
            </Link>
            .
          </p>
        </div>
        <div>
          <ContactForm sentBefore={sent === '1'} failedBefore={error === '1'} />
          <p className="mt-6 text-sm">
            We use your details only to answer your message. See our{' '}
            <Link href="/privacy" className="text-accent underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
