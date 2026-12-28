import { AdminTable } from '@/components/AdminTable';
import { Button } from '@/components/Button';
import { SampleLabel } from '@/components/SampleLabel';
import { listPositions } from '@/lib/positions';
import { requireAdmin } from '@/lib/require-admin';

export default async function PositionsPage() {
  await requireAdmin();
  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl">Positions</h1>
        <Button href="/admin/positions/new">Add a position</Button>
      </div>
      <AdminTable
        headings={['Title', 'Department', 'Location', 'Status']}
        rows={listPositions().map((p) => ({
          id: p.id,
          href: `/admin/positions/${p.id}`,
          name: p.title,
          cells: [
            p.department,
            p.location,
            <span key="status" className="flex flex-wrap items-center gap-2">
              {p.isOpen ? <strong className="font-semibold text-ink">Open</strong> : 'Closed'}
              {p.isSample && <SampleLabel text="Sample" />}
            </span>,
          ],
        }))}
        empty="No positions yet. Add the first one to show it on the Careers page."
      />
    </>
  );
}
