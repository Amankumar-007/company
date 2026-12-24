import BlogForm from '@/components/Admin/BlogForm'
import { requireAdmin } from '@/lib/admin/auth'
import { getBlogFormOptions } from '@/lib/admin/blog-options'
import { notFound } from 'next/navigation'

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { adminPath, supabase } = await requireAdmin()
  
  const { data: blog } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', id)
    .single()

  if (!blog) {
    notFound()
  }

  return <BlogForm adminPath={adminPath} {...await getBlogFormOptions(supabase)} initialData={blog} blogId={blog.id} />
}
