'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Edit3, EyeOff, Trash2, UploadCloud } from 'lucide-react'
import { createReelUpload, deleteReel, saveReel } from '@/lib/admin/actions'

type AdminReel = {
  id: string
  title: string
  caption: string
  video: string
  poster: string
  sort_order: number
  is_published: boolean
  videoUrl: string
  posterUrl: string
}

const EMPTY = { title: '', caption: '', video: '', poster: '', sort_order: 0, is_published: true }
const field = 'w-full px-4 py-3 bg-zinc-50/50 border border-zinc-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-orange-500/10 focus:border-[#ea580c] transition-all text-black text-base placeholder-zinc-400 outline-none'

/** A still from about one second in, used as the reel's cover. Null if the browser can't read the video. */
function makeCover(file: File): Promise<Blob | null> {
  return new Promise((resolve) => {
    const video = document.createElement('video')
    const url = URL.createObjectURL(file)
    const done = (blob: Blob | null) => {
      clearTimeout(timer)
      URL.revokeObjectURL(url)
      resolve(blob)
    }
    const timer = setTimeout(() => done(null), 10000)
    video.muted = true
    video.playsInline = true
    video.preload = 'auto'
    video.onloadeddata = () => { video.currentTime = Math.min(1, (video.duration || 2) / 2) }
    video.onseeked = () => {
      const scale = Math.min(1, 720 / video.videoWidth)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(video.videoWidth * scale)
      canvas.height = Math.round(video.videoHeight * scale)
      canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height)
      canvas.toBlob(done, 'image/jpeg', 0.8)
    }
    video.onerror = () => done(null)
    video.src = url
  })
}

async function upload(file: Blob, onProgress?: (percent: number) => void): Promise<string> {
  const target = await createReelUpload(file.type, file.size)
  if (target.error !== null) throw new Error(target.error)
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', target.url)
    xhr.setRequestHeader('content-type', file.type)
    xhr.setRequestHeader('cache-control', 'max-age=31536000')
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress?.(Math.round((e.loaded / e.total) * 100)) }
    xhr.onload = () => (xhr.status < 300 ? resolve() : reject(new Error(`Supabase refused the file (HTTP ${xhr.status}).`)))
    xhr.onerror = () => reject(new Error('The upload was interrupted. Check your connection and try again.'))
    xhr.send(file)
  })
  return target.path
}

