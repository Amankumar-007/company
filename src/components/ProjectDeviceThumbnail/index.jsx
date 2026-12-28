'use client';
import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useCursor } from '@/components/Cursor';

const ProjectDeviceThumbnail = ({
  desktopImage,
  mobileImage,
  title,
  domain = '',
  isHovered = false,
  className = '',
  priority = false,
}) => {
  const [activeView, setActiveView] = useState('desktop'); // 'desktop' | 'mobile'
  const { setCursorHover } = useCursor();

  const hasBoth = Boolean(desktopImage && mobileImage);

  const handleSwitcherEnter = useCallback((e) => {
    e.stopPropagation();
    if (setCursorHover) {
      setCursorHover(false);
    }
  }, [setCursorHover]);

  const handleSwitcherLeave = useCallback((e) => {
    e.stopPropagation();
    if (setCursorHover && isHovered) {
      setCursorHover(true, 'Explore', 80, '#000000');
    }
  }, [setCursorHover, isHovered]);

  return (
    <div
      className={`relative w-full h-full select-none rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-950 border border-neutral-200/90 shadow-md group ${className}`}
    >
      {/* ── Floating Domain Badge (Minimalist Glass Pill) ── */}
      {domain && (
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-30 pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-mono font-medium tracking-tight text-white/90">
            {domain}
          </span>
        </div>
      )}

      {/* ── Independent View Toggle Switcher (No Clunky Top Strip) ── */}
      {hasBoth && (
        <div
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={handleSwitcherEnter}
          onMouseLeave={handleSwitcherLeave}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 z-30 inline-flex items-center p-1 rounded-full bg-black/65 backdrop-blur-xl border border-white/20 shadow-lg cursor-default"
          role="tablist"
          aria-label="Device view options"
        >
          <button
            type="button"
            role="tab"
            aria-label="Desktop view"
            aria-selected={activeView === 'desktop'}
            onClick={(e) => {
              e.stopPropagation();
              setActiveView('desktop');
            }}
            onMouseEnter={(e) => {
              handleSwitcherEnter(e);
              setActiveView('desktop');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${activeView === 'desktop'
              ? 'bg-white text-black shadow-md scale-100'
              : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span className="hidden xs:inline">Desktop</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-label="Mobile view"
            aria-selected={activeView === 'mobile'}
            onClick={(e) => {
              e.stopPropagation();
              setActiveView('mobile');
            }}
            onMouseEnter={() => setActiveView('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${activeView === 'mobile'
              ? 'bg-white text-black shadow-md scale-100'
              : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="2" width="14" height="20" rx="3" />
              <line x1="12" y1="18" x2="12" y2="18.01" />
            </svg>
            <span className="hidden xs:inline">Mobile</span>
          </button>
        </div>
      )}

      {/* ── Main Canvas (Edge-to-Edge Screen, Independent Presentation) ── */}
      <AnimatePresence mode="wait">
        {activeView === 'desktop' ? (
          /* Desktop Screen: Pure edge-to-edge high-res canvas */
          <motion.div
            key="desktop-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full h-full overflow-hidden bg-neutral-950"
          >
            {desktopImage && (
              <Image
                src={desktopImage}
                alt={`${title} desktop view`}
                fill
                priority={priority}
                className={`object-cover object-top transition-transform duration-700 ease-out will-change-transform ${isHovered ? 'scale-[1.03]' : 'scale-100'
                  }`}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
            )}
            {/* Subtle glass reflection & depth scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />
          </motion.div>
        ) : (
          /* Mobile Screen: Centered standalone smartphone chassis */
          <motion.div
            key="mobile-view"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full h-full flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 overflow-hidden"
          >
            {/* Ambient matching backdrop glow */}
            {desktopImage && (
              <div className="absolute inset-0 pointer-events-none opacity-20 blur-3xl scale-125">
                <Image src={desktopImage} alt="" fill sizes="128px" className="object-cover" />
              </div>
            )}

            {/* Premium iPhone Chassis */}
            <div className="relative h-full max-h-[94%] aspect-[9/19] rounded-[2rem] sm:rounded-[2.4rem] p-[4px] sm:p-[6px] bg-gradient-to-b from-neutral-700 via-neutral-850 to-neutral-900 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] ring-1 ring-white/15 z-10 transition-transform duration-500 hover:scale-[1.02]">
              {/* Dynamic Island */}
              <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 w-14 sm:w-18 h-3 sm:h-3.5 bg-black rounded-full z-30 flex items-center justify-between px-2 shadow-inner">
                <div className="w-1.5 h-1.5 rounded-full bg-[#121629]" />
                <div className="w-1 h-1 rounded-full bg-[#0a2540]" />
              </div>

              {/* Mobile Screen Container */}
              <div className="relative w-full h-full rounded-[1.6rem] sm:rounded-[2rem] overflow-hidden bg-black">
                {mobileImage && (
                  <Image
                    src={mobileImage}
                    alt={`${title} mobile view`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 70vw, 30vw"
                  />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default React.memo(ProjectDeviceThumbnail);
