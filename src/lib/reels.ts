import 'server-only'

// Reels are rows in Supabase's `reels` table; the video files are in its public
// `reels` storage bucket. Set both up with docs/supabase-reels.sql.

export const REELS_BUCKET = 'reels'

export type Reel = { id: string; title: string; caption: string; video: string; poster: string }

const supabaseUrl = () => (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/+$/, '')

/** A stored value is a file name in the bucket or a full address. */
export function reelFileUrl(value: string | null | undefined): string {
  if (!value) return ''
  if (/^https:\/\//i.test(value)) return value
  return `${supabaseUrl()}/storage/v1/object/public/${REELS_BUCKET}/${value.split('/').map(encodeURIComponent).join('/')}`
}

/** Published reels in display order. Empty when there are none or the table isn't set up yet. */
export async function getReels(limit = 60): Promise<Reel[]> {
  try {
    const query = `select=id,title,caption,video,poster&is_published=is.true&order=sort_order.asc,created_at.desc&limit=${limit}`
    const res = await fetch(`${supabaseUrl()}/rest/v1/reels?${query}`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '' },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) {
      console.error(`[reels] Could not load reels (HTTP ${res.status}). Has docs/supabase-reels.sql been run?`)
      return []
    }
    const rows = (await res.json()) as Reel[]
    return rows.map((r) => ({ ...r, video: reelFileUrl(r.video), poster: reelFileUrl(r.poster) }))
  } catch (err) {
    console.error('[reels] Could not load reels:', err instanceof Error ? err.message : err)
    return []
  }
}
