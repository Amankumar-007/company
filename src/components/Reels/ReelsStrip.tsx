'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Reel } from '@/lib/reels'
import { useOnScreen } from '@/lib/useOnScreen'
import BouncyText from '@/components/ui/BouncyText'
import ReelCard from './ReelCard'
import ReelPlayer from './ReelPlayer'

/** Homepage section: up to four reels fanned out in front of a running headline. */
export default function ReelsStrip({ reels }: { reels: Reel[] }) {
  const [playing, setPlaying] = useState<number | null>(null)
  const root = useRef<HTMLElement>(null)
  useOnScreen(root)
  const shown = reels.slice(0, 4)
  if (!shown.length) return null

  return (
    <section ref={root} className="overflow-hidden bg-[#E9E5FF] py-16 text-zinc-950 lg:py-24">
      <div className="relative">
        <div className="reel-ticker" aria-hidden="true">
          {[0, 1].map((n) => <span key={n}>Reels Reels Reels Reels&nbsp;</span>)}
        </div>
        <ul className="reel-hand relative !mx-0" style={{ '--n': shown.length } as React.CSSProperties}>
          {shown.map((reel, i) => (
            <li key={reel.id} style={{ '--i': i } as React.CSSProperties}>
              <ReelCard reel={reel} onOpen={() => setPlaying(i)} className="ring-[6px] ring-white shadow-[0_24px_50px_-12px_rgb(60_40_160/0.45)]" />
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-start justify-between gap-8 px-6 lg:mt-20 lg:flex-row lg:items-end lg:px-8">
        <div>
          <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl">
            <BouncyText>Reels made for phones</BouncyText>
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-zinc-800">
            Short vertical videos with cuts, captions and motion. Tap one to watch it with sound.
          </p>
        </div>
        <Link href="/reels" className="jelly group inline-flex shrink-0 items-center gap-3 rounded-full bg-black py-3 pl-6 pr-3 font-semibold text-white">
          Watch all reels
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C3F53C] text-black transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
      <ReelPlayer reels={shown} index={playing} onChange={setPlaying} />
    </section>
  )
}
