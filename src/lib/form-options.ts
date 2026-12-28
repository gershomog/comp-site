export const SUBJECTS = ['Partnership', 'Careers', 'Other'] as const;

/** Vercel refuses requests above 4.5 MB, and the other fields need some room too. */
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;
