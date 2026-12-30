'use client'

import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { useIsAdmin } from '@/lib/admin/useIsAdmin'

/**
 * Google and Vercel analytics, except on admin pages: they would record the secret
 * address. Vercel's script only exists on Vercel; on any other server it's a 404.
 */
export default function SiteAnalytics({ onVercel }: { onVercel: boolean }) {
  if (useIsAdmin()) return null

  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-2MQFRMEMPT" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-2MQFRMEMPT');
          `}
      </Script>
      {onVercel && <Analytics />}
    </>
  )
}
