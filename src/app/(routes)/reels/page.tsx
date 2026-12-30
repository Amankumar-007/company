import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import ReelsGrid from '@/components/Reels/ReelsGrid'
import BouncyText from '@/components/ui/BouncyText'
import ElasticLine from '@/components/ui/ElasticLine'
import { reelSamples } from '@/data/reel-samples'
import { getReels } from '@/lib/reels'

const BASE_URL = 'https://www.twofloww.in'
const title = 'Reels and Short Video Editing Samples'
const description = 'Watch reels and short vertical videos by Twofloww: punchy edits, captions, motion graphics and colour grading for Instagram, YouTube Shorts and ads.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${BASE_URL}/reels` },
  openGraph: { type: 'website', url: `${BASE_URL}/reels`, title, description, images: [`${BASE_URL}/send.png`] },
}

export default async function ReelsPage() {
  const published = await getReels()
  const reels = published.length ? published : reelSamples

  return (
    <main className="bg-[#F6F2EB] text-zinc-950">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 md:pt-14 lg:px-8">
        <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
          <BouncyText>Reels</BouncyText>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-700">
          Short vertical videos for Instagram, YouTube Shorts and ads. Pick one to watch it with sound.
        </p>
        <ElasticLine className="my-6" colorClassName="text-zinc-950" />
        <ReelsGrid reels={reels} />

        <div className="mt-20 flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#C3F53C] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">Want one for your brand?</h2>
            <p className="mt-3 max-w-lg text-lg text-zinc-800">
              Send us your footage or just the idea. See everything we do in{' '}
              <Link href="/services/motion-design-video-editing" className="font-semibold underline underline-offset-4">motion design and video editing</Link>.
            </p>
          </div>
          <Link href="/contact" className="jelly group inline-flex shrink-0 items-center gap-3 rounded-full bg-black py-3 pl-6 pr-3 font-semibold text-white">
            Start a video
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C3F53C] text-black transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </main>
  )
}
