import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { sessionCookieName, sessionCookieOptions } from './cookies'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: { name: sessionCookieName },
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, sessionCookieOptions(options))
            )
          } catch {
            // Called from a Server Component, which can't set cookies. The proxy
            // refreshes the session for admin pages, so this can be ignored.
          }
        },
      },
    }
  )
}
