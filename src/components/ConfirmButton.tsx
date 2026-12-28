'use client';

import type { ReactNode } from 'react';

type Props = { action: () => Promise<void>; question: string; children: ReactNode };

/** A button for things that cannot be undone. Asks first. */
export function ConfirmButton({ action, question, children }: Props) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(question)) event.preventDefault();
      }}
    >
      <button
        type="submit"
        className="min-h-11 rounded-md border border-danger bg-white px-5 py-2.5 text-[0.95rem] font-semibold text-danger transition-colors hover:bg-red-50"
      >
        {children}
      </button>
    </form>
  );
}
