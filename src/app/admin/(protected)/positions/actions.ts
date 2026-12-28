'use server';

import { redirect } from 'next/navigation';
import { createPosition, deletePosition, updatePosition } from '@/lib/positions';
import { requireAdmin } from '@/lib/require-admin';
import { fieldErrors, positionSchema, textFields, type FieldErrors } from '@/lib/validation';

/** What was typed is returned too, so the form can show it again when the page reloads without scripts. */
export type PositionState = { errors: FieldErrors; values?: Record<string, string> };

/** Saves changes to an existing position, or creates a new one when there is no id. */
export async function savePositionAction(id: number | null, _previous: PositionState, form: FormData): Promise<PositionState> {
  await requireAdmin();
  const values = textFields(form, ['title', 'department', 'location', 'jobType', 'description', 'requirements', 'isOpen']);
  const parsed = positionSchema.safeParse(values);
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };
  if (id === null) createPosition(parsed.data);
  else if (!updatePosition(id, parsed.data))
    return { errors: { form: 'This position was deleted, so it could not be saved. Copy the text into a new position to keep it.' }, values };
  redirect('/admin/positions');
}

export async function deletePositionAction(id: number): Promise<void> {
  await requireAdmin();
  deletePosition(id);
  redirect('/admin/positions');
}
