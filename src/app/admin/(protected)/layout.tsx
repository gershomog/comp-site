import Link from 'next/link';
import type { ReactNode } from 'react';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { NavLink } from '@/components/NavLink';
import { site } from '@/config/site';
import { requireAdmin } from '@/lib/require-admin';
import { logOutAction } from '../login/actions';

const links = [
  { href: '/admin/positions', label: 'Positions' },
  { href: '/admin/applications', label: 'Applications' },
  { href: '/admin/messages', label: 'Messages' },
];

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <>
      <header className="border-b border-line bg-white">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-2 py-4">
          <Link href="/admin" className="font-bold text-ink">
            {site.name} admin
          </Link>
          <nav aria-label="Admin" className="flex flex-wrap gap-x-6">
            {links.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-4 sm:ml-auto">
            <span className="text-sm wrap-anywhere">{admin.email}</span>
            <form action={logOutAction}>
              <Button type="submit" variant="secondary">
                Log out
              </Button>
            </form>
          </div>
        </Container>
      </header>
      <main>
        <Container className="py-10">{children}</Container>
      </main>
    </>
  );
}
