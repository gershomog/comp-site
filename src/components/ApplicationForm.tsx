'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { site } from '@/config/site';
import { MAX_RESUME_BYTES } from '@/lib/form-options';
import { Button } from './Button';
import { FieldError, FormAlert, FormField, FormSuccess, TrapField } from './FormField';
import { useFormSubmit } from './useFormSubmit';
import { useHydrated } from './useHydrated';

type Props = { positions: { slug: string; title: string }[]; sentBefore: boolean; failedBefore: boolean };

function checkSize(form: HTMLFormElement): Record<string, string> {
  const file = (form.elements.namedItem('resume') as HTMLInputElement).files?.[0];
  return file && file.size > MAX_RESUME_BYTES ? { resume: 'Use a file up to 4 MB' } : {};
}

export function ApplicationForm({ positions, sentBefore, failedBefore }: Props) {
  const { formRef, onSubmit, errors, pending, sent } = useFormSubmit('/api/applications', checkSize);

  // "Apply for this position" links jump here and choose their position.
  useEffect(() => {
    const choose = (event: MouseEvent) => {
      const slug = (event.target as Element).closest<HTMLElement>('[data-apply]')?.dataset.apply;
      const select = formRef.current?.elements.namedItem('position') as HTMLSelectElement | undefined;
      if (slug && select) select.value = slug;
    };
    document.addEventListener('click', choose);
    return () => document.removeEventListener('click', choose);
  }, [formRef]);

  const hydrated = useHydrated();

  if (sent || sentBefore)
    return <FormSuccess title="Thank you for applying" text="We have received your application and will contact you by email." />;

  return (
    <form ref={formRef} onSubmit={onSubmit} action="/api/applications" method="post" encType="multipart/form-data" noValidate={hydrated} className="relative max-w-2xl space-y-6">
      <FormAlert message={errors.form ?? (failedBefore ? `We could not send this. Check the form and try again, or email us at ${site.contact.email}.` : undefined)} />
      <FormField label="Position" name="position" as="select" error={errors.position}>
        <option value="general">General application</option>
        {positions.map((p) => (
          <option key={p.slug} value={p.slug}>
            {p.title}
          </option>
        ))}
      </FormField>
      <FormField label="Full name" name="name" autoComplete="name" maxLength={100} error={errors.name} />
      <FormField label="Email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email} />
      <FormField label="Phone" name="phone" type="tel" optional autoComplete="tel" maxLength={40} error={errors.phone} />
      <FormField label="LinkedIn or portfolio link" name="link" type="url" optional maxLength={300} placeholder="https://" error={errors.link} />
      <FormField label="Resume" name="resume" type="file" hint="PDF or DOCX, up to 4 MB" accept=".pdf,.docx" error={errors.resume} />
      <FormField label="Message" name="message" as="textarea" optional maxLength={4000} error={errors.message} />
      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 size-5 shrink-0 accent-accent"
          />
          <label htmlFor="consent" className="text-ink">
            I agree that my details may be used to assess my application, as described in the{' '}
            <Link href="/privacy" target="_blank" className="text-accent underline underline-offset-4">
              privacy policy
            </Link>
            .
          </label>
        </div>
        <FieldError id="consent-error" error={errors.consent} />
      </div>
      <TrapField />
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send application'}
      </Button>
    </form>
  );
}
