import type { ReviewStatus } from '@/config/site';

export const careers = {
  status: 'unconfirmed' as ReviewStatus,
  title: 'Careers',
  intro: 'Join a team building AI solutions that finance and insurance companies can rely on.',
  reasons: [
    { title: 'Work that gets used', text: 'You will see your work go into real products and solve everyday problems for the people who use them.' },
    { title: 'Room to learn', text: 'You will work with experienced colleagues, new technology and industries where quality matters.' },
    { title: 'Real responsibility', text: 'You will own your work from the first idea to supporting it after launch.' },
  ],
  empty: 'We have no open positions right now, but we are always glad to hear from talented people.',
};
