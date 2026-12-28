import Link from 'next/link';
import { listApplications } from '@/lib/applications';
import { listMessages } from '@/lib/messages';
import { listOpenPositions } from '@/lib/positions';
import { requireAdmin } from '@/lib/require-admin';

export default async function AdminHomePage() {
  await requireAdmin();
  const counts = [
    { href: '/admin/positions', label: 'Open positions', count: listOpenPositions().length },
    { href: '/admin/applications', label: 'Applications', count: listApplications().length },
    { href: '/admin/messages', label: 'Messages to handle', count: listMessages().filter((m) => !m.handled).length },
  ];
  return (
    <>
      <h1 className="text-3xl">Overview</h1>
      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {counts.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block rounded-md border border-line p-6 hover:border-accent">
              <span className="block text-4xl font-semibold text-ink">{item.count}</span>
              <span className="mt-1 block">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
