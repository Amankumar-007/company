import type { ReactNode } from 'react'
import AdminShell from '@/components/Admin/AdminShell'
import { requireAdmin } from '@/lib/admin/auth'

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  const { adminPath } = await requireAdmin()
  return <AdminShell adminPath={adminPath}>{children}</AdminShell>
}
