'use client';

import { Button } from '@/components/Button';
import { Container } from '@/components/Container';

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <main>
      <Container className="py-24">
        <h1 className="text-4xl">Something went wrong</h1>
        <p className="mt-4 mb-8 text-lg">We could not show this page. Please try again in a moment.</p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={retry}>Try again</Button>
          <Button href="/" variant="secondary">
            Go to homepage
          </Button>
        </div>
      </Container>
    </main>
  );
}
