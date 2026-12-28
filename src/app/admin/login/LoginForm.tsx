'use client';

import { useActionState } from 'react';
import { Button } from '@/components/Button';
import { FormAlert, FormField } from '@/components/FormField';
import { logInAction } from './actions';

export function LoginForm() {
  const [state, action, pending] = useActionState(logInAction, {});
  return (
    <form action={action} className="mt-8 space-y-5">
      <FormAlert message={state.error} />
      <FormField label="Email" name="email" type="email" autoComplete="username" defaultValue={state.email} required />
      <FormField label="Password" name="password" type="password" autoComplete="current-password" required />
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Logging in…' : 'Log in'}
      </Button>
    </form>
  );
}
