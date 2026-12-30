'use client'

import { useCallback, useEffect, useRef } from 'react'
import { WobbleLine } from './WobbleLine'

/**
 * A divider that behaves like a guitar string: it's plucked where the pointer
 * crosses it, and once when it scrolls into view.
 */
export default function ElasticLine({ className = '', colorClassName = 'text-zinc-300' }: { className?: string; colorClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<((ratio?: number) => void) | null>(null)
  const register = useCallback((fn: (ratio?: number) => void) => { trigger.current = fn }, [])

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      trigger.current?.(0.3)
      observer.disconnect()
    }, { rootMargin: '0px 0px -15% 0px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative h-10 ${className}`}
      onPointerEnter={(e) => {
        const box = e.currentTarget.getBoundingClientRect()
        trigger.current?.((e.clientX - box.left) / box.width)
      }}
    >
      <div className="absolute inset-x-0 top-1/2">
        <WobbleLine isFocused={false} onRegisterTrigger={register} colorClassName={colorClassName} />
      </div>
    </div>
  )
}
