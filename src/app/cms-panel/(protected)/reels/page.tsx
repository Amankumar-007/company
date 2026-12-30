import ReelsManager from '@/components/Admin/ReelsManager'
import { requireAdmin } from '@/lib/admin/auth'
import { reelFileUrl } from '@/lib/reels'

export default async function AdminReelsPage() {
  const { supabase } = await requireAdmin()

  const { data, error } = await supabase
    .from('reels')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  const reels = (data ?? []).map((r) => ({ ...r, videoUrl: reelFileUrl(r.video), posterUrl: reelFileUrl(r.poster) }))

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-zinc-200">
        <h2 className="text-3xl font-bold font-space-grotesk text-zinc-900 tracking-tight">Reels</h2>
        <p className="text-zinc-500 mt-1 text-sm">Upload vertical videos here. Published reels appear on the Reels page and the homepage.</p>
      </div>
      {error ? (
        <p role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
          Reels could not be loaded: {error.message}. If this is the first time, run docs/supabase-reels.sql in Supabase → SQL Editor.
        </p>
      ) : (
        <ReelsManager reels={reels} />
      )}
    </div>
  )
}
