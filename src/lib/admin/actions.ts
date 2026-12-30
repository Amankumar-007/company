'use server'

import { randomBytes } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { REELS_BUCKET } from '@/lib/reels'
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

// ── Reels ────────────────────────────────────────────────────────────────────

const REEL_FILE_TYPES: Record<string, string> = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'image/jpeg': 'jpg' }
const REEL_MAX_BYTES = 50 * 1024 * 1024 // Supabase's free-plan limit per file

/**
 * One-time address the browser can send a reel file to. The file goes straight to
 * Supabase, because videos are too large to pass through a Server Action.
 */
export async function createReelUpload(type: string, size: number): Promise<{ error: string } | { error: null; url: string; path: string }> {
  const { supabase } = await requireAdmin()

  const ext = Object.hasOwn(REEL_FILE_TYPES, String(type)) ? REEL_FILE_TYPES[String(type)] : null
  if (!ext) return { error: 'Use an MP4 or WebM video. Export .mov files as MP4 first.' }
  if (!(Number(size) > 0 && Number(size) <= REEL_MAX_BYTES)) return { error: 'The file must be smaller than 50 MB.' }

  const path = `${Date.now()}-${randomBytes(4).toString('hex')}.${ext}`
  const { data, error } = await supabase.storage.from(REELS_BUCKET).createSignedUploadUrl(path)
  if (error || !data) return { error: `Supabase refused the upload: ${error?.message ?? 'unknown error'}. Check that docs/supabase-reels.sql was run with your admin email.` }
  return { error: null, url: data.signedUrl, path }
}

export async function saveReel(reelId: string | null, input: Record<string, unknown>): Promise<ActionResult> {
  const { supabase } = await requireAdmin()

  const title = text(input.title, 120)
  const video = text(input.video, 1000)
  const poster = text(input.poster, 1000)
  const order = Number(input.sort_order)
  if (!title) return { error: 'Title is required.' }
  if (!video) return { error: 'Add a video first.' }
  if (!isReelFile(video) || (poster && !isReelFile(poster))) {
    return { error: 'The video must be an uploaded file, or a direct https link to a file on Supabase or Cloudinary. Instagram and YouTube links cannot be played here.' }
  }

  const row = {
    title,
    caption: text(input.caption, 300),
    video,
    poster,
    sort_order: Number.isInteger(order) && Math.abs(order) < 100000 ? order : 0,
    is_published: input.is_published === true,
  }
  const result = save(
    reelId
      ? await supabase.from('reels').update(row).eq('id', String(reelId)).select('id')
      : await supabase.from('reels').insert([row])
  )
  if (!result.error) refreshReels()
  return result
}

export async function deleteReel(reelId: string): Promise<ActionResult> {
  const { supabase } = await requireAdmin()

  const deleted = await supabase.from('reels').delete().eq('id', String(reelId)).select('video, poster')
  const result = save(deleted)
  if (result.error) return result
  // Remove the uploaded files too; full addresses point somewhere we don't manage.
  const files = (deleted.data ?? []).flatMap((r) => [r.video, r.poster]).filter((f) => f && !isHttpUrl(f))
  if (files.length) {
    const { error } = await supabase.storage.from(REELS_BUCKET).remove(files)
    if (error) console.error('[admin] Reel deleted, but its files were not:', error.message)
  }
  refreshReels()
  return result
}

function refreshReels() {
  revalidatePath('/reels')
  revalidatePath('/')
}

// A file name in the bucket, or a file on a host the site's security policy allows.
function isReelFile(value: string): boolean {
  if (/^[\w][\w .()-]*(\/[\w][\w .()-]*)*$/.test(value)) return true
  if (!isHttpUrl(value)) return false
  const { protocol, host } = new URL(value)
  return protocol === 'https:' && [new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!).host, 'res.cloudinary.com'].includes(host)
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
