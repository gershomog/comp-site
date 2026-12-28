import { notFound } from 'next/navigation';
import { Button } from '@/components/Button';
import { ConfirmButton } from '@/components/ConfirmButton';
import { DetailList } from '@/components/DetailList';
import { formatDate } from '@/lib/format-date';
import { getMessage } from '@/lib/messages';
import { requireAdmin } from '@/lib/require-admin';
import { deleteMessageAction, setHandledAction } from '../actions';

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const message = getMessage(Number((await params).id));
  if (!message) notFound();
  const { id, name, email, company, subject, handled, createdAt } = message;
  return (
    <>
      <h1 className="text-3xl wrap-anywhere">{name}</h1>
      <DetailList
        items={[
          ['Subject', subject],
          ['Received', formatDate(createdAt)],
          ['Email', <a key="email" href={`mailto:${email}`} className="font-semibold text-accent underline underline-offset-4">{email}</a>],
          ['Company', company],
          ['Message', message.message],
        ]}
      />
      <div className="mt-10 flex flex-wrap gap-3">
        <form action={setHandledAction.bind(null, id, !handled)}>
          <Button type="submit">{handled ? 'Mark as not handled' : 'Mark as handled'}</Button>
        </form>
        <ConfirmButton action={deleteMessageAction.bind(null, id)} question={`Delete the message from ${name}? This cannot be undone.`}>
          Delete message
        </ConfirmButton>
      </div>
    </>
  );
}
