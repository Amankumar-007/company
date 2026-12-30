'use client'

import { Fragment, useState } from 'react'

/**
 * Heading text whose letters hop when the pointer passes over them (see .bouncy).
 * It stays plain text until a mouse first reaches it, which keeps pages light and
 * headings clean for search engines.
 */
export default function BouncyText({ children }: { children: string }) {
  const [split, setSplit] = useState(false)
  if (!split) {
    return (
      <span className="bouncy" onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSplit(true) }}>{children}</span>
    )
  }
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="bouncy">
        {children.split(' ').map((word, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((letter, j) => <span key={j}>{letter}</span>)}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  )
}
