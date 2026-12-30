'use client'

import { useState } from 'react'
import type { Reel } from '@/lib/reels'
import ReelCard from './ReelCard'
import ReelPlayer from './ReelPlayer'

export default function ReelsGrid({ reels }: { reels: Reel[] }) {
  const [playing, setPlaying] = useState<number | null>(null)
  return (
    <>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${reels.length > 3 ? 'xl:grid-cols-4' : 'max-w-5xl'}`}>
        {reels.map((reel, i) => (
          <li key={reel.id} className="reel-tile">
            <ReelCard reel={reel} onOpen={() => setPlaying(i)} />
          </li>
        ))}
      </ul>
      <ReelPlayer reels={reels} index={playing} onChange={setPlaying} />
    </>
  )
}
