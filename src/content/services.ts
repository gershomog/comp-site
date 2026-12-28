import type { ReviewStatus } from '@/config/site';
import type { ImageKey } from './media';

type TitledText = { title: string; text: string };

export type Solution = TitledText & {
  /** Longer explanation for the industry page. "text" is the short version on the home page. */
  detail: string;
  uses: string[];
  /** What stays with people. */
  control: string;
};

export type ServicePage = {
  slug: 'financial-services' | 'insurance';
  name: string;
  title: string;
  summary: string;
  lead: string;
  problems: string[];
  solutions: Solution[];
  example: { title: string; steps: TitledText[] };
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

/** Shown on the services page. Applies to both industries. */
export const included: TitledText[] = [
  { title: 'Integration with your product', text: 'We connect through your existing APIs and sign-in, so your customers stay in the software they already know.' },
  { title: 'Testing on realistic cases', text: 'Before launch, we measure accuracy on examples you choose. You see the results, including where the system struggles.' },
  { title: 'Documentation you can pass on', text: 'Your team and your customers receive clear notes on how data is used, what the limits are and which controls apply.' },
  { title: 'Care after launch', text: 'Quality can drift as documents and rules change. We keep checking it, and agree any change with you before it goes live.' },
];

export const services: ServicePage[] = [
  {
    slug: 'financial-services',
    name: 'Financial services',
    title: 'AI for financial services',
    summary:
      'For technology companies serving banks, lenders and payment providers: AI that prepares the work, explains what it found and leaves the decision with people.',
    lead: 'Banks, lenders and payment providers run on paperwork, alerts and deadlines. We add AI to your product that takes on the reading, sorting and first drafts, so the teams using it can concentrate on decisions.',
    problems: [
      'Staff retype information from statements, forms and contracts.',
      'Review teams spend much of their time on alerts that turn out to be harmless.',
      'Customers wait for answers that already exist in policies and account documents.',
      'Compliance checks depend on slow, manual reading.',
    ],
    solutions: [
      {
        title: 'Document processing',
        text: 'Bank statements, loan applications and contracts become structured data your product can use. Anything unclear goes to a person.',
        detail:
          'Loan files and account applications arrive as scans, PDFs and photos, often in the wrong order. The system identifies each document, pulls out the fields your product needs and checks them against each other. Missing or hard-to-read values are flagged for review.',
        uses: ['Bank statement and income review', 'Account opening documents', 'Loan agreements and amendments', 'Invoices and payment instructions'],
        control: 'A person confirms uncertain values before they reach the customer record.',
      },
      {
        title: 'Fraud and anomaly detection support',
        text: 'Unusual payments and account activity move to the top of the queue, each with a plain explanation of what stands out.',
        detail:
          'Rule-based systems can raise more alerts than a team can review, and analysts lose time clearing the harmless ones. We add a second look that compares each alert with past activity, groups related cases and ranks them. When an analyst opens a case, the key facts are already there.',
        uses: ['Payment and card transaction alerts', 'Signs of account takeover', 'Unexpected changes to customer details', 'Case summaries for investigators'],
        control: 'Analysts decide whether to block, report or clear a case.',
      },
      {
        title: 'Customer service assistants',
        text: 'Account holders get consistent answers drawn from approved content. Complex questions move to a person, with the conversation attached.',
        detail:
          'Most questions about fees, payments and account features already have an approved answer somewhere. The assistant finds it, replies in everyday language and shows where the answer came from. It can work in your app, on a website or in the background, helping service staff reply.',
        uses: ['Fees, limits and payment dates', 'Help with forms and applications', 'Suggested replies for service staff', 'Summaries of earlier conversations'],
        control: 'Complaints and requests for financial advice go to trained staff.',
      },
      {
        title: 'Compliance review support',
        text: 'Instead of reading every page from the start, reviewers go straight to the passages that may conflict with a rule.',
        detail:
          'Checking documents against policy is careful work, and there is always more of it. Our tools compare text with the rules you define, mark the passages that need attention and say which rule each one relates to. Reviewers accept, correct or dismiss every finding, which leaves a clear record.',
        uses: ['Marketing material and customer letters', 'Policy and procedure updates', 'Completeness of onboarding files', 'Review of written correspondence'],
        control: 'Compliance staff make the final call on every finding.',
      },
    ],
    example: {
      title: 'A loan application, start to finish',
      steps: [
        { title: 'Documents arrive', text: 'A borrower uploads statements, payslips and identity documents to your lending platform.' },
        { title: 'AI prepares the file', text: 'Each document is recognized and the key figures are extracted. One payslip is missing, so a request is drafted.' },
        { title: 'The lender reviews', text: 'A credit officer reads a short summary in which every figure links back to its page.' },
        { title: 'A person decides', text: 'The officer approves, declines or asks for more. The record shows who decided, and on what basis.' },
      ],
    },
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
      'For technology companies serving insurers and brokers: AI that shortens the path from a new claim or submission to an informed decision by an expert.',
    lead: 'In insurance, the fact that matters is often buried in a claimant’s email, a long broker submission or an older version of a policy. We help your product bring it to the surface, so experts can act sooner and with better information.',
    problems: [
      'New claims arrive in many formats and wait in a queue to be sorted.',
      'Underwriters search through long submissions for a few key facts.',
      'Policy wording is hard to search and easy to misread.',
      'Service teams answer the same coverage questions every day.',
    ],
    solutions: [
      {
        title: 'Claims intake and triage',
        text: 'Forms, emails and photos are turned into an organized claim, with any gaps listed and a suggested handler.',
        detail:
          'A new claim can start as a web form, a forwarded email or a handful of photos. The system gathers what is there, lists what is missing and drafts the request for more information. It then suggests a priority and a handler, following rules you control.',
        uses: ['Motor, home and travel claims', 'Damage photos and repair estimates', 'Requests for missing information', 'Claims that may need a specialist'],
        control: 'Handlers can change any suggestion, and they decide every claim.',
      },
      {
        title: 'Underwriting support',
        text: 'Long submissions are condensed into the risk details underwriters look for, with a link back to each source page.',
        detail:
          'Underwriters read a great deal to find a small number of facts. We condense submissions, loss histories and survey reports into one consistent summary. Points that fall outside the insurer’s guidelines are marked, so attention goes where judgment is needed.',
        uses: ['Broker submissions and schedules', 'Loss history summaries', 'Property and risk survey reports', 'Comparison with underwriting guidelines'],
        control: 'Underwriters set the terms and the price.',
      },
      {
        title: 'Policy document search',
        text: 'Staff ask a coverage question in everyday language and see the exact clause, in the version of the policy that applies.',
        detail:
          'Wording changes between products, endorsements and renewal years, so a simple keyword search can mislead. Ours works from the meaning of the question, looks in the version that applies and shows the original clause beside the answer. Staff can check for themselves.',
        uses: ['Coverage questions during a claim', 'Differences between policy versions', 'Endorsements and exclusions', 'Training for new service staff'],
        control: 'The original wording is always shown, and it always takes priority.',
      },
      {
        title: 'Customer service assistants',
        text: 'Policyholders can ask about cover, documents and claim status at any hour. When a case needs care, a person takes over.',
        detail:
          'People often contact their insurer when something has gone wrong, so speed and tone both matter. The assistant explains cover, helps prepare a claim and reports its current status. If a question is sensitive or the answer is uncertain, staff take over with a short summary in hand.',
        uses: ['Claim status updates', 'Help with documents and renewals', 'Plain explanations of cover', 'Support for call center staff'],
        control: 'The assistant never makes a coverage decision.',
      },
    ],
    example: {
      title: 'A water damage claim, start to finish',
      steps: [
        { title: 'The customer reports it', text: 'A policyholder sends a short email with photos of a damaged ceiling.' },
        { title: 'AI organizes the claim', text: 'Policy, date and location are identified. There is no repair estimate yet, so a request is drafted.' },
        { title: 'The handler checks', text: 'The claim appears in the right queue with a summary, the photos and the relevant policy clause.' },
        { title: 'A person decides', text: 'The handler confirms cover and agrees the next steps with the customer.' },
      ],
    },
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
