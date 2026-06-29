import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/server/auth';
import { readInquiries } from '@/lib/server/store';
import { getMergedApartments } from '@/lib/server/overrides';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false, follow: false }, title: 'Admin' };

export default async function AdminPage() {
  if (!isAuthenticated()) {
    redirect('/admin/login');
  }
  const [inquiries, apartments] = await Promise.all([
    readInquiries(),
    getMergedApartments(),
  ]);

  return <AdminDashboard initialInquiries={inquiries} initialApartments={apartments} />;
}
