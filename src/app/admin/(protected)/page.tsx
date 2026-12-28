import { requireAdmin } from '@/lib/require-admin';

export default async function AdminHomePage() {
  await requireAdmin();
  return <h1 className="text-3xl">Overview</h1>;
}
