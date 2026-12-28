import { site } from '@/config/site';
import { contrastRatio } from '@/lib/contrast';

test('accent is readable behind white text', () => {
  expect(contrastRatio(site.accent, '#ffffff')).toBeGreaterThanOrEqual(4.5);
});

test('contrastRatio matches known values', () => {
  expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
  expect(contrastRatio('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
});
