# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server with Turbopack (http://localhost:3000)
npm run build    # production build with Turbopack
npm run start    # run the production build
npm run lint     # eslint (flat config: next/core-web-vitals + next/typescript)
npm run test:security  # checks the built admin panel is hidden and locked (see the script's header)
```

There is no test runner configured in this project; `scripts/check-admin-security.mjs` is a plain Node script that runs against the production build with a fake Supabase. Don't assume Jest/Vitest exist — check with the user before adding one.

Type-checking is **not** enforced by `next build` — `next.config.ts` sets `typescript.ignoreBuildErrors: true` to work around a Turbopack bug seen on a Next.js 16.2 canary (`routes.js` is generated after `validator.ts` tries to import it). Run `npx tsc --noEmit` manually if you need to check types; expect pre-existing errors unrelated to your change (e.g. in `CurveTransition.tsx`, `TiptapEditor.tsx`) — don't try to fix those incidentally.

## Architecture

Next.js App Router (`src/app`), Next 16 + React 19, Tailwind v4, TypeScript with `@/*` → `src/*`. Route groups: `src/app/(routes)/*` holds the public marketing site; `src/app/cms-panel/*` is a separate authenticated CMS section (see Admin panel below); `src/app/api/*` has the route handlers (`contact`, `consult`, `subscribe`, `upload`).

Source layout:
- `src/app` — routes, layouts, and Next.js metadata files (`sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`).
- `src/components` — feature/page components (PascalCase folders, `index.jsx`/`.tsx` entry per component).
- `src/common` — small shared UI primitives (Magnetic, RoundedButton).
- `src/data` — static content driving most marketing pages (see Programmatic SEO below).
- `src/lib` — content/schema generation helpers, Cloudinary upload helpers, `cn()` util.
- `src/utils/supabase` — the Supabase client factories (see Data layer below).

The codebase mixes `.jsx` and `.tsx` throughout — new files don't need to strictly be TypeScript to match existing convention, but prefer `.tsx` for new work. Note `tsconfig.json` only explicitly type-checks three `.jsx` files by name (`projects/page.jsx`, `services/page.jsx`, `app/page.jsx`) in addition to all `.ts`/`.tsx` — plain `.jsx` files elsewhere aren't type-checked at all.

### Programmatic SEO (the trickiest part of this codebase)

Location × service landing pages (`/{service}-agency-in-{location}`, ~186 SSG pages) are served by the catch-all route `src/app/(routes)/[slug]/page.jsx` and rendered with `LocationPageTemplate`. Sources:
- `src/data/locations-data.json` — locations, `brand` facts (phone, email, project counts), and the `services` list (`key`/`label`/`short`).
- `src/lib/seoTemplates.js` — titles/H1/intro/FAQs, varied deterministically via `pickVariant` (hashed off the slug, stable across builds). Titles are capped at 60 chars with a fallback chain.
- `src/data/location-service-content.js` — per-service copy (overview, deliverables, process, tech, FAQs). This is what keeps the 6 service pages in a city from being near-duplicates; give any new service its own entry.
- `src/lib/schema.js` — JSON-LD builders.

Legacy URL shapes (`web-development-company-{loc}`, `best-{service}-in-{loc}`) used to render duplicate pages; they are now 301/308-redirected to `{service}-agency-in-{loc}` in `next.config.ts` `redirects()`. `src/data/seo-locations.js`, `SeoLandingHero`, and `SeoContent` are no longer rendered by any route. When adding a location/service, `sitemap.ts` derives URLs from `locations-data.json`, so it needs no separate change — but always link internally to the canonical `-agency-in-` URL, never a redirected one.

Tech logos are self-hosted in `public/tech-icons/` via `src/lib/techIcons.ts` + `TechLogo` — don't hotlink `cdn.simpleicons.org` (it drops brands, which caused dozens of broken images).

Other data-driven sections following a simpler single-source pattern: `src/data/services.js` (services + service-detail pages, noindexed), `src/data/solutions.js` (solutions + `solutions/[slug]`), `src/data/projects.js` (projects + `case-studies/[slug]`).

### Data layer — Supabase

Only blogs (`blogs` table), authors (`authors` table), and contact form submissions (`contacts` table) are backed by Supabase Postgres. Everything else (services, solutions, projects, locations) is static data in `src/data`.

Two Supabase client factories exist, both server-only — there is deliberately no browser client:
- `src/utils/supabase/server.ts` — for Server Components, Route Handlers and Server Actions, wired to Next's `cookies()`.
- `src/utils/supabase/middleware.ts` — `updateSession()` refreshes the session in `src/proxy.ts`, **only** for admin requests; running it on every request added a Supabase auth round-trip to every public page load.

The session cookie (`src/utils/supabase/cookies.ts`) is HttpOnly and lasts 8 hours, so client code can't call Supabase as the admin. Database rules (RLS) are managed in Supabase, not here; recommended ones are in `docs/supabase-policies.sql`.

### Admin panel

- The address is the server-only `ADMIN_PATH` environment variable. `src/proxy.ts` rewrites it to `src/app/cms-panel` and answers the ordinary 404 for `/cms-panel` itself. If it's unset or weak, the panel is off.
- **Never put the address in client code, `next.config.ts` (rewrites there are published in the browser bundle), robots, sitemap or llms.txt.** Pass `adminPath` from a server page as a prop. In root-layout components use `useIsAdmin()`, not `usePathname()`.
- Every admin page **and** every Server Action must call `requireAdmin()` (`src/lib/admin/auth.ts`). It checks the address, the Supabase session, and that the confirmed email is in `ADMIN_EMAILS`. A Supabase login alone isn't enough, because sign-up may be open.
- Writes go through Server Actions in `src/lib/admin/actions.ts`, which validate their input. Login attempts are limited in memory (`src/lib/rate-limit.ts`).
- `SiteAnalytics` doesn't render on admin pages, so analytics never records the address.

### Deployment

The site runs on an Ubuntu server under PM2, behind a web server such as Nginx. `.github/workflows/deploy.yml` checks pull requests, then deploys `master` (live, port 3100) and `develop` (development, port 3101) over SSH. `scripts/deploy-on-server.sh` builds each release in its own folder, tries it on a spare port and only then switches; settings live in `shared/.env` on the server. Setup and rollback: `docs/vps-deploy.md`.

- Start it with `next start -H localhost`, not `-H 127.0.0.1`: with the latter, the admin rewrite in `src/proxy.ts` fails.
- Attempt limits read the last `X-Forwarded-For` entry and are kept in memory, so run a single process.

### Blog content

Blog HTML from the database goes through `sanitizeBlogHtml()` (`src/lib/sanitize-blog.ts`) before it is rendered. When a new editor extension outputs another tag, attribute or style, allow it there or it will disappear from the public page.

### Uploads & email

- `src/app/api/upload/route.ts` — signed upload to Cloudinary through the server. Visitors can only use the `uploads` folder; the admin folders need an admin session. `src/lib/cloudinary-upload.ts` / `cloudinary-client-upload.ts` are helper wrappers around this flow.
- `src/app/api/contact/route.ts` — writes to the `contacts` Supabase table and sends a notification email via Nodemailer (Gmail SMTP, app password in `GMAIL_APP_PASSWORD`).

### SEO/metadata conventions

Root metadata and favicon/icons config live in `src/app/layout.tsx`. Organization + WebSite JSON-LD live in `src/lib/siteSchema.ts` and are rendered **on the homepage only** (Google's recommendation; emitting them site-wide added ~15KB per page). Don't add `keywords` metadata — Google ignores it and it was removed site-wide. `BASE_URL` (`https://www.twofloww.in`) is hardcoded per-file rather than centralized — when changing the domain or brand schema, grep for `BASE_URL` and `twofloww.in` across `src/app` rather than editing one file.

Icon/favicon setup: `src/app/favicon.ico` is the real logo, referenced via `metadata.icons` in `layout.tsx`, `public/apple-touch-icon.png`, and `manifest.ts` — keep these three in sync if the logo changes. JSON-LD `logo` fields use `/brandlogo.png` (the real brand mark, also used by the Header); `public/logo.png` is an unrelated placeholder — don't reference it.

### Performance conventions (Core Web Vitals)

These were the causes of 11–20s mobile LCP and 0.8 CLS — don't reintroduce them:
- **Never hide above-the-fold content until JS runs.** Hero text uses the CSS-only `.hero-line` / `.hero-fade` classes in `globals.css` (stagger with `[animation-delay:…]`), not GSAP `fromTo` from `opacity-0` after hydration. Framer Motion heroes use `initial={false}`. No full-screen preloader on the homepage.
- **Use `next/image` with `sizes`** for anything in `public/` — many source images are 1–2MB PNG/JPG. Only the LCP image gets `priority`.
- **Reserve space for media** (e.g. `aspect-video`) so loading video/images doesn't shift layout, and don't let large videos download before they're near the viewport (`VideoComponent` uses an IntersectionObserver).
- Keep `src/app/icon.png` small (it's linked on every page) and only preload fonts that render above the fold.

### Page-weight conventions (text-to-HTML ratio)

The 186 location pages were flagged by Semrush for ≤10% text-to-HTML; they're now ~10.6–11.9%, with little headroom. To keep them there:
- `LocationPageTemplate` styles live in `LocationPageTemplate.css` (and the footer's in `Footer/footer.css`) as `@apply` rules named `lp-<section>-<n>` / `ft-<section>-<n>`. Edit the `@apply` lists there; don't paste long utility strings back into the JSX of repeated elements.
- The template receives only `locSlug` + `serviceKey` and derives its copy and JSON-LD itself — don't pass large text/props from `[slug]/page.jsx` (props are serialized into the RSC payload, duplicating the text).
- No Framer Motion in the template: scroll reveals use the CSS-only `.reveal` class (scroll-driven animation, content visible without JS). Repeated icons use the SVG `<use>` sprite; section icons are `.ico .ico-<name>` CSS masks over files in `public/icons/`.
- `src/app/not-found.tsx` renders the client `NotFoundContent` so its tree isn't embedded in every page's RSC payload.
- Check after template changes: build, then compare text vs total bytes of a few `.next/server/app/*-agency-in-*.html` files.

### Environment variables

`.env.local` (not committed) holds the settings; `.env.example` lists every name with a short explanation. Keep it up to date when adding one.
