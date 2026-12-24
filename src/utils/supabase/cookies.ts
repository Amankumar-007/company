import type { CookieOptions } from '@supabase/ssr'

// The session is only ever read on the server, so page scripts can't touch it.
// It ends after 8 hours without activity (Supabase's default is 400 days).
const SESSION_MAX_AGE = 60 * 60 * 8

export const sessionCookieName = 'tf-session'

export function sessionCookieOptions(options: CookieOptions): CookieOptions {
  return {
    ...options,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: options.maxAge === 0 ? 0 : SESSION_MAX_AGE,
  }
}
