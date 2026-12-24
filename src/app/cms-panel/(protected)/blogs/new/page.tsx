import BlogForm from '@/components/Admin/BlogForm'
import { requireAdmin } from '@/lib/admin/auth'
import { getBlogFormOptions } from '@/lib/admin/blog-options'

export default async function NewBlogPage() {
  const { adminPath, supabase } = await requireAdmin()
  return <BlogForm adminPath={adminPath} {...await getBlogFormOptions(supabase)} />
}
