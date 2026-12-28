'use client';

import { startTransition, useActionState, useEffect, useRef } from 'react';
import { Button } from '@/components/Button';
import { FormAlert, FormField } from '@/components/FormField';
import { useHydrated } from '@/components/useHydrated';
import { JOB_TYPES } from '@/lib/form-options';
import type { Position } from '@/lib/positions';
import type { PositionState } from './actions';

const formatHint = 'Leave an empty line between paragraphs. Start a line with "- " to make a bullet point.';

type Props = {
  position?: Position;
  /** Must be bound to the position in the server page. Binding it here makes the server loop forever on errors. */
  action: (previous: PositionState, form: FormData) => Promise<PositionState>;
};

export function PositionForm({ position, action }: Props) {
  const [{ errors, values }, save, pending] = useActionState(action, { errors: {} });
  const hydrated = useHydrated();
  const initial = values ?? position;
  const initiallyOpen = values ? values.isOpen === 'on' : (position?.isOpen ?? true);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus();
  }, [errors]);

  return (
    <form
      ref={formRef}
      action={save}
      // Sending it this way keeps what was typed when something needs fixing.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => save(data));
      }}
      noValidate={hydrated}
      className="mt-8 max-w-3xl space-y-6"
    >
      <FormAlert message={errors.form} />
      <FormField label="Title" name="title" maxLength={120} defaultValue={initial?.title} error={errors.title} />
      <div className="grid gap-6 sm:grid-cols-3">
        <FormField label="Department" name="department" maxLength={80} defaultValue={initial?.department} error={errors.department} />
        <FormField label="Location" name="location" maxLength={80} defaultValue={initial?.location} error={errors.location} />
        <FormField label="Job type" name="jobType" as="select" defaultValue={initial?.jobType} error={errors.jobType}>
          {JOB_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </FormField>
      </div>
      <FormField label="Description" name="description" as="textarea" rows={10} maxLength={10000} hint={formatHint} defaultValue={initial?.description} error={errors.description} />
      <FormField label="Requirements" name="requirements" as="textarea" rows={6} maxLength={5000} hint={formatHint} defaultValue={initial?.requirements} error={errors.requirements} />
      <div className="flex items-center gap-3">
        <input id="isOpen" name="isOpen" type="checkbox" defaultChecked={initiallyOpen} className="size-5 accent-accent" />
        <label htmlFor="isOpen" className="font-medium text-ink">
          Open (shown on the Careers page)
        </label>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? 'Saving…' : 'Save position'}
        </Button>
        <Button href="/admin/positions" variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  );
}
