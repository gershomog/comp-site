import { createPosition, listPositions, type PositionInput } from '@/lib/positions';

const samples: PositionInput[] = [
  {
    title: 'Partner Success Manager',
    department: 'Partnerships',
    location: 'Hybrid',
    jobType: 'Full-time',
    description:
      'You will be the main contact for our technology partners, from the first project to long-term support.\n\nYou will:\n- Learn what each partner and their customers need\n- Coordinate projects between partners and our technical team\n- Spot problems early and see them through to a solution',
    requirements: '- Experience managing client or partner relationships\n- Clear writing and speaking\n- Knowledge of finance or insurance is a plus',
    isOpen: true,
  },
  {
    title: 'Data Engineer',
    department: 'Engineering',
    location: 'Remote',
    jobType: 'Full-time',
    description:
      'You will build the data pipelines our AI solutions depend on.\n\nYou will:\n- Collect, clean and document data from partner systems\n- Build checks that catch quality problems early\n- Help protect sensitive information at every step',
    requirements: '- Strong SQL and Python\n- Experience running data pipelines in production\n- Care for data quality and privacy',
    isOpen: true,
  },
  {
    title: 'AI Engineer',
    department: 'Engineering',
    location: 'Remote',
    jobType: 'Full-time',
    description:
      'You will design, build and support AI solutions used in finance and insurance products.\n\nYou will:\n- Turn partner needs into working solutions\n- Test accuracy and safety on realistic examples\n- Work with partners to put solutions into use',
    requirements: '- Solid software engineering skills\n- Experience building with machine learning or language models\n- Ability to explain technical choices in plain language',
    isOpen: true,
  },
];

if (listPositions().some((p) => p.isSample)) {
  console.log('Sample positions already exist. Nothing changed.');
} else {
  for (const sample of samples) createPosition(sample, true);
  console.log(`Added ${samples.length} sample positions.`);
}
