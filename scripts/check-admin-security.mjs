// Checks that the admin panel is hidden and locked, against the production build.
// Usage (no real services or accounts are touched; Supabase is faked below):
//   NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54399 NEXT_PUBLIC_SUPABASE_ANON_KEY=test npm run build
//   npm run test:security
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const PORT = 3199
const SITE = `http://localhost:${PORT}`
const SECRET = 'check-panel-7f3a91c2'
const ADMIN = 'admin@example.com'
const PASSWORD = 'correct horse battery'

let failed = 0
function check(name, ok, detail = '') {
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `  ${detail}`}`)
  if (!ok) failed++
}

// ── Fake Supabase ────────────────────────────────────────────────────────────
const confirmed = '2026-01-01T00:00:00Z'
const users = {
  [ADMIN]: { id: '1', aud: 'authenticated', email: ADMIN, email_confirmed_at: confirmed },
  'stranger@example.com': { id: '2', aud: 'authenticated', email: 'stranger@example.com', email_confirmed_at: confirmed },
}
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
const fakeJwt = (email) => `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: users[email].id, email, exp: Math.floor(Date.now() / 1000) + 3600 })}.c2ln`
const emailFrom = (req) => {
  try {
    return JSON.parse(Buffer.from(req.headers.authorization.split('.')[1], 'base64url')).email
  } catch {
    return null
  }
}

const writes = []
const supabase = createServer(async (req, res) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  const send = (status, body) => {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Range': '0-0/1' })
    res.end(JSON.stringify(body))
  }
  const url = new URL(req.url, 'http://x')
  if (url.pathname === '/auth/v1/token') {
    const { email, password } = JSON.parse(raw)
    if (!users[email] || password !== PASSWORD) return send(400, { code: 'invalid_credentials', msg: 'Invalid login credentials' })
    return send(200, { access_token: fakeJwt(email), refresh_token: 'r', token_type: 'bearer', expires_in: 3600, user: users[email] })
  }
  if (url.pathname === '/auth/v1/user') {
    const user = users[emailFrom(req)]
    return user ? send(200, user) : send(401, { msg: 'no user' })
  }
  if (url.pathname === '/auth/v1/logout') return send(200, {})
  if (req.method === 'POST' || req.method === 'PATCH' || req.method === 'DELETE') {
    writes.push({ method: req.method, table: url.pathname.split('/').pop(), email: emailFrom(req), row: raw ? [JSON.parse(raw)].flat()[0] : null })
    return req.method === 'POST' ? send(201, null) : send(200, url.search.includes('missing') ? [] : [{ id: 1 }])
  }
  if (url.pathname === '/rest/v1/contacts') {
    return send(200, [{ id: 1, name: 'Private Lead', email: 'lead@example.com', project_description: 'x', created_at: confirmed }])
  }
  return send(200, [])
})

// ── Helpers ──────────────────────────────────────────────────────────────────
const get = (path, headers = {}) => fetch(SITE + path, { redirect: 'manual', headers })
const cookiesOf = (res) => res.headers.getSetCookie()
const cookieHeader = (res) =>
  cookiesOf(res).filter((c) => !/max-age=0/i.test(c)).map((c) => c.split(';')[0]).join('; ')

/** Submits the login form the way a browser without JavaScript would. */
async function signIn(email, password, ip) {
  const headers = { 'x-forwarded-for': ip }
  const html = await (await get(`/${SECRET}/login`, headers)).text()
  const form = new FormData()
  for (const [tag] of html.matchAll(/<input type="hidden"[^>]*>/g)) {
    const attr = (name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&') ?? ''
    form.append(attr('name'), attr('value'))
  }
  form.append('email', email)
  form.append('password', password)
  const res = await fetch(`${SITE}/${SECRET}/login`, {
    method: 'POST', body: form, redirect: 'manual', headers: { ...headers, Origin: SITE },
  })
  return { res, html: await res.text() }
}

/** Calls a Server Action directly, as an attacker (or the form's JavaScript) would. */
const actionIds = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync('.next/server/server-reference-manifest.json', 'utf8')).node).map(([id, a]) => [a.exportedName, id])
)
async function callAction(name, args, path, headers = {}) {
  const res = await fetch(SITE + path, {
    method: 'POST', redirect: 'manual', body: JSON.stringify(args),
    headers: { 'Next-Action': actionIds[name], 'Content-Type': 'text/plain;charset=UTF-8', Origin: SITE, Accept: 'text/x-component', ...headers },
  })
  return res.text()
}

function startSite(env) {
  const child = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    env: { ...process.env, CLOUDINARY_CLOUD_NAME: 'x', CLOUDINARY_API_KEY: 'x', CLOUDINARY_API_SECRET: 'x', ...env },
    stdio: ['ignore', 'ignore', process.env.DEBUG ? 'inherit' : 'ignore'],
  })
  return child
}
async function ready() {
  for (let i = 0; i < 100; i++) {
    try { await get('/robots.txt'); return } catch { await new Promise((r) => setTimeout(r, 200)) }
  }
  throw new Error('The site did not start. Run `npm run build` first.')
}
async function stop(child) {
  const exited = new Promise((r) => child.once('exit', r))
  child.kill()
  await exited
}

// ── Checks ───────────────────────────────────────────────────────────────────
await new Promise((r) => supabase.listen(54399, '127.0.0.1', r))
let site = startSite({ ADMIN_PATH: SECRET, ADMIN_EMAILS: ADMIN })
try {
  await ready()

  for (const path of [
    '/admin', '/admin/', '/admin/blogs', '/admin/auth/login', '/admin/submissions',
    '/cms-panel', '/cms-panel/login', '/cms-panel/submissions', '/CMS-panel/login', '/cms%2Dpanel/login', '/%63ms-panel/submissions',
    '/cms-panel.rsc', '/cms-panel/submissions.rsc', '/cms-panel/submissions?_rsc=1', '/check-panel', `/x/${SECRET}`,
  ]) {
    let res = await get(path)
    if (res.status === 308 && path.endsWith('/')) res = await get(path.slice(0, -1))
    const body = await res.text()
    check(`404 for ${path}`, res.status === 404 && !res.headers.get('location'), `status ${res.status}`)
    check(`  and it reveals nothing`, (path.includes(SECRET) || !body.includes(SECRET)) && !body.includes('Private Lead') && !/type="password"/.test(body))
  }
  const forged = await get('/cms-panel/submissions', { 'x-admin-gate': '/cms-panel', 'x-middleware-subrequest': 'src/proxy:src/proxy:src/proxy:src/proxy:src/proxy' })
  check('404 with forged internal headers', forged.status === 404, `status ${forged.status}`)

  for (const path of ['', '/blogs', '/blogs/1', '/blogs/new', '/authors', '/authors/1', '/authors/new', '/reels', '/submissions']) {
    for (const headers of [{}, { RSC: '1' }]) {
      const res = await get(`/${SECRET}${path}`, headers)
      const body = await res.text()
      check(`signed out: ${path || '/'}${headers.RSC ? ' (RSC)' : ''} goes to sign-in`,
        res.status === 307 && res.headers.get('location')?.endsWith(`/${SECRET}/login`) && !body.includes('Private Lead'), `status ${res.status}`)
    }
  }

  const login = await get(`/${SECRET}/login`)
  const loginHtml = await login.text()
  check('sign-in page opens at the secret address', login.status === 200 && /type="password"/.test(loginHtml))
  check('  not indexed or cached', /noindex/.test(login.headers.get('x-robots-tag')) && /no-store/.test(login.headers.get('cache-control')))
  check('  no analytics', !loginHtml.includes('googletagmanager.com/gtag'))
  check('  no public header or footer', !loginHtml.includes('href="/case-studies"'))

  const stranger = await signIn('stranger@example.com', PASSWORD, '10.0.0.1')
  check('a valid account that is not on the admin list is refused', stranger.html.includes('Wrong email or password') && !cookieHeader(stranger.res))
  const forgedSession = `tf-session=base64-${b64({ access_token: fakeJwt('stranger@example.com'), refresh_token: 'r', expires_at: 9999999999, token_type: 'bearer', user: users['stranger@example.com'] })}`
  check('  even with a session cookie', (await get(`/${SECRET}/submissions`, { cookie: forgedSession })).status === 307)

  const ok = await signIn(ADMIN, PASSWORD, '10.0.0.2')
  const cookies = cookiesOf(ok.res)
  check('the admin can sign in', ok.res.status === 303 && ok.res.headers.get('location')?.endsWith(`/${SECRET}`), `status ${ok.res.status}`)
  check('  session cookie is HttpOnly, Secure, SameSite, 8 hours',
    cookies.length > 0 && cookies.every((c) => /httponly/i.test(c) && /secure/i.test(c) && /samesite=lax/i.test(c) && /max-age=(28800|0)\b/i.test(c)), cookies.map((c) => c.replace(/=[^;]*/, '=…')).join(' | '))
  const session = { cookie: cookieHeader(ok.res) }
  const leads = await get(`/${SECRET}/submissions`, session)
  const leadsHtml = await leads.text()
  check('  and sees submissions', leads.status === 200 && leadsHtml.includes('Private Lead'))
  check('  with links to the secret address', leadsHtml.includes(`href="/${SECRET}/blogs"`) && !leadsHtml.includes('href="/admin'))
  check('  but not through the internal address', (await get('/cms-panel/submissions', session)).status === 404)

  const post = { title: 'Hello', slug: 'hello', status: 'draft', content: '<p>x</p>', is_featured: true, id: 'injected' }
  const author = { full_name: 'Asha', social_links: { LinkedIn: 'https://linkedin.com/in/asha' } }
  const reel = { title: 'Teaser', video: '1-a.mp4', is_published: true, id: 'injected' }
  for (const [who, headers] of [['signed-out', {}], ['non-admin', { cookie: forgedSession }]]) {
    for (const path of [`/${SECRET}/blogs/new`, `/${SECRET}/login`, '/cms-panel/blogs/new', '/', '/admin']) {
      await callAction('saveBlog', [null, post], path, headers)
      await callAction('saveAuthor', [null, author], path, headers)
      await callAction('saveReel', [null, reel], path, headers)
      await callAction('deleteReel', ['1'], path, headers)
      await callAction('createReelUpload', ['video/mp4', 1000], path, headers)
    }
    check(`${who} visitors cannot save by calling the actions directly`, writes.length === 0, JSON.stringify(writes))
  }
  const formPath = `/${SECRET}/blogs/new`
  await callAction('saveBlog', [null, post], formPath, session)
  await callAction('saveBlog', ['1', post], formPath, session)
  await callAction('saveAuthor', [null, author], `/${SECRET}/authors/new`, session)
  check('the admin can add and edit posts and authors, as themselves',
    writes.map((w) => `${w.method} ${w.table}`).join() === 'POST blogs,PATCH blogs,POST authors' && writes.every((w) => w.email === ADMIN), JSON.stringify(writes))
  check('  with only the expected fields', writes[0]?.row.title === 'Hello' && !('id' in writes[0].row) && writes[2]?.row.social_links.linkedin === 'https://linkedin.com/in/asha')
  check('  a save that changes nothing is reported', (await callAction('saveBlog', ['missing', post], formPath, session)).includes('Nothing was saved'))
  const before = writes.length
  const badLink = await callAction('saveAuthor', [null, { full_name: 'x', social_links: { x: 'javascript:alert(1)' } }], `/${SECRET}/authors/new`, session)
  check('  and unsafe links are refused', badLink.includes('must start with http') && writes.length === before)
  const reelsPath = `/${SECRET}/reels`
  await callAction('saveReel', [null, reel], reelsPath, session)
  check('  the admin can add a reel, with only the expected fields', writes.at(-1).table === 'reels' && writes.at(-1).row.is_published === true && !('id' in writes.at(-1).row))
  const beforeReels = writes.length
  for (const video of ['javascript:alert(1)', 'https://evil.example/x.mp4', '../x.mp4', 'https://www.instagram.com/reel/x']) await callAction('saveReel', [null, { ...reel, video }], reelsPath, session)
  await callAction('createReelUpload', ['text/html', 1000], reelsPath, session)
  await callAction('createReelUpload', ['video/mp4', 99 * 1024 * 1024], reelsPath, session)
  check('  and unsafe reel links, file types and sizes are refused', writes.length === beforeReels, JSON.stringify(writes.slice(beforeReels)))
  const signOut = await fetch(`${SITE}/${SECRET}`, {
    method: 'POST', redirect: 'manual', body: '[]', headers: { ...session, 'Next-Action': actionIds.signOut, 'Content-Type': 'text/plain;charset=UTF-8', Origin: SITE },
  })
  check('signing out clears the session cookie', cookiesOf(signOut).some((c) => c.startsWith('tf-session=;') && /max-age=0/i.test(c)), String(cookiesOf(signOut)))

  let last
  for (let i = 0; i < 6; i++) last = await signIn(ADMIN, 'wrong', '10.0.0.3')
  check('sixth wrong password from one visitor is blocked', last.html.includes('Too many attempts'))
  check('  even with the right password', !cookieHeader((await signIn(ADMIN, PASSWORD, '10.0.0.3')).res))

  for (let i = 0; i < 6; i++) last = await signIn(ADMIN, 'wrong', `1.2.3.${i}, 10.0.0.4`)
  check('  and cannot dodge that by inventing addresses', last.html.includes('Too many attempts'))

  const upload = async (folder, headers = {}) => {
    const form = new FormData()
    form.append('file', new File(['x'], 'x.exe', { type: 'application/x-msdownload' }))
    if (folder) form.append('folder', folder)
    return (await fetch(`${SITE}/api/upload`, { method: 'POST', body: form, headers })).status
  }
  check('visitors cannot upload to admin or made-up folders', (await upload('blog-covers')) === 403 && (await upload('anything')) === 403)
  // 400 = got past the folder check and was refused for its file type.
  check('contact form and admin uploads still work', (await upload()) === 400 && (await upload('blog-covers', session)) === 400)

  for (const path of ['/robots.txt', '/llms.txt', '/sitemap.xml', '/']) {
    const res = await get(path)
    const body = await res.text()
    check(`${path} works and does not mention the panel`, res.status === 200 && !/\/admin\b|cms-panel/.test(body) && !body.includes(SECRET), `status ${res.status}`)
  }

  const files = (dir) => readdirSync(dir, { withFileTypes: true, recursive: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name))
  const leaks = files('.next/static').filter((f) => /ADMIN_PATH|ADMIN_EMAIL/.test(readFileSync(f, 'latin1')))
  check('admin settings are not in the browser code', leaks.length === 0, leaks.join(', '))

  // The same build must follow a new address, and shut the panel when it has none.
  await stop(site)
  site = startSite({ ADMIN_PATH: 'another-address-42', ADMIN_EMAILS: ADMIN })
  await ready()
  check('changing ADMIN_PATH moves the panel', (await get('/another-address-42/login')).status === 200 && (await get(`/${SECRET}/login`)).status === 404)
  for (const weak of ['', 'admin', 'case-studies']) {
    await stop(site)
    site = startSite({ ADMIN_PATH: weak, ADMIN_EMAILS: ADMIN })
    await ready()
    check(`ADMIN_PATH="${weak}" switches the panel off`, (await get(`/${weak || 'cms-panel'}/login`)).status === 404 && (await get('/')).status === 200)
  }
} finally {
  await stop(site)
  supabase.closeAllConnections()
  supabase.close()
}
console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed')
process.exit(failed ? 1 : 0)
