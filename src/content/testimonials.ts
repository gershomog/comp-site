import type { ReviewStatus } from '@/config/site';

export type Testimonial = {
  /** Short line shown in bold above the quote. */
  headline: string;
  quote: string;
  name: string;
  /** Job title and company, for example "Chief Operations Officer, Example Bank". */
  role: string;
  /** Optional company logo in public/images. Without one, initials are shown. */
  logo?: string;
  /** Optional headshot in public/images. */
  photo?: string;
  audience: 'partner' | 'team';
  status: ReviewStatus;
};

/** Use real quotes about this company only, with the person's permission, then set status to 'confirmed'. */
export const testimonials: Testimonial[] = [
  {
    headline: 'Transforming the way we deliver financial advice.',
    quote:
      "Wealtogether's AI-powered solutions have helped our advisors better understand client needs, uncover new opportunities, and deliver more personalized financial recommendations. Our team now spends less time on administrative tasks and more time building meaningful client relationships.",
    name: 'Gregg Thorne',
    role: 'Interim President / CEO',
    photo: '/images/greggthorne.jpg',
    audience: 'partner',
    status: 'confirmed',
  },
  {
    headline: 'Turning complex data into actionable insights.',
    quote:
      "With Wealtogether, we've been able to bring greater efficiency and intelligence to our financial operations. Their AI solutions help our teams make more informed decisions and respond to evolving client needs with greater confidence.",
    name: 'Douglas Timmerman',
    role: 'President, Dealer Financial Services',
    photo: '/images/douglastimmerman.jpg',
    audience: 'partner',
    status: 'confirmed',
  },
  {
    headline: 'Making insurance more personal with AI.',
    quote:
      "Wealtogether has transformed how we identify and address our customers' protection needs. Their AI-powered insights enable our advisors to recommend more relevant coverage options and deliver a more personalized customer experience.",
    name: 'Alexander Timm',
    role: 'Co-Founder & CEO',
    photo: '/images/alexandertimm.jpg',
    audience: 'partner',
    status: 'confirmed',
  },
  {
    headline: 'Empowering our advisors to do more.',
    quote:
      "Wealtogether's AI solutions have simplified our day-to-day workflows, from understanding customer profiles to identifying coverage gaps. Our advisors can focus more on what matters most — helping customers protect their future.",
    name: 'Daniel Rosenthal',
    role: 'President & CEO',
    photo: '/images/danielrosenthal.jpg',
    audience: 'partner',
    status: 'confirmed',
  },
];
