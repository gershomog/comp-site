import type { ReviewStatus } from '@/config/site';

export type Testimonial = { quote: string; attribution: string; audience: 'partner' | 'team'; status: ReviewStatus };

const partner: Testimonial = {
  quote: 'A quote from one of our partners will appear here.',
  attribution: 'Partner name, company',
  audience: 'partner',
  status: 'placeholder',
};
const team: Testimonial = {
  quote: 'A quote from a member of our team will appear here.',
  attribution: 'Team member name, role',
  audience: 'team',
  status: 'placeholder',
};

/** Use real quotes only, with the person's permission, then set status to 'confirmed'. */
export const testimonials: Testimonial[] = [partner, team];
