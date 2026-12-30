'use client';

import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { openConsultModal } from '@/components/ConsultModal';

const tones = {
  dark: { button: 'bg-black text-white', dot: 'bg-white text-black' },
  lime: { button: 'bg-[#C3F53C] text-black', dot: 'bg-black text-white' },
};

/** Opens the consultation form. Lets server-rendered sections have the button. */
export default function ConsultButton({ children, tone = 'dark' }: { children: ReactNode; tone?: keyof typeof tones }) {
  return (
    <button type="button" onClick={openConsultModal} className={`jelly group inline-flex cursor-pointer items-center gap-3 rounded-full py-3 pl-6 pr-3 font-semibold ${tones[tone].button}`}>
      {children}
      <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${tones[tone].dot}`}>
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </button>
  );
}
