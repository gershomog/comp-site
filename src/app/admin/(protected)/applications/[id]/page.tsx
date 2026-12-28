import { notFound } from 'next/navigation';
import { ConfirmButton } from '@/components/ConfirmButton';
import { DetailList } from '@/components/DetailList';
import { getApplication } from '@/lib/applications';
import { formatDate } from '@/lib/format-date';
import { requireAdmin } from '@/lib/require-admin';
import { deleteApplicationAction } from '../actions';

const link = 'font-semibold text-accent underline underline-offset-4';

export default async function ApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const application = getApplication(Number((await params).id));
  if (!application) notFound();
  const { id, name, email, phone, link: profile, message, positionTitle, resumeName, createdAt } = application;
  return (
    <>
      <h1 className="text-3xl wrap-anywhere">{name}</h1>
      <DetailList
        items={[
          ['Position', positionTitle],
          ['Received', formatDate(createdAt)],
          ['Email', <a key="email" href={`mailto:${email}`} className={link}>{email}</a>],
          ['Phone', phone],
          ['Profile link', profile && <a key="link" href={profile} target="_blank" rel="noopener noreferrer" className={link}>{profile}</a>],
          ['Message', message],
          ['Resume', <a key="resume" href={`/admin/applications/${id}/resume`} download className={link}>Download resume ({resumeName})</a>],
        ]}
      />
      <div className="mt-10">
        <ConfirmButton action={deleteApplicationAction.bind(null, id)} question={`Delete the application from ${name}, including the resume? This cannot be undone.`}>
          Delete application
        </ConfirmButton>
      </div>
    </>
  );
}
