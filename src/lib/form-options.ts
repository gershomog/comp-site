export const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'] as const;
export type JobType = (typeof JOB_TYPES)[number];

export const SUBJECTS = ['Partnership', 'Careers', 'Other'] as const;

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
