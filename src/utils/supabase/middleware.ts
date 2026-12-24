import { createServerClient } from '@supabase/ssr'
import type { NextRequest, NextResponse } from 'next/server'
import type { User } from '@supabase/supabase-js'
import { sessionCookieName, sessionCookieOptions } from './cookies'

/**
 * Refreshes the Supabase session for an admin request. Returns the verified user
 * and a function that copies any refreshed cookies onto the outgoing response.
 * Updated cookies are also written to `request`, so the page sees them.
 */
export async function updateSession(
  request: NextRequest
): Promise<{ user: User | null; applyCookies: (response: NextResponse) => NextResponse }> {
  let pending: { name: string; value: string; options: Parameters<typeof sessionCookieOptions>[0] }[] = []

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions: { name: sessionCookieName },
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          pending = [...pending, ...cookiesToSet]
        },
      },
    }
  )

  // Don't add logic between createServerClient and getUser(): it makes random
  // sign-outs very hard to debug.
  const { data } = await supabase.auth.getUser()

  return {
    user: data.user,
    applyCookies: (response) => {
      pending.forEach(({ name, value, options }) => response.cookies.set(name, value, sessionCookieOptions(options)))
      return response
    },
  }
}