export default function ReelsManager({ reels }: { reels: AdminReel[] }) {
  const router = useRouter()
  const formRef = useRef<HTMLFormElement>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [form, setForm] = useState(EMPTY)
  const [progress, setProgress] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)

  const set = (patch: Partial<typeof EMPTY>) => setForm((f) => ({ ...f, ...patch }))
  const reset = () => { setEditing(null); setForm(EMPTY) }

  const pickFile = async (file: File | undefined) => {
    if (!file) return
    setMessage(null)
    setProgress(0)
    try {
      const cover = await makeCover(file)
      const video = await upload(file, setProgress)
      // A reel without a cover still works, so don't lose the video over it.
      const poster = cover ? await upload(cover).catch(() => '') : ''
      setForm((f) => ({ ...f, video, poster, title: f.title || file.name.replace(/\.\w+$/, '').replace(/[-_]+/g, ' ') }))
    } catch (err) {
      setMessage({ ok: false, text: err instanceof Error ? err.message : 'Upload failed.' })
    } finally {
      setProgress(null)
    }
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    const { error } = await saveReel(editing, form)
    setBusy(false)
    if (error) return setMessage({ ok: false, text: error })
    setMessage({ ok: true, text: form.is_published ? 'Saved. It is on the website now.' : 'Saved as hidden.' })
    reset()
    router.refresh()
  }

  const remove = async (reel: AdminReel) => {
    if (!window.confirm(`Delete "${reel.title}"? The video file is deleted too and can't be recovered.`)) return
    const { error } = await deleteReel(reel.id)
    setMessage(error ? { ok: false, text: error } : { ok: true, text: 'Reel deleted.' })
    if (editing === reel.id) reset()
    router.refresh()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] items-start">
      <form ref={formRef} onSubmit={submit} className="bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-sm space-y-5">
        <h3 className="text-lg font-bold text-zinc-900">{editing ? 'Edit reel' : 'Add a reel'}</h3>

        {message && (
          <p role="status" className={`p-3 rounded-xl text-sm border ${message.ok ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>{message.text}</p>
        )}

        <label className="flex flex-col items-center justify-center gap-2 text-center border-2 border-dashed border-zinc-200 hover:border-[#ea580c] rounded-2xl p-6 cursor-pointer transition-colors focus-within:border-[#ea580c]">
          <input type="file" accept="video/mp4,video/webm" className="sr-only" disabled={progress !== null}
            onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = '' }} />
          <UploadCloud className="text-[#ea580c]" />
          <span className="font-semibold text-sm">{progress !== null ? `Uploading ${progress}%` : form.video ? 'Video ready. Choose another' : 'Choose a video'}</span>
          <span className="text-xs text-zinc-500">MP4 or WebM, up to 50 MB. Vertical 9:16 looks best.</span>
          {progress !== null && <span className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden"><span className="block h-full bg-[#ea580c] transition-[width]" style={{ width: `${progress}%` }} /></span>}
        </label>

        <label className="block text-sm font-semibold text-zinc-700">Or paste a video link
          <input className={`${field} mt-1.5`} value={form.video} onChange={(e) => set({ video: e.target.value, poster: '' })} placeholder="File name or Cloudinary link" />
        </label>
        <label className="block text-sm font-semibold text-zinc-700">Title
          <input className={`${field} mt-1.5`} required maxLength={120} value={form.title} onChange={(e) => set({ title: e.target.value })} placeholder="Cafe launch teaser" />
        </label>
        <label className="block text-sm font-semibold text-zinc-700">Caption (optional)
          <textarea className={`${field} mt-1.5`} rows={2} maxLength={300} value={form.caption} onChange={(e) => set({ caption: e.target.value })} />
        </label>
        <div className="flex items-end gap-4">
          <label className="block text-sm font-semibold text-zinc-700 w-28">Position
            <input type="number" className={`${field} mt-1.5`} value={form.sort_order} onChange={(e) => set({ sort_order: Number(e.target.value) })} />
          </label>
          <label className="flex items-center gap-2 pb-3.5 text-sm font-semibold text-zinc-700">
            <input type="checkbox" className="w-5 h-5 accent-[#ea580c]" checked={form.is_published} onChange={(e) => set({ is_published: e.target.checked })} />
            Show on website
          </label>
        </div>
        <p className="text-xs text-zinc-500">Lower positions come first.</p>
        <div className="flex gap-3">
          <button type="submit" disabled={busy || progress !== null || !form.video} className="flex-1 py-3 bg-[#ea580c] hover:bg-[#c2410c] text-white font-bold text-sm rounded-xl disabled:opacity-50 disabled:cursor-not-allowed">
            {busy ? 'Saving...' : editing ? 'Save changes' : 'Add reel'}
          </button>
          {editing && <button type="button" onClick={reset} className="px-4 py-3 border border-zinc-200 rounded-xl text-sm font-semibold">Cancel</button>}
        </div>
      </form>

      {reels.length === 0 ? (
        <p className="p-10 text-center text-zinc-500 bg-white rounded-2xl border border-dashed border-zinc-200">No reels yet. Add your first one and it will replace the samples on the Reels page.</p>
      ) : (
        <ul className="grid grid-cols-2 xl:grid-cols-3 gap-5">
          {reels.map((r) => (
            <li key={r.id} className="bg-white rounded-2xl border border-zinc-200/80 shadow-sm overflow-hidden">
              <video src={r.videoUrl} poster={r.posterUrl || undefined} controls muted playsInline preload={r.posterUrl ? 'none' : 'metadata'} className="w-full aspect-[9/16] object-cover bg-black" />
              <div className="p-4">
                <p className="font-bold text-sm text-zinc-900 truncate">{r.title}</p>
                <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">Position {r.sort_order}{!r.is_published && <><EyeOff size={12} className="ml-2" /> Hidden</>}</p>
                <div className="flex gap-2 mt-3">
                  <button type="button" onClick={() => {
                    setEditing(r.id)
                    setMessage(null)
                    setForm({ title: r.title, caption: r.caption, video: r.video, poster: r.poster, sort_order: r.sort_order, is_published: r.is_published })
                    formRef.current?.scrollIntoView({ behavior: 'smooth' })
                  }} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-zinc-100 hover:bg-zinc-200 rounded-lg"><Edit3 size={13} /> Edit</button>
                  <button type="button" onClick={() => remove(r)} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"><Trash2 size={13} /> Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
