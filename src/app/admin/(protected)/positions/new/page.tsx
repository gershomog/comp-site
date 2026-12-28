import { requireAdmin } from '@/lib/require-admin';
import { savePositionAction } from '../actions';
import { PositionForm } from '../PositionForm';

export default async function NewPositionPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="text-3xl">Add a position</h1>
      <PositionForm action={savePositionAction.bind(null, null)} />
    </>
  );
}
