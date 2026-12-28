import { z } from 'zod';
import { JOB_TYPES, SUBJECTS } from './form-options';

export type FieldErrors = Record<string, string>;

const required = (max: number, message: string) =>
  z.string().trim().min(1, message).max(max, `Use up to ${max} characters`);
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use up to ${max} characters`)
    .transform((value) => value || null);
const email = required(254, 'Enter your email address').pipe(z.email('Enter an email address like name@example.com'));

export const contactSchema = z.object({
  name: required(100, 'Enter your name'),
  email,
  company: optional(120),
  subject: z.enum(SUBJECTS, 'Choose a subject'),
  message: required(4000, 'Enter a message'),
});

/** The first problem for each field, ready to show beside it. */
export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) errors[String(issue.path[0] ?? 'form')] ??= issue.message;
  return errors;
}

/** Reads the named text fields from a submitted form. Missing ones become empty text. */
export function textFields(form: FormData, names: string[]): Record<string, string> {
  return Object.fromEntries(
    names.map((name) => {
      const value = form.get(name);
      return [name, typeof value === 'string' ? value : ''];
    }),
  );
}

export const GENERAL_APPLICATION = 'general';

export const applicationSchema = z.object({
  position: z.string(),
  name: required(100, 'Enter your full name'),
  email,
  phone: optional(40),
  link: optional(300).refine((value) => value === null || isWebAddress(value), 'Enter a full address starting with https://'),
  message: optional(4000),
  consent: z.literal('on', 'Confirm that you agree so we can process your application'),
});

function isWebAddress(value: string): boolean {
  return URL.canParse(value) && ['http:', 'https:'].includes(new URL(value).protocol);
}

export const positionSchema = z.object({
  title: required(120, 'Enter a title'),
  department: required(80, 'Enter a department'),
  location: required(80, 'Enter a location'),
  jobType: z.enum(JOB_TYPES, 'Choose a job type'),
  description: required(10_000, 'Enter a description'),
  requirements: required(5000, 'Enter the requirements'),
  isOpen: z.string().transform((value) => value === 'on'),
});
