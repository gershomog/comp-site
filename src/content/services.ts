import type { IconName } from '@/components/Icon';
import type { ReviewStatus } from '@/config/site';
import type { ImageKey } from './media';

type TitledText = { title: string; text: string };

export type ServicePage = {
  slug: 'financial-services' | 'insurance';
  name: string;
  icon: IconName;
  title: string;
  summary: string;
  solutions: (TitledText & { icon: IconName })[];
  security: string[];
  image: ImageKey;
  status: ReviewStatus;
};

/** The service cards on the home and services pages. Keep each text to one short sentence. */
export const coreServices: (TitledText & { icon: IconName })[] = [
  { icon: 'document', title: 'Document processing', text: 'Turn statements, forms and contracts into data your systems can use.' },
  { icon: 'shield', title: 'Fraud detection support', text: 'Spot unusual activity early and focus on the cases that matter.' },
  { icon: 'chat', title: 'Customer service assistants', text: 'Quick, consistent answers for customers, with your team ready to step in.' },
  { icon: 'check', title: 'Compliance review', text: 'Check documents against your rules and keep a clear record.' },
  { icon: 'folder', title: 'Claims and underwriting', text: 'Bring the key facts of a claim or application together in one place.' },
  { icon: 'search', title: 'Policy search', text: 'Ask a question in plain language and find the right clause.' },
];

export const services: ServicePage[] = [
  {
    slug: 'financial-services',
    name: 'Financial services',
    icon: 'bank',
    title: 'AI for financial services',
    summary: 'AI solutions for technology companies that serve banks, lenders and payment providers.',
    solutions: [
      { icon: 'document', title: 'Document processing', text: 'Turn statements, applications and contracts into data your systems can use.' },
      { icon: 'shield', title: 'Fraud and anomaly detection support', text: 'Help analysts see unusual activity early and review it with the facts at hand.' },
      { icon: 'chat', title: 'Customer service assistants', text: 'Answer everyday account questions and pass the rest to your team.' },
      { icon: 'check', title: 'Compliance review support', text: 'Guide reviewers to the passages that need attention.' },
    ],
    security: [
      'Access to data is limited to what the work requires.',
      'Results can be traced back to their source.',
      'People make the decisions that affect customers.',
    ],
    image: 'officeTower',
    status: 'unconfirmed',
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    icon: 'umbrella',
    title: 'AI for insurance',
    summary: 'AI solutions for technology companies that serve insurers and brokers.',
    solutions: [
      { icon: 'folder', title: 'Claims intake and triage', text: 'Organize new claims and send each one to the right person.' },
      { icon: 'document', title: 'Underwriting support', text: 'Summarize submissions so underwriters can focus on the risk.' },
      { icon: 'search', title: 'Policy document search', text: 'Find the right clause, in the right version of the policy.' },
      { icon: 'chat', title: 'Customer service assistants', text: 'Help policyholders with cover, documents and claim updates.' },
    ],
    security: [
      'Personal information is used only for the agreed purpose.',
      'Summaries link back to the original documents.',
      'Qualified people make every coverage and claims decision.',
    ],
    image: 'documentReview',
    status: 'unconfirmed',
  },
];
