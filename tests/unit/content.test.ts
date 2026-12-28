import { existsSync, readFileSync } from 'node:fs';
import { companyVideo, images } from '@/content/media';
import { menus } from '@/content/menu';
import { services } from '@/content/services';
import { testimonials } from '@/content/testimonials';

test('solutions match the approved draft list', () => {
  const titles = (slug: string) => services.find((s) => s.slug === slug)!.solutions.map((s) => s.title);
  expect(titles('financial-services')).toEqual([
    'Document processing',
    'Fraud and anomaly detection support',
    'Customer service assistants',
    'Compliance review support',
  ]);
  expect(titles('insurance')).toEqual([
    'Claims intake and triage',
    'Underwriting support',
    'Policy document search',
    'Customer service assistants',
  ]);
});

test('every media file exists and is credited', () => {
  const credits = readFileSync('docs/media-credits.md', 'utf8');
  for (const src of [...Object.values(images).map((i) => i.src), companyVideo.src]) {
    expect(existsSync(`public${src}`), src).toBe(true);
    expect(credits).toContain(src);
  }
  expect(existsSync(`public${companyVideo.poster}`)).toBe(true);
  if (companyVideo.captions) expect(existsSync(`public${companyVideo.captions}`)).toBe(true);
});

test('every menu illustration exists and is credited', () => {
  const credits = readFileSync('docs/media-credits.md', 'utf8');
  for (const { featured } of menus) {
    if (!featured) continue;
    expect(existsSync(`public${featured.image}`), featured.image).toBe(true);
    expect(credits).toContain(featured.image);
  }
});

test('unconfirmed testimonials do not name anyone', () => {
  for (const t of testimonials.filter((t) => t.status !== 'confirmed'))
    expect(['Partner name', 'Team member name']).toContain(t.name);
});

test('service text makes no claims in numbers', () => {
  expect(JSON.stringify(services)).not.toMatch(/\d+ ?(%|percent|x faster|clients|customers)/i);
});
