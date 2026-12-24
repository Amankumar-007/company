// Best-effort only: the counters live in this server instance's memory, so they
// stop floods from a single client but aren't a global limit.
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

export function ipFromHeaders(headers: Headers): string {
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}
