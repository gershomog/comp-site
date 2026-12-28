import { AdminTable } from '@/components/AdminTable';
import { listApplications } from '@/lib/applications';
import { formatDate } from '@/lib/format-date';
import { requireAdmin } from '@/lib/require-admin';

export default async function ApplicationsPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-8 text-3xl">Applications</h1>
      <AdminTable
        headings={['Name', 'Position', 'Received']}
        rows={listApplications().map((a) => ({
          id: a.id,
          href: `/admin/applications/${a.id}`,
          name: a.name,
          cells: [a.positionTitle, formatDate(a.createdAt)],
        }))}
        empty="No applications yet."
      />
    </>
  );
}
