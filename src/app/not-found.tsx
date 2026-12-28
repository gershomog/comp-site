import type { Metadata } from 'next';
import { Button } from '@/components/Button';
import { PhotoHero } from '@/components/PhotoHero';
import SiteLayout from './(site)/layout';

export const metadata: Metadata = { title: 'Page not found' };

/** Shown for every address that does not exist. It sits outside the (site) folder, so it adds the menu and footer itself. */
export default function NotFound() {
  return (
    <SiteLayout>
      <PhotoHero
        eyebrow="Error 404"
        title="Page not found"
        intro="This page does not exist or has moved. Check the address, or start again from the homepage."
        image="office"
      >
        <Button href="/" variant="secondary" className="focus-visible:outline-white">
          Go to homepage
        </Button>
        <Button href="/contact" variant="outline">
          Contact us
        </Button>
      </PhotoHero>
    </SiteLayout>
  );
}
