import type { ReactNode } from 'react';
import Link from 'next/link';
import BouncyText from '@/components/ui/BouncyText';
import ConsultButton from '@/components/ConsultButton';

/** The violet panel that ends the service and project pages. */
export default function ClosingCta({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-[100rem] px-3 pb-5 sm:px-5">
      <div className="rounded-[2rem] bg-[#6D5DF6] p-7 text-white sm:p-12 lg:rounded-[2.75rem] lg:p-20">
        <h2 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"><BouncyText>{heading}</BouncyText></h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{children}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <ConsultButton tone="lime">Book a free consultation</ConsultButton>
          <Link href="/contact" className="font-semibold underline underline-offset-4">Contact page</Link>
        </div>
      </div>
    </section>
  );
}
