'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { login, logout, SESSION_COOKIE, SESSION_MS } from '@/lib/auth';
import { checkRateLimit, clearRateLimit, clientKey } from '@/lib/rate-limit';
import { textFields } from '@/lib/validation';

export type LoginState = { error?: string; email?: string };

const WINDOW_MS = 15 * 60 * 1000;

export async function logInAction(_previous: LoginState, form: FormData): Promise<LoginState> {
  const { email, password } = textFields(form, ['email', 'password']);
  const { key, shared } = clientKey(await headers());
  const accountKey = `login:${key}:${email.trim().toLowerCase()}`;
  // One limit for guessing a single account, and one for trying many accounts.
  const allowed =
    checkRateLimit(`login:${key}`, shared ? 200 : 50, WINDOW_MS) && checkRateLimit(accountKey, shared ? 20 : 5, WINDOW_MS);
  if (!allowed) return { email, error: 'Too many attempts. Please wait 15 minutes and try again.' };

  const token = password.length <= 200 ? await login(email, password) : null;
  if (!token) return { email, error: 'Email or password is incorrect.' };

  clearRateLimit(accountKey);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.SITE_URL?.startsWith('https') ?? false,
    path: '/admin',
    maxAge: SESSION_MS / 1000,
  });
  redirect('/admin');
}

export async function logOutAction(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) logout(token);
  store.delete({ name: SESSION_COOKIE, path: '/admin' });
  redirect('/admin/login');
}
