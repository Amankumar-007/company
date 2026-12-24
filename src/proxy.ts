import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'
import { ADMIN_GATE_HEADER, getAdminPath, isAdminUser } from '@/lib/admin/config'
import { ADMIN_SEGMENT } from '@/lib/admin/segment'
import { getProjectById } from '@/data/projects'
import { legacyServiceIds } from '@/data/service-pages'

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  // Legacy `/project-detail?id=N` → `/case-studies/{slug}`. Done here (not in the
  // page) so crawlers get a real 308 — a redirect() from a streamed page falls
  // back to a client-side redirect with a 200 status.
  if (pathname === '/project-detail') {
    const id = searchParams.get('id')
    const project = id ? getProjectById(id) : null
    const url = request.nextUrl.clone()
    url.search = ''
    url.pathname = project ? `/case-studies/${project.slug}` : '/case-studies'
    return NextResponse.redirect(url, 308)
  }

  // Legacy `/service-detail?id=…` pages (noindexed) → indexable /services/{slug} pages
  if (pathname === '/service-detail') {
    const slug = (legacyServiceIds as Record<string, string>)[searchParams.get('id') ?? '']
    const url = request.nextUrl.clone()
    url.search = ''
    url.pathname = slug ? `/services/${slug}` : '/services'
    return NextResponse.redirect(url, 308)
  }

  return admin(request)
}

/**
 * The admin panel lives at a secret address (ADMIN_PATH). Its folder and every
 * wrong address get the site's ordinary 404, so nothing hints at the real one.
 */
async function admin(request: NextRequest) {
  const { pathname } = request.nextUrl
  const internal = `/${ADMIN_SEGMENT}`

  if (isUnder(safeDecode(pathname).toLowerCase(), internal)) {
    // No page matches two unknown segments, so this renders not-found.tsx.
    return NextResponse.rewrite(new URL('/404/not-found', request.url))
  }

  const adminPath = getAdminPath()
  // Public pages stop here: no Supabase round-trip for visitors and crawlers.
  if (!adminPath || !isUnder(pathname, adminPath)) return NextResponse.next()

  const { user, applyCookies } = await updateSession(request)
  const subPath = pathname.slice(adminPath.length)

  let response: NextResponse
  if (!isAdminUser(user) && subPath !== '/login') {
    response = NextResponse.redirect(new URL(`${adminPath}/login`, request.url))
  } else {
    const headers = new Headers(request.headers)
    headers.set(ADMIN_GATE_HEADER, adminPath)
    const url = request.nextUrl.clone()
    url.pathname = internal + subPath
    response = NextResponse.rewrite(url, { request: { headers } })
  }

  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  response.headers.set('Cache-Control', 'private, no-store')
  return applyCookies(response)
}

const isUnder = (path: string, base: string) => path === base || path.startsWith(`${base}/`)

function safeDecode(path: string): string {
  try {
    return decodeURIComponent(path)
  } catch {
    return path
  }
}

export const config = {
  // The admin address is only known at runtime, so this can't list it. Skip what
  // can never be an admin page: API routes, Next's assets and files with an
  // extension (images, fonts, robots.txt…).
  matcher: ['/((?!api/|_next/|_vercel/|.*\\.[a-zA-Z0-9]+$).*)'],
}
