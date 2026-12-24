'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { clearLimit, hitLimit, ipFromHeaders } from '@/lib/rate-limit'
import { requireAdmin, requireAdminGate } from './auth'
import { isAdminUser } from './config'

// Server Actions are public endpoints: each one checks access itself and treats
// its arguments as untrusted.

export type ActionResult = { error: string | null }

const LOGIN_WINDOW_MS = 15 * 60 * 1000

export async function signIn(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const adminPath = await requireAdminGate()

  const email = text(formData.get('email'), 254).toLowerCase()
  const password = formData.get('password')
  if (!email || typeof password !== 'string' || !password || password.length > 200) {
    return { error: 'Enter your email and password.' }
  }

  // Per visitor, plus a looser cap per account for attempts spread over many IPs.
  const ipKey = `login-ip:${ipFromHeaders(await headers())}`
  const emailKey = `login-email:${email}`
  const ipLimited = hitLimit(ipKey, 5, LOGIN_WINDOW_MS)
  const emailLimited = hitLimit(emailKey, 20, LOGIN_WINDOW_MS)
  if (ipLimited || emailLimited) {
    return { error: 'Too many attempts. Please try again in 15 minutes.' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error || !isAdminUser(data.user)) {
    if (!error) await supabase.auth.signOut({ scope: 'local' })
    // Same message either way, so it doesn't reveal which accounts exist.
    console.warn('[admin] Rejected sign-in:', error ? (error.code ?? error.message) : 'account is not on the admin list')
    return { error: 'Wrong email or password.' }
  }

  clearLimit(ipKey)
  clearLimit(emailKey)
  redirect(adminPath)
}

export async function signOut(): Promise<void> {
  const adminPath = await requireAdminGate()
  const supabase = await createClient()
  await supabase.auth.signOut({ scope: 'local' })
  redirect(`${adminPath}/login`)
}

export async function saveBlog(blogId: string | null, input: Record<string, unknown>): Promise<ActionResult> {
  const { supabase } = await requireAdmin()

  const title = text(input.title, 300)
  const slug = text(input.slug, 200)
  const status = text(input.status, 20)
  const coverImage = text(input.cover_image, 2000)
  const scheduledFor = text(input.scheduled_for, 40)

  if (!title) return { error: 'Title is required.' }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(slug)) return { error: 'The slug can only use letters, numbers and hyphens.' }
  if (!['draft', 'published', 'scheduled'].includes(status)) return { error: 'Unknown status.' }
  if (coverImage && !isImageUrl(coverImage)) return { error: 'The cover image must be a web address.' }
  if (scheduledFor && Number.isNaN(Date.parse(scheduledFor))) return { error: 'The scheduled date is not valid.' }

  const now = new Date().toISOString()
  const row = {
    title,
    slug,
    cover_image: coverImage,
    description: text(input.description, 5000),
    content: typeof input.content === 'string' ? input.content : '',
    author_id: text(input.author_id, 100) || null,
    meta_title: text(input.meta_title, 300),
    meta_description: text(input.meta_description, 1000),
    status,
    scheduled_for: status === 'scheduled' && scheduledFor ? new Date(scheduledFor).toISOString() : null,
    updated_at: now,
    tags: text(input.tags, 1000),
    is_featured: input.is_featured === true,
    category: text(input.category, 200) || null,
  }

  return save(
    blogId
      ? await supabase.from('blogs').update(row).eq('id', String(blogId)).select('id')
      : await supabase.from('blogs').insert([{ ...row, created_at: now }])
  )
}

export async function saveAuthor(authorId: string | null, input: Record<string, unknown>): Promise<ActionResult> {
  const { supabase } = await requireAdmin()

  const fullName = text(input.full_name, 200)
  const profileImage = text(input.profile_image, 2000)
  if (!fullName) return { error: 'Name is required.' }
  if (profileImage && !isImageUrl(profileImage)) return { error: 'The profile image must be a web address.' }

  // These become links on public blog posts, so only real web addresses are allowed.
  const socialLinks: Record<string, string> = {}
  const entries = input.social_links && typeof input.social_links === 'object' ? Object.entries(input.social_links) : []
  for (const [platform, url] of entries.slice(0, 20)) {
    if (typeof url !== 'string' || !isHttpUrl(url)) {
      return { error: `The ${text(platform, 40)} link must start with http:// or https://.` }
    }
    socialLinks[text(platform, 40).toLowerCase()] = url.trim()
  }

  const now = new Date().toISOString()
  const row = {
    full_name: fullName,
    email: text(input.email, 254),
    profile_image: profileImage,
    social_links: socialLinks,
    updated_at: now,
  }

  return save(
    authorId
      ? await supabase.from('authors').update(row).eq('id', String(authorId)).select('id')
      : await supabase.from('authors').insert([{ ...row, created_at: now }])
  )
}

function text(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function isHttpUrl(value: string): boolean {
  try {
    return ['http:', 'https:'].includes(new URL(value.trim()).protocol)
  } catch {
    return false
  }
}

// A full address, or a file in this site's own public folder.
const isImageUrl = (value: string) => isHttpUrl(value) || /^\/(?!\/)/.test(value)

function save({ data, error }: { data: unknown[] | null; error: { message: string } | null }): ActionResult {
  if (error) return { error: error.message }
  // An update that a database policy filters out isn't an error, it just changes
  // no rows. (Inserts don't ask for the row back, so their data is null.)
  return { error: data?.length === 0 ? 'Nothing was saved. The database did not accept the change.' : null }
}
