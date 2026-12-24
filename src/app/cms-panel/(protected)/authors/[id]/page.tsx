import AuthorForm from '@/components/Admin/AuthorForm'
import { requireAdmin } from '@/lib/admin/auth'
import { notFound } from 'next/navigation'

export default async function EditAuthorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { adminPath, supabase } = await requireAdmin()

  const { data: author } = await supabase
    .from('authors')
    .select('*')
    .eq('id', id)
    .single()

  if (!author) {
    notFound()
  }

  return <AuthorForm adminPath={adminPath} initialData={author} authorId={author.id} />
}
