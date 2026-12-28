import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getSessionAdmin, SESSION_COOKIE, type Admin } from './auth';

/** Call this first in every admin page and action. Visitors without a session are sent to the login page. */
export async function requireAdmin(): Promise<Admin> {
  const admin = getSessionAdmin((await cookies()).get(SESSION_COOKIE)?.value);
  if (!admin) redirect('/admin/login');
  return admin;
}
