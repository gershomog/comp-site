import type { ReviewStatus } from '@/config/site';

export type Position = {
  status: ReviewStatus;
  /** Used in the link, such as /careers#job-ai-engineer. Keep it the same once people have shared it. */
  slug: string;
  title: string;
  department: string;
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  /** Leave an empty line between paragraphs. Lines starting with "- " become a bullet list. */
  description: string;
  requirements: string;
};

/** The jobs on the Careers page, in this order. Remove one from the list when it closes. */
export const positions: Position[] = [
  {
    status: 'placeholder',
    slug: 'ai-engineer',
    title: 'AI Engineer',
    department: 'Engineering',
    location: 'Remote',
    jobType: 'Full-time',
    description: `You will design, build and support AI solutions used in finance and insurance products.

You will:
- Turn partner needs into working solutions
- Test accuracy and safety on realistic examples
- Work with partners to put solutions into use`,
    requirements: `- Solid software engineering skills
- Experience building with machine learning or language models
- Ability to explain technical choices in plain language`,
  },
  {
    status: 'placeholder',
    slug: 'data-engineer',
    title: 'Data Engineer',
    department: 'Engineering',
    location: 'Remote',
    jobType: 'Full-time',
    description: `You will build the data pipelines our AI solutions depend on.

You will:
- Collect, clean and document data from partner systems
- Build checks that catch quality problems early
- Help protect sensitive information at every step`,
    requirements: `- Strong SQL and Python
- Experience running data pipelines in production
- Care for data quality and privacy`,
  },
  {
    status: 'placeholder',
    slug: 'partner-success-manager',
    title: 'Partner Success Manager',
    department: 'Partnerships',
    location: 'Hybrid',
    jobType: 'Full-time',
    description: `You will be the main contact for our technology partners, from the first project to long-term support.

You will:
- Learn what each partner and their customers need
- Coordinate projects between partners and our technical team
- Spot problems early and see them through to a solution`,
    requirements: `- Experience managing client or partner relationships
- Clear writing and speaking
- Knowledge of finance or insurance is a plus`,
  },
];
