import type { ReviewStatus } from '@/config/site';

export const home = {
  status: 'unconfirmed' as ReviewStatus,
  title: 'AI solutions for finance and insurance technology partners',
  intro:
    'We design, build and support AI features that technology companies can offer to banks, lenders and insurers with confidence.',
  audience: {
    intro: 'We work with companies whose products are used in regulated, document-heavy industries.',
    items: [
      { title: 'Financial technology companies', text: 'Add AI to lending, payments, banking and compliance products without building a specialist team first.' },
      { title: 'Insurance technology companies', text: 'Bring AI to claims, underwriting and policy administration systems your customers already use.' },
      { title: 'Software and service providers', text: 'Offer dependable AI solutions to your finance and insurance clients, with a partner behind you.' },
    ],
  },
  servicesIntro:
    'Finance and insurance teams work with long documents, strict rules and customers who expect quick answers. We build AI that fits into the products those teams already use, does the groundwork and shows its sources.',
  steps: [
    { title: 'Understand', text: 'Agree the problem, the data and the rules.' },
    { title: 'Prove', text: 'Test a small working version on realistic examples.' },
    { title: 'Integrate', text: 'Connect it to your product and document it.' },
    { title: 'Support', text: 'Monitor quality and improve it over time.' },
  ],
  trust: {
    intro: 'In finance and insurance, how a system works matters as much as what it produces.',
    items: [
      { title: 'Data security', text: 'We limit access to what the work requires and agree how data is stored, used and deleted.' },
      { title: 'Privacy', text: 'Personal information is used only for the agreed purpose.' },
      { title: 'Human oversight', text: 'People make the decisions that affect customers. AI prepares the work and shows its sources.' },
      { title: 'Clear records', text: 'We document how each solution works, how it was tested and where its limits are.' },
    ],
  },
  insideIntro: 'The people, places and working habits behind our solutions.',
  careersText:
    'We hire talented people who like careful engineering and useful results. See what it is like to work here and which positions are open.',
  contactText: 'Tell us what you are building and where AI could help. We will reply with clear next steps.',
};
