import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { requireAdminGate } from '@/lib/admin/auth'

export const metadata: Metadata = {
  title: { absolute: 'Twofloww' },
  robots: { index: false, follow: false },
}

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  await requireAdminGate()
  return children
}
