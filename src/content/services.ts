import type { ReviewStatus } from '@/config/site';
import type { ImageKey } from './media';

type TitledText = { title: string; text: string };

export type ServicePage = {
  slug: 'financial-services' | 'insurance';
  name: string;
  title: string;
  summary: string;
  problems: string[];
  solutions: TitledText[];
  steps: TitledText[];
  security: string[];
  image: ImageKey;
  status: ReviewStatus;
};

const steps: TitledText[] = [
  { title: 'Understand', text: 'We review the process, the data and the rules that apply, and agree what a good result looks like.' },
  { title: 'Prove', text: 'We build a small working version and test it with you on realistic examples before any wider commitment.' },
  { title: 'Integrate', text: 'We connect the solution to your product through your existing systems, with documentation for your team.' },
  { title: 'Support', text: 'We monitor quality after launch and adjust the solution as your data and requirements change.' },
];

export const services: ServicePage[] = [
  {
    slug: 'financial-services',
    name: 'Financial services',
    title: 'AI for financial services',
    summary:
      'We help technology companies serving banks, lenders and payment providers add AI that handles routine work and leaves decisions with people.',
    problems: [
      'Staff retype information from statements, forms and contracts.',
      'Review teams spend most of their time on alerts that turn out to be harmless.',
      'Customers wait for answers that already exist in policies and account documents.',
      'Compliance checks depend on slow, manual reading.',
    ],
    solutions: [
      { title: 'Document processing', text: 'Read statements, applications and contracts, extract the details that matter, and flag anything uncertain for a person to check.' },
      { title: 'Fraud and anomaly detection support', text: 'Highlight unusual activity and explain why it stands out, so analysts can start with the cases that need attention.' },
      { title: 'Customer service assistants', text: 'Answer common questions from approved content and pass the conversation to a person when it needs judgment.' },
      { title: 'Compliance review support', text: 'Compare documents and communications with your rules, and point reviewers to the exact passages to look at.' },
    ],
    steps,
    security: [
      'Access to data is limited to what the work requires.',
      'Outputs can be traced to their source, which supports review and audit.',
      'People stay responsible for decisions that affect customers.',
    ],
    image: 'officeTower',
    status: 'unconfirmed',
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    title: 'AI for insurance',
    summary:
      'We help technology companies serving insurers and brokers speed up claims, underwriting and customer service while keeping experts in control.',
    problems: [
      'New claims arrive in many formats and wait in a queue to be sorted.',
      'Underwriters search through long submissions for a few key facts.',
      'Policy wording is hard to search and easy to misread.',
      'Service teams answer the same coverage questions every day.',
    ],
    solutions: [
      { title: 'Claims intake and triage', text: 'Collect details from forms, emails and photos, identify what is missing, and route each claim to the right handler.' },
      { title: 'Underwriting support', text: 'Summarize submissions and pull out the risk details underwriters need, with links back to the original documents.' },
      { title: 'Policy document search', text: 'Find the relevant clause across policy versions using everyday language, and show the exact wording.' },
      { title: 'Customer service assistants', text: 'Explain coverage and claim status from approved content, and pass complex cases to a person.' },
    ],
    steps,
    security: [
      'Personal and claims information is handled only for the agreed purpose.',
      'Every summary links to the source document so experts can check it.',
      'Coverage and claims decisions stay with qualified people.',
    ],
    image: 'documentReview',
    status: 'unconfirmed',
  },
];
