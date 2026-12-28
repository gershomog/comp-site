'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { deleteMessage, setMessageHandled } from '@/lib/messages';
import { requireAdmin } from '@/lib/require-admin';

export async function setHandledAction(id: number, handled: boolean): Promise<void> {
  await requireAdmin();
  setMessageHandled(id, handled);
  revalidatePath('/admin/messages', 'layout');
}

export async function deleteMessageAction(id: number): Promise<void> {
  await requireAdmin();
  deleteMessage(id);
  redirect('/admin/messages');
}
