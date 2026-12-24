import { redirect } from 'next/navigation'
import LoginForm from '@/components/Admin/LoginForm'
import { getAdminUser, requireAdminGate } from '@/lib/admin/auth'

export default async function LoginPage() {
  const adminPath = await requireAdminGate()
  if (await getAdminUser()) redirect(adminPath)
  return <LoginForm />
}
