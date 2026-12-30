import type { Reel } from '@/lib/reels'

// Shown on the Reels page and homepage until the first reel is published in the
// admin panel. All three were made in-house for this site.
export const reelSamples: Reel[] = [
  { id: 'sample-reel', title: 'Hook them fast', caption: 'Vertical edit with punch-in cuts and captions.', video: '/motion/reel.mp4', poster: '/motion/reel.jpg' },
  { id: 'sample-form', title: 'Liquid ring', caption: '3D loop for stage screens and stories.', video: '/motion/formv.mp4', poster: '/motion/formv.jpg' },
  { id: 'sample-cine', title: 'Last light', caption: 'Sunset colour grade.', video: '/motion/cinev.mp4', poster: '/motion/cinev.jpg' },
]
