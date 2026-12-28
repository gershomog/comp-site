import { site, type ReviewStatus } from '@/config/site';
import { about } from '@/content/about';
import { careers } from '@/content/careers';
import { home } from '@/content/home';
import { companyVideo, images } from '@/content/media';
import { positions } from '@/content/positions';
import { privacy } from '@/content/privacy';
import { services } from '@/content/services';
import { testimonials } from '@/content/testimonials';

type Item = { name: string; status: ReviewStatus };

export function contentItems(): Item[] {
  return [
    { name: 'Company contact details', status: site.status },
    { name: 'Home page text', status: home.status },
    ...services.map((s) => ({ name: `Services page: ${s.name}`, status: s.status })),
    { name: 'About page text', status: about.status },
    { name: 'Careers page text', status: careers.status },
    ...positions.map((p) => ({ name: `Position: ${p.title}`, status: p.status })),
    { name: 'Privacy policy (needs legal review)', status: privacy.status },
    ...testimonials.map((t, i) => ({ name: `Testimonial ${i + 1}`, status: t.status })),
    ...Object.values(images).map((i) => ({ name: `Photo ${i.src}`, status: i.status })),
    { name: 'Company video (confirm you have the right to use it)', status: companyVideo.status },
  ];
}

export function findLaunchIssues(items: Item[]): string[] {
  return items.filter((i) => i.status !== 'confirmed').map((i) => `${i.name}: ${i.status}`);
}
