import type { ReviewStatus } from '@/config/site';

export const about = {
  status: 'unconfirmed' as ReviewStatus,
  intro: 'We provide AI solutions to technology partners, with a focus on finance and insurance.',
  story: [
    'Banks, lenders and insurers run on documents, rules and careful decisions. The technology companies that serve them are expected to offer AI, but also to prove that it is accurate, secure and explainable.',
    'We exist to help with both. Our team works alongside our partners to find the right problem, build a solution that fits their product, and support it once their customers depend on it.',
  ],
  values: [
    { title: 'Useful before impressive', text: 'We start with the work people need to get done and choose the simplest approach that does it well.' },
    { title: 'Honest about limits', text: 'We say what a system can and cannot do, and we test it before we ask anyone to rely on it.' },
    { title: 'Careful with trust', text: 'Our partners share sensitive information with us. We treat it that way.' },
    { title: 'Good colleagues', text: 'We hire capable people, give them real responsibility and help them grow.' },
  ],
};
