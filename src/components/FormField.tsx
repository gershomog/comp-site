import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

const control =
  'mt-1.5 block w-full rounded-md border border-control bg-white px-3.5 py-2.5 text-ink aria-invalid:border-danger aria-invalid:ring-1 aria-invalid:ring-danger';

type Common = { label: string; name: string; error?: string; hint?: string; optional?: boolean };
type Props = Common &
  (
    | ({ as?: 'input' } & InputHTMLAttributes<HTMLInputElement>)
    | ({ as: 'textarea' } & TextareaHTMLAttributes<HTMLTextAreaElement>)
    | ({ as: 'select'; children: ReactNode } & SelectHTMLAttributes<HTMLSelectElement>)
  );

export function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={id} className="mt-1.5 text-sm font-medium text-danger">
      {error}
    </p>
  ) : null;
}

export function FormField({ label, name, error, hint, optional, as = 'input', ...rest }: Props) {
  const described = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined;
  const shared = {
    id: name,
    name,
    className: control,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': described,
    'aria-required': !optional,
  };
  return (
    <div>
      <label htmlFor={name} className="font-medium text-ink">
        {label}
      </label>
      {optional && <span className="text-sm"> (optional)</span>}
      {hint && (
        <p id={`${name}-hint`} className="text-sm">
          {hint}
        </p>
      )}
      {as === 'textarea' ? (
        <textarea rows={6} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...shared} />
      ) : as === 'select' ? (
        <select {...(rest as SelectHTMLAttributes<HTMLSelectElement>)} {...shared} />
      ) : (
        <input {...(rest as InputHTMLAttributes<HTMLInputElement>)} {...shared} />
      )}
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}

/** Hidden from people and screen readers. Automated spam tends to fill it in. */
export function TrapField() {
  return (
    <div aria-hidden className="absolute -left-[9999px]">
      <label htmlFor="website">Leave this empty</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormAlert({ message }: { message?: string }) {
  return message ? (
    <p role="alert" tabIndex={-1} className="rounded-md border border-danger bg-red-50 px-4 py-3 font-medium text-danger">
      {message}
    </p>
  ) : null;
}

export function FormSuccess({ title, text }: { title: string; text: string }) {
  return (
    <div role="status" tabIndex={-1} ref={(element) => element?.focus()} className="rounded-md border border-green-700 bg-green-50 p-6">
      <p className="text-xl font-semibold text-ink">{title}</p>
      <p className="mt-2 text-ink">{text}</p>
    </div>
  );
}
