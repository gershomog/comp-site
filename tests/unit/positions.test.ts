import { positions } from '@/content/positions';

test('every position has its own link', () => {
  const slugs = positions.map((p) => p.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  // "general" is the form's own choice for applications without a position.
  for (const slug of slugs) expect(slug).toMatch(/^(?!general$)[a-z0-9]+(-[a-z0-9]+)*$/);
});
