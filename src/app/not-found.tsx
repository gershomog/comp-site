import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { Logo } from '@/components/Logo';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main>
      <Container className="py-10">
        <Logo />
        <h1 className="mt-20 text-4xl">Page not found</h1>
        <p className="mt-4 mb-8 text-lg">This page does not exist or has moved.</p>
        <Button href="/">Go to homepage</Button>
      </Container>
    </main>
  );
}
