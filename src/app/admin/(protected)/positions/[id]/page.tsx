import { notFound } from 'next/navigation';
import { ConfirmButton } from '@/components/ConfirmButton';
import { getPosition } from '@/lib/positions';
import { requireAdmin } from '@/lib/require-admin';
import { deletePositionAction, savePositionAction } from '../actions';
import { PositionForm } from '../PositionForm';

export default async function EditPositionPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const position = getPosition(Number((await params).id));
  if (!position) notFound();
  return (
    <>
      <h1 className="text-3xl wrap-anywhere">Edit {position.title}</h1>
      <PositionForm position={position} action={savePositionAction.bind(null, position.id)} />
      <div className="mt-12 max-w-3xl border-t border-line pt-8">
        <p className="mb-4">To hide this position but keep it, untick “Open” and save. Deleting removes it for good. Applications are kept.</p>
        <ConfirmButton action={deletePositionAction.bind(null, position.id)} question={`Delete "${position.title}"? This cannot be undone.`}>
          Delete position
        </ConfirmButton>
      </div>
    </>
  );
}
