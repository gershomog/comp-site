'use client';

import { MESSAGE_THANKS, SUBJECTS } from '@/lib/form-options';
import { Button } from './Button';
import { FormAlert, FormField, FormSuccess, TrapField } from './FormField';
import { useFormSubmit } from './useFormSubmit';
import { useHydrated } from './useHydrated';

export function ContactForm() {
  const { formRef, onSubmit, errors, pending, sent } = useFormSubmit('/api/contact');

  const hydrated = useHydrated();

  if (sent) return <FormSuccess {...MESSAGE_THANKS} />;

  return (
    <form ref={formRef} onSubmit={onSubmit} action="/api/contact" method="post" encType="multipart/form-data" noValidate={hydrated} className="relative space-y-6">
      <FormAlert message={errors.form} />
      <FormField label="Name" name="name" autoComplete="name" maxLength={100} error={errors.name} />
      <FormField label="Work email" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email} />
      <FormField label="Company" name="company" optional autoComplete="organization" maxLength={120} error={errors.company} />
      <FormField label="Subject" name="subject" as="select" error={errors.subject}>
        {SUBJECTS.map((subject) => (
          <option key={subject}>{subject}</option>
        ))}
      </FormField>
      <FormField label="Message" name="message" as="textarea" maxLength={4000} error={errors.message} />
      <TrapField />
      <Button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
