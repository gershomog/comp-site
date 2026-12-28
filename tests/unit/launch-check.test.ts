import { contentItems, findLaunchIssues } from '@/lib/launch-check';

test('reports everything not confirmed', () => {
  expect(
    findLaunchIssues([
      { name: 'Logo', status: 'placeholder' },
      { name: 'Story', status: 'unconfirmed' },
      { name: 'Email', status: 'confirmed' },
    ]),
  ).toEqual(['Logo: placeholder', 'Story: unconfirmed']);
});

test('covers every area that starts as a draft', () => {
  const names = contentItems().map((i) => i.name).join('\n');
  for (const area of ['Company contact details', 'Home page', 'Financial', 'Insurance', 'About', 'Careers', 'Position: AI Engineer', 'Privacy', 'Testimonial 1', 'Photo', 'video'])
    expect(names).toContain(area);
});
