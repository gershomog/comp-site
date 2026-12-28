import { AdminTable } from '@/components/AdminTable';
import { formatDate } from '@/lib/format-date';
import { listMessages } from '@/lib/messages';
import { requireAdmin } from '@/lib/require-admin';

export default async function MessagesPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-8 text-3xl">Messages</h1>
      <AdminTable
        headings={['Name', 'Company', 'Subject', 'Received', 'Status']}
        rows={listMessages().map((m) => ({
          id: m.id,
          href: `/admin/messages/${m.id}`,
          name: m.name,
          cells: [
            m.company,
            m.subject,
            formatDate(m.createdAt),
            m.handled ? 'Handled' : <strong key="status" className="font-semibold text-ink">New</strong>,
          ],
        }))}
        empty="No messages yet."
      />
    </>
  );
}
