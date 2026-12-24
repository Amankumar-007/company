'use client'

import { useSelectedLayoutSegment } from 'next/navigation'
import { ADMIN_SEGMENT } from './segment'

/**
 * True on admin pages. For components rendered by the root layout only: it looks
 * at the route folder, because the admin URL is secret and must not be in client code.
 */
export function useIsAdmin(): boolean {
  return useSelectedLayoutSegment() === ADMIN_SEGMENT
}
