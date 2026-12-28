'use server';

import { redirect } from 'next/navigation';
import { deleteApplication } from '@/lib/applications';
import { requireAdmin } from '@/lib/require-admin';

export async function deleteApplicationAction(id: number): Promise<void> {
  await requireAdmin();
  deleteApplication(id);
  redirect('/admin/applications');
}
