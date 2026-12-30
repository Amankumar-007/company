import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import BouncyText from '@/components/ui/BouncyText';
import ElasticLine from '@/components/ui/ElasticLine';
import './why.css';

const INK = '#09090B';
const d = (n, rest) => ({ '--d': n, ...rest });

// Small drawings, one per reason. They move when the card is hovered (why.css).
const SprintArt = () => (
  <svg viewBox="0 0 200 110" aria-hidden="true">
    {[[0, 70, '#DE5D26'], [48, 80, '#6D5DF6'], [96, 74, INK]].map(([x, w, fill], i) => (
      <rect key={fill} className="why-move why-bar" style={d(i)} x={x} y={i * 38} width={w} height="28" rx="14" fill={fill} />
    ))}
  </svg>
);
const SpeedArt = () => (
  <svg viewBox="0 0 200 112" aria-hidden="true" fill="none" strokeLinecap="round">
    <path d="M12 100a88 88 0 0 1 176 0" stroke="#fff" strokeWidth="20" />
    <path d="M12 100a88 88 0 0 1 126-79" stroke="#6D5DF6" strokeWidth="20" />
    <path className="why-move why-needle" d="M100 100 128 44" stroke={INK} strokeWidth="8" />
    <circle cx="100" cy="100" r="11" fill={INK} />
  </svg>
);
const LayersArt = () => (
  <svg viewBox="0 0 200 148" aria-hidden="true">
    {['#fff', '#6D5DF6', '#DE5D26', INK].map((fill, i) => (
      <g key={fill} transform={`translate(0 ${(3 - i) * 20})`}>
        <path className="why-move why-layer" style={d(3 - i)} d="M100 4 190 44 100 84 10 44Z" fill={fill} stroke="#C3F53C" strokeWidth="4" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);
const WireframeArt = () => (
  <svg viewBox="0 0 200 140" aria-hidden="true" fill="none" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
    <rect x="2" y="2" width="196" height="136" rx="14" strokeDasharray="9 8" />
    <g className="why-move why-block" style={{ '--x': '6px', '--y': '-5px' }}>
      <rect x="20" y="22" width="86" height="54" rx="7" fill="#fff" />
      <path d="m24 72 24-26 18 16 12-10 24 20" />
    </g>
    <path className="why-move why-bar" d="M124 30h40" />
    <path className="why-move why-bar" style={d(1)} d="M124 50h26" />
    <rect className="why-move why-block" style={{ '--x': '8px', '--y': '5px' }} x="124" y="92" width="54" height="26" rx="13" fill="#DE5D26" stroke="none" />
    <path className="why-move why-bar" style={d(2)} d="M20 98h56M20 116h36" />
  </svg>
);
const MonthsArt = () => (
  <svg viewBox="0 0 200 66" aria-hidden="true" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * 68} 1)`}>
        <g className="why-move why-tick" style={d(i)}>
          <circle cx="32" cy="32" r="31" fill="#C3F53C" stroke="none" />
          <path d="m20 33 9 9 16-19" />
        </g>
      </g>
    ))}
  </svg>
);

const reasons = [
  { title: 'Agile Development Process', desc: 'Sprints, transparent milestones, and weekly updates so you always know where your project stands.', bg: '#F6F2EB', Art: SprintArt },
  { title: 'SEO-First Architecture', desc: 'Every website and app we build is engineered for speed, Core Web Vitals, and search engine visibility from day one.', bg: '#D9D2FF', Art: SpeedArt },
  { title: 'End-to-End Expertise', desc: 'From UI/UX design and frontend development to backend APIs, DevOps, and digital marketing — one team for everything.', bg: '#C3F53C', Art: LayersArt },
  { title: 'Free First Wireframe', desc: 'We offer a complimentary wireframe and consultation so you can see our quality before committing a single rupee.', bg: '#FFD8C2', Art: WireframeArt },
  { title: 'Post-Launch Support', desc: '3 months of free maintenance and bug fixes after launch. We are committed to your long-term success.', bg: INK, dark: true, Art: MonthsArt },
];

const industries = ['E-commerce & Retail', 'Food & Restaurant', 'Healthcare & Fitness', 'Logistics & Transport', 'Education & EdTech', 'Real Estate', 'Finance & FinTech', 'Hospitality & Travel'];

// Name shown → slug in locations-data.json
const cities = [['Delhi', 'delhi'], ['Noida', 'noida'], ['Gurgaon', 'gurugram'], ['Faridabad', 'faridabad'], ['Ghaziabad', 'ghaziabad'], ['Mumbai', 'mumbai'], ['Bangalore', 'bangalore'], ['Hyderabad', 'hyderabad'], ['Chennai', 'chennai'], ['Pune', 'pune']];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 lg:py-28" aria-label="Why choose TwoFloww as your web development partner">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="why-grid">
          <div className="why-head pb-8 sm:col-span-2 lg:pb-12">
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              <BouncyText>Why Businesses in Delhi NCR Choose TwoFloww as Their Digital Partner</BouncyText>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-700">
              We are not just another web development company in Delhi NCR. TwoFloww is a results-driven digital agency that blends technical excellence with business strategy to deliver measurable outcomes — faster time-to-market, higher search rankings, and better ROI.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/contact" className="jelly inline-flex rounded-full bg-black px-8 py-4 font-semibold text-white">Get a free quote</Link>
              <Link href="/projects" className="wave-link font-semibold text-zinc-950">View our work</Link>
            </div>
          </div>
          {reasons.map(({ title, desc, bg, dark, Art }, i) => (
            <article key={title} className={`why-card ${dark ? 'text-white' : 'text-zinc-950'}`} style={{ '--col': i + 1, backgroundColor: bg }}>
              <h3 className="font-display text-2xl font-bold leading-tight tracking-tight">{title}</h3>
              <p className={`mt-3 leading-relaxed ${dark ? 'text-zinc-300' : 'text-zinc-800'}`}>{desc}</p>
              <div className="why-art"><Art /></div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">Industries We Serve</h3>
            <ElasticLine className="mt-4" />
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 text-lg text-zinc-800 min-[420px]:grid-cols-2">
              {industries.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">Cities We Serve Across India</h3>
            <ElasticLine className="mt-4" />
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {cities.map(([name, slug]) => (
                <li key={slug}>
                  <Link href={`/web-development-agency-in-${slug}`} className="jelly inline-block rounded-full bg-zinc-100 px-5 py-2.5 font-medium text-zinc-900 transition-colors hover:bg-[#C3F53C]" aria-label={`Web development in ${name}`}>{name}</Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-zinc-600">Also serving clients in the USA, UK, UAE, Canada, and Australia.</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#6D5DF6] p-8 text-white sm:p-12 lg:mt-20 lg:flex-row lg:items-center lg:rounded-[2.5rem]">
          <div>
            <h3 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Ready to build your next digital product?</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed">
              Get a free project consultation and wireframe from TwoFloww — the top web development company in Delhi NCR.
            </p>
          </div>
          <Link href="/contact" className="jelly group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#C3F53C] py-3 pl-6 pr-3 font-semibold text-black">
            Start a free consultation
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
