import type { Metadata } from 'next';
import { FormResultPage } from '@/components/FormResultPage';
import { MESSAGE_THANKS } from '@/lib/form-options';

type Props = { params: Promise<{ result: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ result: 'sent' }, { result: 'error' }];
}

export const metadata: Metadata = { title: 'Contact', robots: { index: false } };

export default async function ContactResultPage({ params }: Props) {
  const { result } = await params;
  return (
    <FormResultPage
      sent={result === 'sent'}
      thanks={MESSAGE_THANKS}
      image="clientMeeting"
      form={{ label: 'Back to the contact form', href: '/contact' }}
    />
  );
}
