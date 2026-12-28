export const SUBJECTS = ['Partnership', 'Careers', 'Other'] as const;

export const MESSAGE_THANKS = { title: 'Thank you for your message', text: 'We have received it and will reply by email.' };
export const APPLICATION_THANKS = { title: 'Thank you for applying', text: 'We have received your application and will contact you by email.' };

/** Vercel refuses requests above 4.5 MB, and the other fields need some room too. */
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;
