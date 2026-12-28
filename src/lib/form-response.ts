import { site } from '@/config/site';
import type { FieldErrors } from './validation';

export type FormResult = { ok: true } | { ok: false; status: 400 | 413 | 429 | 500; errors: FieldErrors };

/** Answers scripts with JSON. Browsers submitting the form directly are sent back to the page. */
export function formResponse(request: Request, result: FormResult, page: string, anchor = ''): Response {
  if (request.headers.get('accept')?.includes('text/html'))
    return new Response(null, { status: 303, headers: { Location: `${page}?${result.ok ? 'sent' : 'error'}=1${anchor}` } });
  return result.ok
    ? Response.json({ ok: true })
    : Response.json({ ok: false, errors: result.errors }, { status: result.status });
}

export const failures = {
  notAForm: { ok: false, status: 400, errors: { form: 'We could not read this form. Reload the page and try again.' } },
  tooLarge: { ok: false, status: 413, errors: { form: 'This is too large to send.' } },
  tooMany: { ok: false, status: 429, errors: { form: 'Too many attempts. Please wait a few minutes and try again.' } },
  notSent: { ok: false, status: 500, errors: { form: `We could not send this. Please email us at ${site.contact.email} instead.` } },
} satisfies Record<string, FormResult>;
