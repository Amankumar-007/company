'use client'

import { useEffect, useRef } from 'react'
import { Play } from 'lucide-react'
import type { Reel } from '@/lib/reels'

/**
 * A 9:16 tile. With a mouse it plays on hover or focus; on touch screens it
 * plays while it's mostly on screen. Nothing downloads before that.
 */
export default function ReelCard({ reel, onOpen, className = '' }: { reel: Reel; onOpen: () => void; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  const play = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    videoRef.current?.play().catch(() => {})
  }
  const stop = () => videoRef.current?.pause()

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const touch = window.matchMedia('(hover: none)').matches
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause()
      else if (touch) play()
    }, { threshold: 0.7 })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') play() }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') stop() }}
      onFocus={play}
      onBlur={stop}
      aria-label={`Play ${reel.title}`}
      className={`group relative block w-full overflow-hidden rounded-[1.75rem] bg-zinc-900 text-left aspect-[9/16] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#DE5D26] ${className}`}
    >
      <video
        ref={videoRef}
        src={reel.poster ? reel.video : `${reel.video}#t=0.1`}
        poster={reel.poster || undefined}
        preload={reel.poster ? 'none' : 'metadata'}
        muted
        loop
        playsInline
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 text-white sm:p-5 sm:pt-20">
        <span className="block text-base font-semibold leading-snug sm:text-lg">{reel.title}</span>
      </span>
      <span className="wiggle absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#C3F53C] text-black">
        <Play className="h-4 w-4 translate-x-px fill-current" />
      </span>
    </button>
  )
}
