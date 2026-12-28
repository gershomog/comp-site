import type { ReviewStatus } from '@/config/site';

export const privacy = {
  status: 'unconfirmed' as ReviewStatus,
  intro: 'This page explains what personal information we collect through this website, why we collect it and what you can ask us to do with it.',
  sections: [
    {
      title: 'What we collect',
      paragraphs: [
        'Contact form: your name, work email, company, subject and message.',
        'Job applications: your name, email, resume and the position you are interested in, plus your phone number, a link to your profile or portfolio and a message if you choose to add them.',
        'We do not use advertising or analytics cookies on this website.',
      ],
    },
    {
      title: 'Why we collect it',
      paragraphs: [
        'We use contact form details to answer your message. We use application details to assess your application and to contact you about it. We do not sell personal information.',
      ],
    },
    {
      title: 'Who can see it',
      paragraphs: ['Only members of our team who need the information for these purposes can see it. Resumes are not publicly accessible.'],
    },
    {
      title: 'How long we keep it',
      paragraphs: ['We keep messages and applications for as long as we need them for the purposes above, and then delete them.'],
    },
    {
      title: 'Your choices',
      paragraphs: ['You can ask us for a copy of your information, or ask us to correct or delete it, by writing to the email address below.'],
    },
  ],
};
