import type { Metadata } from 'next';
import { FormResultPage } from '@/components/FormResultPage';
import { APPLICATION_THANKS } from '@/lib/form-options';

type Props = { params: Promise<{ result: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ result: 'sent' }, { result: 'error' }];
}

export const metadata: Metadata = { title: 'Careers', robots: { index: false } };

export default async function ApplicationResultPage({ params }: Props) {
  const { result } = await params;
  return (
    <FormResultPage
      sent={result === 'sent'}
      thanks={APPLICATION_THANKS}
      image="teamAtScreen"
      form={{ label: 'Back to the application form', href: '/careers#apply' }}
    />
  );
}
