// The counters live in this process's memory: they restart with it, and they'd
// be counted separately if the site ever ran as several processes.
const hits = new Map<string, number[]>()

/** Records a hit for `key` and returns true once it goes over `max` in the window. */
export function hitLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now()
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k)
  return recent.length > max
}

export function clearLimit(key: string): void {
  hits.delete(key)
}

/**
 * The visitor's address. The web server in front of the site adds the real one at
 * the END of X-Forwarded-For; anything before it was sent by the visitor and can be
 * made up, which would dodge the limits. Needs the Nginx lines in docs/vps-deploy.md.
 */
export function ipFromHeaders(headers: Headers): string {
  return headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'unknown'
}
