/** Where a piece of content stands. `npm run check:launch` lists everything not yet confirmed. */
export type ReviewStatus = 'placeholder' | 'unconfirmed' | 'confirmed';

export type SiteConfig = {
  name: string;
  /** Put the file in public/ and give its path here. While null, the name is shown as text. */
  logo: { src: string; width: number; height: number } | null;
  /** Used for buttons and links. Must be a 6-digit hex color dark enough to sit behind white text. */
  accent: string;
  tagline: string;
  contact: { email: string; phone: string; address: string };
  social: { label: string; url: string }[];
  status: ReviewStatus;
};

/** Change the company name, logo, color and contact details here. Nothing else needs editing. */
export const site: SiteConfig = {
  name: 'wealtogether',
  logo: { src: '/images/logo-header.png', width: 759, height: 107 },
  accent: '#0018a0',
  tagline: 'AI solutions for technology partners in finance and insurance.',
  contact: {
    email: 'contact@wealtogether.com',
    phone: '',
    address: '',
  },
  social: [],
  // Covers the contact details above: phone and address are still empty. The name, logo and email are final.
  status: 'unconfirmed',
};
