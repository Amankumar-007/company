// Server-side settings for the admin panel. Nothing here may be imported from a
// Client Component or renamed to NEXT_PUBLIC_*: that would publish the address.

/** Set by the proxy on requests that arrived through the secret address. */
export const ADMIN_GATE_HEADER = 'x-admin-gate'

// Long enough not to be guessed, and with a digit so it can't be the name of a
// real page such as `case-studies`.
const VALID_PATH = /^(?=.*\d)[a-z0-9]+(?:-[a-z0-9]+)*$/

let warned = false

/**
 * The admin address as a path (`/…`), read from ADMIN_PATH on the server.
 * Returns null when it is unset or too weak, which switches the panel off.
 */
export function getAdminPath(): string | null {
  const value = (process.env.ADMIN_PATH ?? '').trim().replace(/^\/+|\/+$/g, '')
  if (value.length >= 16 && value.length <= 64 && VALID_PATH.test(value)) return `/${value}`
  if (!warned) {
    warned = true
    console.error(
      '[admin] The admin panel is OFF: ADMIN_PATH must be 16-64 lowercase letters, digits and single hyphens, with at least one digit.'
    )
  }
  return null
}

/** Emails allowed into the panel: ADMIN_EMAILS (comma-separated), else ADMIN_EMAIL. */
function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
}

/**
 * A Supabase account alone isn't enough: the public key lets anyone call sign-up,
 * so the (confirmed) email must also be on the allow-list. Empty list = nobody.
 */
export function isAdminUser(user: { email?: string; email_confirmed_at?: string } | null | undefined): boolean {
  if (!user?.email || !user.email_confirmed_at) return false
  return getAdminEmails().includes(user.email.toLowerCase())
}
