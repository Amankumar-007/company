'use client'

import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Reel } from '@/lib/reels'

/** Full-screen player with sound. Arrow keys and swipes change reel, Esc closes. */
export default function ReelPlayer({ reels, index, onChange }: { reels: Reel[]; index: number | null; onChange: (index: number | null) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const open = index !== null
  const reel = open ? reels[index] : null
  const step = (by: number) => { if (open) onChange((index + by + reels.length) % reels.length) }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return
    dialog.showModal()
    closeRef.current?.focus() // not the video, so the arrow keys change reel
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = overflow
      dialog.close()
    }
  }, [open])

  const arrow = 'jelly hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black sm:flex'

  return (
    <dialog
      ref={dialogRef}
      aria-label={reel ? reel.title : 'Reel'}
      data-lenis-prevent
      onCancel={(e) => { e.preventDefault(); onChange(null) }}
      onClick={(e) => { if (e.target === e.currentTarget) onChange(null) }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return // arrows seek there
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
      onTouchStart={(e) => { swipeStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        const start = swipeStart.current
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.x
        const dy = e.changedTouches[0].clientY - start.y
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 text-white backdrop:bg-black/85"
    >
      {reel && (
        <div className="flex items-center gap-6">
          {reels.length > 1 && <button type="button" onClick={() => step(-1)} aria-label="Previous reel" className={arrow}><ChevronLeft /></button>}
          <div className="reel-pop">
            <div className="relative overflow-hidden rounded-3xl bg-black" style={{ width: 'min(92vw, calc((100dvh - 9rem) * 9 / 16))' }}>
              <video key={reel.id} src={reel.video} poster={reel.poster || undefined} controls autoPlay loop playsInline className="block aspect-[9/16] w-full object-contain" />
              <button ref={closeRef} type="button" onClick={() => onChange(null)} aria-label="Close" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="h-20 pt-3" style={{ width: 'min(92vw, calc((100dvh - 9rem) * 9 / 16))' }}>
              <p className="truncate font-semibold">{reel.title}</p>
              {reel.caption && <p className="line-clamp-2 text-sm text-zinc-300">{reel.caption}</p>}
            </div>
          </div>
          {reels.length > 1 && <button type="button" onClick={() => step(1)} aria-label="Next reel" className={arrow}><ChevronRight /></button>}
        </div>
      )}
    </dialog>
  )
}
