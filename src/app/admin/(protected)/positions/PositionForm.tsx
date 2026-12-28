'use client';

import { startTransition, useActionState, useEffect, useRef } from 'react';
import { Button } from '@/components/Button';
import { FormField } from '@/components/FormField';
import { JOB_TYPES } from '@/lib/form-options';
import type { Position } from '@/lib/positions';
import { savePositionAction } from './actions';

const formatHint = 'Leave an empty line between paragraphs. Start a line with "- " to make a bullet point.';

export function PositionForm({ position }: { position?: Position }) {
  const [{ errors }, save, pending] = useActionState(savePositionAction.bind(null, position?.id ?? null), { errors: {} });
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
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
      noValidate
      className="mt-8 max-w-3xl space-y-6"
    >
      <FormField label="Title" name="title" maxLength={120} defaultValue={position?.title} error={errors.title} />
      <div className="grid gap-6 sm:grid-cols-3">
        <FormField label="Department" name="department" maxLength={80} defaultValue={position?.department} error={errors.department} />
        <FormField label="Location" name="location" maxLength={80} defaultValue={position?.location} error={errors.location} />
        <FormField label="Job type" name="jobType" as="select" defaultValue={position?.jobType} error={errors.jobType}>
          {JOB_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </FormField>
      </div>
      <FormField label="Description" name="description" as="textarea" rows={10} maxLength={10000} hint={formatHint} defaultValue={position?.description} error={errors.description} />
      <FormField label="Requirements" name="requirements" as="textarea" rows={6} maxLength={5000} hint={formatHint} defaultValue={position?.requirements} error={errors.requirements} />
      <div className="flex items-center gap-3">
        <input id="isOpen" name="isOpen" type="checkbox" defaultChecked={position?.isOpen ?? true} className="size-5 accent-accent" />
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
