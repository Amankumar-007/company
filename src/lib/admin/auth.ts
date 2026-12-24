import { cache } from 'react'
import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { ADMIN_GATE_HEADER, getAdminPath, isAdminUser } from './config'

/**
 * 404 unless the request came in through the secret address. The proxy already
 * enforces this; checking the header's value again means a request that somehow
 * skips the proxy still gets nothing.
 */
export async function requireAdminGate(): Promise<string> {
  // Read the headers first: it makes the page dynamic. Otherwise a build without
  // ADMIN_PATH would bake these pages in as permanent 404s.
  const gate = (await headers()).get(ADMIN_GATE_HEADER)
  const adminPath = getAdminPath()
  if (!adminPath || gate !== adminPath) notFound()
  return adminPath
}

/** The signed-in admin, verified with Supabase (once per request), or null. */
export const getAdminUser = cache(async () => {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()
  return isAdminUser(data.user) ? data.user : null
})

/**
 * Call at the top of every admin page and Server Action. Layouts aren't enough:
 * they don't re-run on client-side navigation and don't protect actions.
 */
export async function requireAdmin() {
  const adminPath = await requireAdminGate()
  const user = await getAdminUser()
  if (!user) redirect(`${adminPath}/login`)
  return { adminPath, user, supabase: await createClient() }
}
