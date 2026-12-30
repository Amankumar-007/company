'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import BouncyText from '@/components/ui/BouncyText';
import ElasticLine from '@/components/ui/ElasticLine';
import { useOnScreen } from '@/lib/useOnScreen';
import './services-cards.css';

// Each card shows the work itself (a site, a chat, a clip, a ranking, an app)
// instead of an icon. `area` places it in the grid, see services-cards.css.
const services = [
  {
    area: 'web',
    title: 'Websites and web apps',
    text: 'Fast sites and platforms built with Next.js and React.',
    href: '/services/web-development',
    Visual: WebVisual,
  },
  {
    area: 'ai',
    title: 'AI and custom solutions',
    text: 'Assistants and automations that take repeat work off your team.',
    href: '/solutions/ai-machine-learning',
    Visual: AiVisual,
  },
  {
    area: 'motion',
    title: 'Motion and video',
    text: 'Logo animations, promos, reels and full edits.',
    href: '/services/motion-design-video-editing',
    Visual: MotionVisual,
  },
  {
    area: 'seo',
    title: 'SEO and growth',
    text: 'Technical SEO, content and local search that bring in leads.',
    href: '/services/seo',
    Visual: SeoVisual,
  },
  {
    area: 'mobile',
    title: 'Mobile apps',
    text: 'iOS and Android apps in Flutter and React Native.',
    href: '/services/mobile-app-development',
    Visual: MobileVisual,
  },
];

function WebVisual() {
  return (
    <div className="sc-web" aria-hidden="true">
      {['awasdhara', 'snippetsx', 'tomatoai'].map((slug) => (
        <div key={slug} className="sc-window">
          <span className="sc-dots"><i /><i /><i /></span>
          <div className="relative aspect-[16/10]">
            <Image src={`/project-shots/${slug}-desktop-20261228.jpg`} alt="" fill sizes="(min-width: 1024px) 560px, 90vw" className="object-cover object-top" />
          </div>
        </div>
      ))}
    </div>
  );
}

function AiVisual() {
  return (
    <div className="sc-ai" aria-hidden="true">
      <p className="sc-bubble sc-bubble-in">Where is my order?</p>
      <p className="sc-bubble sc-bubble-out">Out for delivery. It should reach you by 6 pm.</p>
      <p className="sc-bubble sc-bubble-in">Can I change the address?</p>
      <p className="sc-bubble sc-bubble-out sc-typing"><i /><i /><i /></p>
    </div>
  );
}

function MotionVisual() {
  const ref = useRef(null);

  // Plays only while on screen, and nothing downloads before that.
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.4 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sc-motion" aria-hidden="true">
      <video ref={ref} src="/motion/form.mp4" poster="/motion/form.jpg" muted loop playsInline preload="none" />
    </div>
  );
}

function SeoVisual() {
  return (
    <div className="sc-seo" aria-hidden="true">
      <p className="sc-search">best cafe near me</p>
      <div className="sc-results">
        <p className="sc-result sc-you"><b>Your business</b></p>
        <p className="sc-result"><i /></p>
        <p className="sc-result"><i /></p>
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="sc-mobile" aria-hidden="true">
      {['gamersground', 'tomatoai'].map((slug) => (
        <div key={slug} className="sc-phone">
          <Image src={`/project-shots/${slug}-mobile-20261228.jpg`} alt="" fill sizes="200px" className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

export default function ServicesCardsSection() {
  const root = useRef(null);
  useOnScreen(root);
  return (
    <section ref={root} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl lg:col-span-8 lg:text-7xl">
            <BouncyText>Everything you need to launch and grow</BouncyText>
          </h2>
          <p className="text-lg leading-relaxed text-zinc-700 lg:col-span-4">
            One web development company in Delhi NCR for the site, the app, the AI behind it and the videos that sell it.
          </p>
        </div>

        <ElasticLine className="my-6 lg:my-9" />

        <div className="sc-grid">
          {services.map(({ area, title, text, href, Visual }) => (
            <Link key={area} href={href} className={`sc-card sc-card-${area}`}>
              <div className="sc-copy">
                <h3 className="sc-title">{title}</h3>
                <p className="sc-text">{text}</p>
              </div>
              <span className="sc-arrow"><ArrowUpRight className="h-5 w-5" /></span>
              <Visual />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
