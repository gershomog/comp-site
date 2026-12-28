import type { ReviewStatus } from '@/config/site';

export type Testimonial = { quote: string; attribution: string; audience: 'partner' | 'team'; status: ReviewStatus };

const partner: Testimonial = {
  quote: 'Sample testimonial. Replace with a real quote from a partner.',
  attribution: 'Partner name, company',
  audience: 'partner',
  status: 'placeholder',
};
const team: Testimonial = {
  quote: 'Sample testimonial. Replace with a real quote from a team member.',
  attribution: 'Team member name, role',
  audience: 'team',
  status: 'placeholder',
};

/** Use real quotes only, with the person's permission, then set status to 'confirmed' to remove the sample label. */
export const testimonials: Testimonial[] = [partner, partner, team, team];
