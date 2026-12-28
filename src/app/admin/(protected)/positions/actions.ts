'use server';

import { redirect } from 'next/navigation';
import { createPosition, deletePosition, updatePosition } from '@/lib/positions';
import { requireAdmin } from '@/lib/require-admin';
import { fieldErrors, positionSchema, textFields, type FieldErrors } from '@/lib/validation';

export type PositionState = { errors: FieldErrors };

/** Saves changes to an existing position, or creates a new one when there is no id. */
export async function savePositionAction(id: number | null, _previous: PositionState, form: FormData): Promise<PositionState> {
  await requireAdmin();
  const parsed = positionSchema.safeParse(
    textFields(form, ['title', 'department', 'location', 'jobType', 'description', 'requirements', 'isOpen']),
  );
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (id === null) createPosition(parsed.data);
  else updatePosition(id, parsed.data);
  redirect('/admin/positions');
}

export async function deletePositionAction(id: number): Promise<void> {
  await requireAdmin();
  deletePosition(id);
  redirect('/admin/positions');
}
