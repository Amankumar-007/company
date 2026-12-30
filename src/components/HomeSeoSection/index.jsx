'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useInView, motion } from 'framer-motion';
import RiseWords from '@/components/ui/RiseWords';
import WhyChooseUs from './WhyChooseUs';
import { Zap, Globe, BarChart3, Star } from 'lucide-react';

const disciplines = [
  {
    title: 'Digital Strategy',
    description: 'We decode complex business challenges into actionable digital roadmaps that drive growth and market dominance.',
    number: '01'
  },
  {
    title: 'Experience Design',
    description: 'Crafting intuitive, human-centric interfaces that blur the line between beautiful aesthetics and seamless functionality.',
    number: '02'
  },
  {
    title: 'Engineering',
    description: 'Building robust, scalable architectures using cutting-edge tech stacks for uncompromised performance.',
    number: '03'
  },
  {
    title: 'Growth Marketing',
    description: 'Data-driven acquisition and retention strategies to scale your brand and maximize ROI in the digital space.',
    number: '04'
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function HomeSeoSection() {
  const [bentoIndex, setBentoIndex] = useState(0);

  // Scroll triggers for text animations
  const disciplinesRef = useRef(null);
  const isDisciplinesInView = useInView(disciplinesRef, { once: true, margin: "-10%" });

  const aboutRef = useRef(null);
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-10%" });

  // Monitor mobile scroll position on bento slider to auto-update pagination dots
  const handleBentoScroll = (e) => {
    if (window.innerWidth >= 1024) return;
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const containerWidth = container.offsetWidth;
    const cards = container.children;
    if (!cards.length) return;

    let closestIndex = 0;
    let minDistance = Infinity;
    const containerCenter = scrollLeft + containerWidth / 2;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    }
    
    if (closestIndex !== bentoIndex) {
      setBentoIndex(closestIndex);
    }
  };

  return (
    <>
      {/* Local style helper to hide scrollbars on mobile snap tracks */}
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      {/* ── Capabilities ───────────────────────────────────────────── */}
      <section
        className="py-24 lg:py-32 bg-black rounded-t-[3rem] lg:rounded-t-[5rem] mt-16 border-b border-white/10"
        aria-label="Core capabilities of TwoFloww"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div ref={disciplinesRef} data-seen={isDisciplinesInView || undefined} className="max-w-3xl mb-20">
            <p className="text-orange-500 font-mono text-sm tracking-[0.2em] uppercase mb-6">
              Our Disciplines
            </p>
            <h2 className="text-3xl lg:text-5xl font-normal text-white leading-tight tracking-tight flex flex-wrap">
              <RiseWords text="We don't just build." className="mr-2 lg:mr-3" />
              <br className="w-full" />
              <RiseWords text="We architect digital dominance." start={4} className="mr-2 lg:mr-3 text-gray-500" />
            </h2>
          </div>

          {/* Desktop Grid Layout (hidden on mobile) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="hidden lg:grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-3xl overflow-hidden"
          >
            {disciplines.map((item) => (
              <motion.div
                variants={fadeInUp}
                key={item.title}
                className="bg-black p-10 lg:p-16 group hover:bg-[#0a0a0a] transition-colors duration-500 relative overflow-hidden flex flex-col"
              >
                {/* Subtle hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="text-white/10 font-mono text-4xl lg:text-5xl mb-16 font-light group-hover:text-orange-500/30 transition-colors duration-500">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-normal text-white mb-6 tracking-wide group-hover:text-orange-400 transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mobile Snap Carousel version (hidden on desktop) */}
          <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory gap-4 pb-6 no-scrollbar -mx-6 px-6">
            {disciplines.map((item) => (
              <div
                key={item.title}
                className="bg-black p-8 rounded-3xl border border-white/10 flex-shrink-0 w-[78vw] sm:w-[60vw] snap-center flex flex-col justify-between h-[280px] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none" />
                <div className="text-white/10 font-mono text-3xl mb-8 font-light">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-xl font-normal text-white mb-3 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Us / Stats Bento ────────────────────────────────── */}
      <section
        className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-white rounded-t-[3rem] lg:rounded-t-[5rem] -mt-12 lg:-mt-20 relative z-10"
        aria-label="About TwoFloww and our impact"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div ref={aboutRef} data-seen={isAboutInView || undefined} className="text-center max-w-4xl mx-auto mb-12 lg:mb-20">
            <div className="inline-flex items-center gap-3 mb-6 text-sm font-bold tracking-widest uppercase text-gray-900">
              <span className="w-2 h-2 rounded-full bg-black"></span>
              About Us
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-medium text-gray-900 leading-tight tracking-tight flex flex-wrap justify-center">
              <RiseWords text="A premier digital agency dedicated to building" className="mr-1.5 lg:mr-2" />
              
              <span className="inline-flex items-center justify-center w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-blue-500 text-white mx-2 align-middle shadow-xl shadow-blue-500/20 transform hover:scale-110 transition-transform">
                <Globe className="w-4 h-4 lg:w-6 lg:h-6" />
              </span>
              
              <RiseWords text="high-performance and" start={6} className="mr-1.5 lg:mr-2" />
              
              <span className="inline-flex items-center justify-center w-8 h-8 lg:w-12 lg:h-12 rounded-full bg-[#c3f53c] text-black mx-2 align-middle shadow-xl shadow-[#c3f53c]/20 transform hover:scale-110 transition-transform">
                <Zap className="w-4 h-4 lg:w-6 lg:h-6" />
              </span>
              
              <RiseWords text="scalable solutions." start={9} className="mr-1.5 lg:mr-2" />
            </h2>
          </div>

          {/* Desktop Bento Grid (hidden on mobile) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="hidden lg:grid grid-cols-3 gap-6"
          >
            {/* Col 1: Blue Card */}
            <motion.div variants={fadeInUp} className="relative bg-blue-600 rounded-[2rem] p-6 lg:p-8 h-[420px] overflow-hidden flex flex-col justify-between group">
              <div className="absolute inset-0">
                <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="TwoFloww Team" fill sizes="33vw" className="object-cover mix-blend-overlay opacity-50 group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="relative z-10 flex justify-between items-start">
                <span className="text-xl font-black text-white tracking-tighter">TwoFloww</span>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <BarChart3 className="w-5 h-5 text-gray-900" />
                </div>
              </div>
              <div className="relative z-10 bg-white rounded-[1.5rem] p-5 lg:p-6 shadow-2xl mt-auto translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="text-4xl lg:text-6xl font-medium text-gray-900 mb-2 tracking-tight">50+</div>
                <p className="text-gray-600 font-medium text-sm leading-relaxed">Successful digital products and campaigns delivered for global startups and enterprises.</p>
              </div>
            </motion.div>

            {/* Col 2: Gray Card */}
            <motion.div variants={fadeInUp} className="bg-[#F4F4F5] rounded-[2rem] p-6 lg:p-8 flex flex-col justify-between h-[420px]">
              <div>
                <p className="text-gray-500 font-semibold uppercase tracking-wider text-xs mb-3">Commitment to measurable ROI</p>
                <div className="text-6xl lg:text-7xl font-medium text-gray-900 tracking-tighter">100%</div>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                  <span className="text-gray-500 text-xs font-semibold ml-2">5.0 / 5.0 Rating</span>
                </div>
                <p className="text-gray-900 font-medium text-lg lg:text-xl leading-snug">
                  "Their digital strategy completely reshaped how we scale. It's fast, intelligent, and highly converting."
                </p>
              </div>
            </motion.div>

            {/* Col 3: Split Cards */}
            <motion.div variants={fadeInUp} className="flex flex-col gap-6 h-[420px]">
              {/* Green Card */}
              <div className="bg-[#c3f53c] rounded-[2rem] p-6 lg:p-8 flex-1 flex flex-col justify-between group overflow-hidden relative">
                <p className="text-gray-800 font-semibold uppercase tracking-wider text-xs relative z-10">Organic Traffic Growth</p>
                <div className="relative z-10">
                  <div className="text-5xl lg:text-6xl font-medium text-gray-900 mb-2 tracking-tighter">500k+</div>
                  <p className="text-gray-800 font-medium text-sm lg:text-base leading-tight">Monthly active users driven through our advanced SEO strategies.</p>
                </div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
              {/* Black Card */}
              <div className="bg-gray-900 rounded-[2rem] p-6 lg:p-8 flex items-center justify-between h-[100px] shadow-xl">
                <span className="text-white font-medium text-base lg:text-lg">Countries Served</span>
                <span className="text-3xl lg:text-4xl font-medium text-white tracking-tighter">10+</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Mobile Bento Carousel (hidden on desktop) */}
          <div className="block lg:hidden">
            <div 
              onScroll={handleBentoScroll}
              className="flex flex-row overflow-x-auto snap-x snap-mandatory gap-4 pb-4 no-scrollbar -mx-6 px-6"
            >
              {/* Slide 1: Blue Card */}
              <div className="relative bg-blue-600 rounded-[2rem] p-6 shrink-0 w-[82vw] snap-center h-[340px] overflow-hidden flex flex-col justify-between group">
                <div className="absolute inset-0">
                  <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="TwoFloww Team" fill sizes="82vw" className="object-cover mix-blend-overlay opacity-50" />
                </div>
                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-lg font-black text-white tracking-tighter">TwoFloww</span>
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                    <BarChart3 className="w-4 h-4 text-gray-900" />
                  </div>
                </div>
                <div className="relative z-10 bg-white rounded-[1.25rem] p-4 shadow-xl mt-auto">
                  <div className="text-3xl font-medium text-gray-900 mb-1 tracking-tight">50+</div>
                  <p className="text-gray-600 font-medium text-xs leading-relaxed">Successful digital products and campaigns delivered for global startups and enterprises.</p>
                </div>
              </div>

              {/* Slide 2: Testimonial Gray Card */}
              <div className="bg-[#F4F4F5] rounded-[2rem] p-6 shrink-0 w-[82vw] snap-center h-[340px] flex flex-col justify-between">
                <div>
                  <p className="text-gray-500 font-semibold uppercase tracking-wider text-[10px] mb-2">Commitment to measurable ROI</p>
                  <div className="text-5xl font-medium text-gray-900 tracking-tighter">100%</div>
                </div>
                <div>
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                    <span className="text-gray-500 text-[10px] font-semibold ml-1.5">5.0 Rating</span>
                  </div>
                  <p className="text-gray-900 font-medium text-base leading-snug">
                    "Their digital strategy completely reshaped how we scale. It's fast, intelligent, and highly converting."
                  </p>
                </div>
              </div>

              {/* Slide 3: Split Cards Combined */}
              <div className="shrink-0 w-[82vw] snap-center h-[340px] flex flex-col gap-4">
                {/* Green Card */}
                <div className="bg-[#c3f53c] rounded-[2rem] p-5 flex-1 flex flex-col justify-between overflow-hidden relative">
                  <p className="text-gray-800 font-semibold uppercase tracking-wider text-[10px] relative z-10">Organic Traffic Growth</p>
                  <div className="relative z-10">
                    <div className="text-3xl font-medium text-gray-900 mb-0.5 tracking-tighter">500k+</div>
                    <p className="text-gray-800 font-medium text-xs leading-tight">Monthly active users driven through our advanced SEO strategies.</p>
                  </div>
                </div>
                {/* Black Card */}
                <div className="bg-gray-900 rounded-[2rem] p-5 flex items-center justify-between h-[80px] shadow-xl">
                  <span className="text-white font-medium text-sm">Countries Served</span>
                  <span className="text-2xl font-medium text-white tracking-tighter">10+</span>
                </div>
              </div>
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center gap-1.5 mt-2">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  aria-label={`Go to bento slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    bentoIndex === idx ? 'w-5 bg-black' : 'w-1.5 bg-black/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
