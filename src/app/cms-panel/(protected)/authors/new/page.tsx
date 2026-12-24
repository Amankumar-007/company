import AuthorForm from '@/components/Admin/AuthorForm'
import { requireAdmin } from '@/lib/admin/auth'

export default async function NewAuthorPage() {
  const { adminPath } = await requireAdmin()
  return <AuthorForm adminPath={adminPath} />
}
