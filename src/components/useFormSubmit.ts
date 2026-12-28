'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { FieldErrors } from '@/lib/validation';

const unreachable = 'We could not send this. Check your connection and try again.';

/** Sends a form in the background, keeping what was typed when something needs fixing. */
export function useFormSubmit(url: string, check?: (form: HTMLFormElement) => FieldErrors) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const busy = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length === 0) return;
    const form = formRef.current;
    (form?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? form?.querySelector<HTMLElement>('[role="alert"]'))?.focus();
  }, [errors]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const problems = check?.(event.currentTarget) ?? {};
    if (Object.keys(problems).length > 0) return setErrors(problems);

    busy.current = true;
    setPending(true);
    try {
      const response = await fetch(url, { method: 'POST', body: new FormData(event.currentTarget) });
      if (response.ok) setSent(true);
      else setErrors((await response.json()).errors ?? { form: unreachable });
    } catch {
      setErrors({ form: unreachable });
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return { formRef, onSubmit, errors, pending, sent };
}
