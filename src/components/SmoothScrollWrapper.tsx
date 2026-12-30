'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useIsAdmin } from '@/lib/admin/useIsAdmin';

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const isAdmin = useIsAdmin();

  useEffect(() => {
    if (isAdmin) return;

    let lenis: Lenis | null = null;
    let rafId: number;
    // Smooth scrolling is drawn by JavaScript, so on a slow computer it lags where
    // the browser's own scrolling wouldn't. Frames are timed while scrolling and
    // after a run of slow ones the site goes back to normal scrolling.
    let tooSlow = false;
    let last = 0;
    let slowness = 0;

    const initLenis = () => {
      // Disable smooth scroll on mobile devices and small screens (<= 768px)
      const isMobile =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        window.innerWidth <= 768 ||
        tooSlow ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (isMobile) {
        if (lenis) {
          lenis.destroy();
          lenis = null;
          lenisRef.current = null;
          cancelAnimationFrame(rafId);
        }
        return;
      }

      if (!lenis) {
        lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          touchMultiplier: 2,
          gestureOrientation: 'vertical',
          smoothWheel: true,
          syncTouch: false, // Keep touch scrolling 100% native
        });
        lenisRef.current = lenis;

        const raf = (time: number) => {
          if (lenis) {
            lenis.raf(time);
            if (lenis.isScrolling === 'smooth' && last) {
              const gap = time - last;
              if (gap < 500) slowness = Math.max(0, slowness + (gap > 30 ? 2 : -1));
              if (slowness > 40) {
                tooSlow = true;
                lenis.destroy();
                lenis = null;
                lenisRef.current = null;
                return;
              }
            }
            last = time;
            rafId = requestAnimationFrame(raf);
          }
        };
        rafId = requestAnimationFrame(raf);
      }
    };

    initLenis();

    const handleResize = () => {
      initLenis();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (lenis) {
        lenis.destroy();
      }
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
    };
  }, [isAdmin]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <LenisContext.Provider value={lenisRef.current}>
      {children}
    </LenisContext.Provider>
  );
}
