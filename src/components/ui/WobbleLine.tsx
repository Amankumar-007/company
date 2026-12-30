'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';

interface WobbleLineProps {
  isFocused: boolean;
  isError?: boolean;
  onRegisterTrigger?: (trigger: (clickRatio?: number) => void) => void;
  className?: string;
  /** Text-colour classes for the line, instead of the form-field greys */
  colorClassName?: string;
  strokeWidth?: number;
}

export function WobbleLine({ isFocused, isError = false, onRegisterTrigger, className = '', colorClassName, strokeWidth }: WobbleLineProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const rafRef = useRef<number | null>(null);

  const baseY = 16;
  const flatPath = `M 0 ${baseY} L 1000 ${baseY}`;

  const triggerWobble = useCallback((clickRatio: number = 0.5) => {
    if (typeof window === 'undefined') return;

    // Check for prefers-reduced-motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (pathRef.current) {
        pathRef.current.setAttribute('d', flatPath);
      }
      return;
    }

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    const u0 = Math.min(Math.max(clickRatio, 0.08), 0.92);
    const duration = 0.85; // total wobble duration in seconds
    const startTime = performance.now();

    const steps = 24;
    const f1 = 5.0; // Fundamental frequency (Hz)
    const f2 = 10.5; // 2nd harmonic
    const f3 = 16.0; // 3rd harmonic

    // Harmonic amplitudes based on click/pluck location
    const A1 = 12 * (0.6 + 0.4 * Math.sin(Math.PI * u0));
    const A2 = 8 * Math.cos(Math.PI * u0);
    const A3 = 4 * Math.sin(3 * Math.PI * u0);

    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;

      if (elapsed >= duration) {
        if (pathRef.current) {
          pathRef.current.setAttribute('d', flatPath);
        }
        rafRef.current = null;
        return;
      }

      // Smooth decay envelope strictly zero at tau >= 1
      const tau = elapsed / duration;
      const envelope = (1 - tau) * Math.exp(-2.8 * tau);

      const t = elapsed;
      const term1 = A1 * Math.sin(2 * Math.PI * f1 * t);
      const term2 = A2 * Math.sin(2 * Math.PI * f2 * t + 0.3);
      const term3 = A3 * Math.sin(2 * Math.PI * f3 * t + 0.6);
      const pluckPulse = 6 * Math.exp(-7 * tau) * Math.sin(2 * Math.PI * 6.5 * t);

      const points: { x: number; y: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * 1000;

        const s1 = Math.sin(Math.PI * u);
        const s2 = Math.sin(2 * Math.PI * u);
        const s3 = Math.sin(3 * Math.PI * u);
        const diff = (u - u0) / 0.15;
        const bell = Math.exp(-0.5 * diff * diff) * s1;

        const dy = envelope * (s1 * term1 + s2 * term2 + s3 * term3 + bell * pluckPulse);
        points.push({ x, y: baseY + dy });
      }

      let d = `M 0 ${baseY}`;
      for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const midX = (curr.x + next.x) / 2;
        const midY = (curr.y + next.y) / 2;
        d += ` Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      }
      d += ` L 1000 ${baseY}`;

      if (pathRef.current) {
        pathRef.current.setAttribute('d', d);
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
  }, [flatPath]);

  useEffect(() => {
    if (onRegisterTrigger) {
      onRegisterTrigger(triggerWobble);
    }
  }, [onRegisterTrigger, triggerWobble]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`absolute left-0 right-0 bottom-0 pointer-events-none h-8 translate-y-1/2 overflow-visible ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 32"
        preserveAspectRatio="none"
        className={`w-full h-full overflow-visible transition-colors duration-200 ${
          colorClassName
            ? colorClassName
            : isError
            ? 'text-red-500'
            : isFocused
            ? 'text-black'
            : 'text-gray-300 group-hover:text-gray-400'
        }`}
      >
        <path
          ref={pathRef}
          d={flatPath}
          stroke="currentColor"
          strokeWidth={strokeWidth ?? (isFocused || isError ? 2.5 : 2)}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export interface WobbleInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string;
}

export function WobbleInput({
  className = '',
  containerClassName = '',
  onFocus,
  onBlur,
  onPointerDown,
  ...props
}: WobbleInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<((ratio?: number) => void) | null>(null);
  const lastPointerTrigger = useRef<number>(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLInputElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clickRatio = (e.clientX - rect.left) / rect.width;
      if (triggerRef.current) {
        triggerRef.current(clickRatio);
        lastPointerTrigger.current = performance.now();
      }
    }
    if (onPointerDown) onPointerDown(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    // If not triggered recently by pointerdown (e.g. keyboard navigation via Tab)
    if (performance.now() - lastPointerTrigger.current > 150) {
      if (triggerRef.current) {
        triggerRef.current(0.5);
      }
    }
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <div ref={containerRef} className={`relative group w-full ${containerClassName}`}>
      <input
        {...props}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onPointerDown={handlePointerDown}
        className={`w-full text-xl py-4 border-0 bg-transparent focus:outline-none placeholder-gray-400 transition-colors duration-200 ${className}`}
      />
      <WobbleLine
        isFocused={isFocused}
        onRegisterTrigger={(fn) => {
          triggerRef.current = fn;
        }}
      />
    </div>
  );
}

export interface WobbleTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  containerClassName?: string;
}

export function WobbleTextarea({
  className = '',
  containerClassName = '',
  onFocus,
  onBlur,
  onPointerDown,
  ...props
}: WobbleTextareaProps) {
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<((ratio?: number) => void) | null>(null);
  const lastPointerTrigger = useRef<number>(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLTextAreaElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const clickRatio = (e.clientX - rect.left) / rect.width;
      if (triggerRef.current) {
        triggerRef.current(clickRatio);
        lastPointerTrigger.current = performance.now();
      }
    }
    if (onPointerDown) onPointerDown(e);
  };

  const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true);
    if (performance.now() - lastPointerTrigger.current > 150) {
      if (triggerRef.current) {
        triggerRef.current(0.5);
      }
    }
    if (onFocus) onFocus(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <div ref={containerRef} className={`relative group w-full ${containerClassName}`}>
      <textarea
        {...props}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onPointerDown={handlePointerDown}
        className={`w-full text-xl py-4 border-0 bg-transparent focus:outline-none placeholder-gray-400 resize-none transition-colors duration-200 ${className}`}
      />
      <WobbleLine
        isFocused={isFocused}
        onRegisterTrigger={(fn) => {
          triggerRef.current = fn;
        }}
      />
    </div>
  );
}
