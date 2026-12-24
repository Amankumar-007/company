import type { SupabaseClient } from '@supabase/supabase-js'

export type AuthorOption = { id: string; full_name: string }

/** The author and category choices shown in the blog form. */
export async function getBlogFormOptions(supabase: SupabaseClient) {
  const [{ data: authors }, { data: blogs }] = await Promise.all([
    supabase.from('authors').select('id, full_name').order('full_name'),
    supabase.from('blogs').select('category'),
  ])
  return {
    authors: (authors ?? []) as AuthorOption[],
    existingCategories: Array.from(new Set((blogs ?? []).map((b) => b.category as string).filter(Boolean))),
  }
}
