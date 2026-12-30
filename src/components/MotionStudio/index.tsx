'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Maximize, Pause, Play } from 'lucide-react';
import { motionClips } from '@/data/motion-reel';

type Layer = { track: string; items: [string, number, number][] };
type Clip = {
  id: string;
  title: string;
  use: string;
  duration: number;
  size: string;
  vertical?: boolean;
  compare?: boolean;
  layers: Layer[];
};

const clips = motionClips as unknown as Clip[];
const FPS = 30;
const TRACK_COLORS = ['bg-[#C3F53C] text-black', 'bg-[#6D5DF6] text-white', 'bg-[#DE5D26] text-white'];

const timecode = (s: number) => {
  const frames = Math.floor(s * FPS + 0.001);
  return `00:${String(Math.floor(frames / FPS)).padStart(2, '0')}:${String(frames % FPS).padStart(2, '0')}`;
};

/** A small working video editor: pick a clip, drag the playhead, compare the grade. */
export default function MotionStudio({ showServiceLink = true }: { showServiceLink?: boolean }) {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false); // a chosen clip loops; otherwise the reel plays through
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [split, setSplit] = useState(50);

  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubRef = useRef<HTMLInputElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLSpanElement>(null);
  const wantsPlay = useRef(true);
  const visible = useRef(false);

  const clip = clips[active];

  const paint = useCallback((time: number, duration: number) => {
    if (headRef.current) headRef.current.style.transform = `translateX(${Math.min(100, (time / duration) * 100)}%)`;
    if (codeRef.current) codeRef.current.textContent = timecode(time);
    if (scrubRef.current) scrubRef.current.value = String(time);
  }, []);

  // Download clips only near the viewport, and pause them when off screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wantsPlay.current = false;
    const load = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        load.disconnect();
      }
    }, { rootMargin: '300px' });
    const watch = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      const v = videoRef.current;
      if (!v) return;
      if (!e.isIntersecting) v.pause();
      else if (wantsPlay.current) v.play().catch(() => {});
    }, { threshold: 0.2 });
    load.observe(el);
    watch.observe(el);
    return () => {
      load.disconnect();
      watch.disconnect();
    };
  }, []);

  useEffect(() => {
    paint(0, clip.duration);
    if (near && visible.current && wantsPlay.current) videoRef.current?.play().catch(() => {});
  }, [active, near, clip.duration, paint]);

  useEffect(() => {
    if (!playing) return;
    let id = requestAnimationFrame(function tick() {
      const v = videoRef.current;
      if (v) paint(v.currentTime, clip.duration);
      id = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(id);
  }, [playing, clip.duration, paint]);

  const choose = (i: number) => {
    wantsPlay.current = true;
    setPicked(true);
    if (i === active) videoRef.current?.play().catch(() => {});
    setActive(i);
  };

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    wantsPlay.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const fullscreen = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (v?.requestFullscreen) v.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.(); // iPhone Safari
  };

  const scrub = (value: number) => {
    const v = videoRef.current;
    if (!v) return;
    wantsPlay.current = false;
    v.pause();
    v.currentTime = Math.min(value, clip.duration - 0.04);
    paint(value, clip.duration);
  };

  return (
    <section id="motion" className="bg-[#F6F2EB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-12">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl lg:col-span-7 lg:text-7xl">
            Motion design and video editing
          </h2>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-zinc-700">
              Logo animations, product promos, reels and full edits. These samples were made in our studio. Pick one, then drag the playhead to see how it&apos;s built.
            </p>
            {showServiceLink && (
              <Link
                href="/services/motion-design-video-editing"
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-zinc-950 underline underline-offset-4 hover:text-[#DE5D26]"
              >
                Motion design and video editing services <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        <div ref={rootRef} className="overflow-hidden rounded-3xl bg-[#0E0E11] p-2.5 text-white shadow-2xl sm:p-4 lg:rounded-[2rem]">
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-4">
            {/* Monitor */}
            {/* Taller on phones for a vertical clip, but only when picked, so auto-advance never shifts the page */}
            <div className={`relative overflow-hidden rounded-2xl bg-black lg:aspect-video ${clip.vertical && picked ? 'aspect-[4/5]' : 'aspect-video'}`}>
              <Image
                key={`still-${clip.id}`}
                src={`/motion/${clip.id}.jpg`}
                alt=""
                fill
                sizes="(min-width: 1024px) 900px, 100vw"
                className={clip.vertical ? 'scale-110 object-cover opacity-50 blur-2xl' : 'object-cover'}
              />
              <video
                key={clip.id}
                ref={videoRef}
                src={near ? `/motion/${clip.id}.mp4` : undefined}
                muted
                playsInline
                loop={picked}
                preload={near ? 'auto' : 'none'}
                aria-label={`${clip.title} sample video`}
                className="absolute inset-0 h-full w-full object-contain"
                onClick={toggle}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setActive((active + 1) % clips.length)}
              />
              {clip.compare && (
                <>
                  {/* "Before" side: flattens the graded video underneath to look like ungraded footage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 backdrop-brightness-125 backdrop-contrast-[.6] backdrop-saturate-[.3]"
                    style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${split}%` }}>
                    <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm font-bold text-black">↔</span>
                  </div>
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-black/70 px-2 py-1 text-xs">Before grade</span>
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs">After grade</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={split}
                    onChange={(e) => setSplit(Number(e.target.value))}
                    aria-label="Compare before and after colour grading"
                    className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
                  />
                </>
              )}
            </div>

            {/* Clip bin */}
            <div className="no-scrollbar flex snap-x gap-2 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-rows-6 lg:overflow-visible">
              {clips.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => choose(i)}
                  aria-pressed={i === active}
                  className={`flex w-44 shrink-0 snap-start flex-col gap-2 rounded-xl p-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#C3F53C] lg:w-auto lg:flex-row lg:items-center lg:gap-3 ${
                    i === active ? 'bg-[#C3F53C] text-black' : 'bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-black lg:w-24">
                    <Image src={`/motion/${c.id}.jpg`} alt="" fill sizes="176px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">{c.title}</span>
                    <span className={`mt-1 block text-xs leading-snug ${i === active ? 'text-black/70' : 'text-zinc-400'}`}>{c.use}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Transport */}
          <div className="mt-3 flex items-center gap-3 px-1 sm:gap-4">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause' : 'Play'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#C3F53C]"
            >
              {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
            </button>
            <span className="font-mono text-sm tabular-nums text-zinc-300">
              <span ref={codeRef} className="inline-block w-[8ch] text-[#C3F53C] [contain:strict] h-5 align-bottom leading-5">00:00:00</span> / {timecode(clip.duration)}
            </span>
            <span className="ml-auto hidden font-mono text-xs text-zinc-400 sm:inline">{clip.size} · {FPS} fps</span>
            <button
              type="button"
              onClick={fullscreen}
              aria-label="View full screen"
              className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/5 hover:bg-white/15 sm:ml-0"
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>

          {/* Timeline */}
          <div className="mt-3 grid grid-cols-[4.25rem_minmax(0,1fr)] rounded-2xl bg-black/50 p-2.5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:p-3">
            <div className="pt-6 text-xs text-zinc-400">
              {clip.layers.map((l) => (
                <div key={l.track} className="mb-1.5 flex h-9 items-center">{l.track}</div>
              ))}
            </div>
            <div className="relative">
              <div aria-hidden="true" className="relative h-6 border-b border-white/10 font-mono text-[10px] text-zinc-500">
                {Array.from({ length: clip.duration }, (_, s) => (
                  <span key={s} className="absolute bottom-0 h-full border-l border-white/15 pl-1" style={{ left: `${(s / clip.duration) * 100}%` }}>{s}s</span>
                ))}
              </div>
              {clip.layers.map((l, r) => (
                <div key={l.track} className="relative mb-1.5 h-9 rounded-md bg-white/[.04]">
                  {l.items.map(([name, from, to]) => (
                    <span
                      key={`${name}-${from}`}
                      className={`absolute inset-y-0 flex items-center overflow-hidden rounded-md border-r-2 border-[#0E0E11] px-1.5 text-[11px] font-semibold sm:px-2.5 ${TRACK_COLORS[r]}`}
                      style={{ left: `${(from / clip.duration) * 100}%`, width: `${((to - from) / clip.duration) * 100}%` }}
                    >
                      <span className="truncate">{name}</span>
                    </span>
                  ))}
                </div>
              ))}
              {/* As wide as the timeline, so moving it by a percentage needs no layout work */}
              <div ref={headRef} aria-hidden="true" className="pointer-events-none absolute inset-0 will-change-transform">
                <span className="absolute bottom-0 left-0 top-0 w-0.5 bg-white" />
                <span className="absolute -left-[5px] top-0 h-3 w-3 rounded-b-full rounded-t-sm bg-white" />
              </div>
              <input
                ref={scrubRef}
                type="range"
                min={0}
                max={clip.duration}
                step={1 / FPS}
                defaultValue={0}
                onChange={(e) => scrub(Number(e.target.value))}
                aria-label={`Scrub through ${clip.title}`}
                className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
