import type { ReactNode } from 'react';
import './service-page.css';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import ClosingCta from '@/components/ClosingCta';
import ConsultButton from '@/components/ConsultButton';
import MotionStudio from '@/components/MotionStudio';
import ProjectPanel from '@/components/Card/ProjectPanel';
import TechLogo from '@/components/TechLogo';
import BouncyText from '@/components/ui/BouncyText';
import ElasticLine from '@/components/ui/ElasticLine';
import { servicePages, getServicePage } from '@/data/service-pages';
import { getServiceDetails } from '@/data/service-page-details';
import { getProjectBySlug } from '@/data/projects';
import { solutionsData } from '@/data/solutions';
import locationsData from '@/data/locations-data.json';

const BASE_URL = 'https://www.twofloww.in';
const { brand } = locationsData;

type Item = { title: string; desc: string };
type Capability = Item & { chips: string[]; points: string[] };
type CycleStep = Item & { when: string; output: string };
type Phase = { phase: string; timeframe: string; description: string; activities: string[]; deliverable: string };

// Opening panel per service: its colour and drawing
const heroes: Record<string, { color: string; image: string }> = {
  'web-development': { color: '#D9D2FF', image: 'frontend' },
  'mobile-app-development': { color: '#FFD8C2', image: 'native' },
  'ecommerce-development': { color: '#C3F53C', image: 'cross' },
  'seo': { color: '#BFD3F2', image: 'backend' },
  'digital-marketing': { color: '#F8E27C', image: 'cross' },
  'ui-ux-design': { color: '#F3B9C0', image: 'native2' },
  'custom-software-development': { color: '#A9F2C6', image: 'backend' },
  'motion-design-video-editing': { color: '#D9D2FF', image: 'frontend' },
};
const capabilityLooks = [
  { color: '#F6F2EB', image: 'frontend' },
  { color: '#D9D2FF', image: 'backend' },
  { color: '#FFD8C2', image: 'cross' },
  { color: '#CFE8BE', image: 'native' },
  { color: '#F8E27C', image: 'native2' },
];

const clientReviews = [
  { quote: "Twofloww completed a rebranding and full re-engineering of our web platform. The quality of the team's work exceeded our expectations, and since completion we have seen a 42% lift in qualified inquiries.", brand: 'Zelt', author: 'Alex Rivera', role: 'Product Lead' },
  { quote: 'We worked with the Twofloww team over a multi-month project on a complete product overhaul with new copy, UI system, and custom APIs. Several things stood out: their agile sprint transparency and weekly demos.', brand: 'LoanPro', author: 'Marcus Vance', role: 'VP Engineering' },
  { quote: 'Twofloww was engaged in developing our modern web app and design tokens. Their efforts were highly satisfactory, and we were thoroughly impressed with their collaborative, engineering-led approach.', brand: 'Potion', author: 'Elena Rostova', role: 'Creative Director' },
  { quote: "I'd like to extend a heartfelt gratitude to the Twofloww team for their exceptional support throughout the portal build. Your team's responsiveness and engineering rigor made this a complete success.", brand: 'SnippetsX', author: 'Priya Sharma', role: 'Founder & CEO' },
  { quote: 'We had a great experience working with Twofloww on our platform redesign. Their senior developers brought a strong mix of creativity, technical skill, and strategic velocity to every 14-day sprint milestone.', brand: 'AwasDhara', author: 'Devendra Mehta', role: 'Managing Director' },
];

const wrap = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const h2 = 'font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl';
const h3 = 'font-display text-2xl font-bold leading-tight tracking-tight';
const lead = 'text-lg leading-relaxed text-zinc-700';

// "WEEKS 1–2" → "Weeks 1–2"
const sentence = (text: string) => text.charAt(0) + text.slice(1).toLowerCase();

function Heading({ children, sub }: { children: string; sub?: ReactNode }) {
  return (
    <div className="mb-10 max-w-4xl lg:mb-14">
      <h2 className={h2}><BouncyText>{children}</BouncyText></h2>
      {sub && <p className={`mt-5 max-w-2xl ${lead}`}>{sub}</p>}
    </div>
  );
}

export default function ServicePageTemplate({ slug }: { slug: string }) {
  const page = getServicePage(slug)!;
  const details = getServiceDetails(slug);
  const capabilities: Capability[] = details.capabilities.items;
  const pillars: Item[] = details.workingModel.pillars;
  const cycle = details.workingModel.cycle;
  const phases: Phase[] = details.phases.items;

  const isMotionPage = page.slug === 'motion-design-video-editing';
  const hero = heroes[page.slug] ?? heroes['web-development'];
  const url = `${BASE_URL}/services/${page.slug}`;
  const caseStudies = page.caseStudies
    .map((s: string) => getProjectBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const solutions = page.solutions
    .map((s: string) => solutionsData.find((x: { slug: string }) => x.slug === s))
    .filter(Boolean) as { slug: string; title: string }[];
  const otherServices = servicePages.filter((p) => p.slug !== page.slug);
  const cityService = locationsData.services.find((s) => s.key === page.locationServiceKey);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.name,
      serviceType: page.name,
      description: page.seo.description,
      url,
      provider: {
        '@type': 'Organization',
        name: brand.name,
        url: BASE_URL,
        telephone: brand.phone_india,
        email: brand.email
      },
      areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: page.offerings.heading,
        itemListElement: page.offerings.items.map((i: Item) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: i.title, description: i.desc }
        }))
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f: { q: string; a: string }) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: page.name, item: url }
      ]
    }
  ];

  return (
    <main className="relative bg-white text-zinc-950 selection:bg-[#C3F53C] selection:text-black">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Opening */}
      <section className="mx-auto max-w-[100rem] px-3 pt-24 sm:px-5 lg:pt-28">
        <div className="grid overflow-hidden rounded-[2rem] lg:min-h-[36rem] lg:grid-cols-12 lg:rounded-[2.75rem]" style={{ backgroundColor: hero.color }}>
          <div className="flex flex-col p-7 sm:p-12 lg:col-span-7 lg:p-16">
            <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-[15px] text-zinc-800">
              <Link href="/" className="wave-link">Home</Link><span aria-hidden="true">/</span>
              <Link href="/services" className="wave-link">Services</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{page.name}</span>
            </nav>
            <h1 className="hero-line mt-10 font-display text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.035em] lg:mt-auto lg:pt-12">{page.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-900 lg:text-xl lg:leading-relaxed">{page.intro[0]}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <ConsultButton>Start a project</ConsultButton>
              <a href="#cost" className="wave-link font-semibold">What it costs</a>
            </div>
          </div>
          {isMotionPage ? (
            <div className="relative aspect-video lg:col-span-5 lg:aspect-auto">
              <video autoPlay loop muted playsInline preload="metadata" poster="/motion/form.jpg" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover">
                <source src="/motion/form.mp4" type="video/mp4" />
              </video>
            </div>
          ) : (
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md self-center lg:col-span-5 lg:aspect-square lg:max-w-none">
              <Image src={`/service-png/${hero.image}.png`} alt="" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain p-6 lg:p-10" />
            </div>
          )}
        </div>
      </section>

      {/* Approach */}
      <section className={`${wrap} py-20 lg:py-28`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className={h2}><BouncyText>{page.approach.heading}</BouncyText></h2>
          </div>
          <div className="space-y-5 lg:col-span-7">
            {page.intro.slice(1).map((p: string) => <p key={p} className="text-xl font-medium leading-relaxed text-zinc-950 lg:text-2xl lg:leading-relaxed">{p}</p>)}
            {page.approach.paragraphs.map((p: string) => <p key={p} className={lead}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* Playable samples, only on the motion & video page */}
      {isMotionPage && <MotionStudio showServiceLink={false} />}

      {/* What we offer */}
      <section className={`${wrap} pb-20 lg:pb-28 ${isMotionPage ? 'pt-20 lg:pt-28' : ''}`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className={h2}><BouncyText>{page.offerings.heading}</BouncyText></h2>
              <div className="mt-8"><ConsultButton tone="lime">Ask about your project</ConsultButton></div>
            </div>
          </div>
          <ul className="lg:col-span-7">
            {page.offerings.items.map((item: Item) => (
              <li key={item.title} className="service-row">
                <ElasticLine />
                <div className="service-row-body">
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{item.title}</h3>
                  <p className={`mt-2 max-w-xl ${lead}`}>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Capabilities: the first one wide, the rest in pairs */}
      <section className={`${wrap} pb-20 lg:pb-28`}>
        <Heading sub={details.capabilities.subtitle}>{details.capabilities.heading}</Heading>
        <div className="service-swipe" tabIndex={0} role="group" aria-label={details.capabilities.heading}>
          {capabilities.map((cap, i) => {
            const look = capabilityLooks[i % capabilityLooks.length];
            const wide = i === 0;
            return (
              <article key={cap.title} className={`group flex flex-col overflow-hidden rounded-[2rem] lg:rounded-[2.5rem] ${wide ? 'lg:col-span-2 lg:flex-row lg:items-center' : ''}`} style={{ backgroundColor: look.color }}>
                <div className={`p-7 sm:p-10 lg:p-12 ${wide ? 'lg:w-7/12' : ''}`}>
                  <h3 className={`font-display font-bold leading-[1.08] tracking-tight ${wide ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-2xl sm:text-3xl'}`}>{cap.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-zinc-800">{cap.desc}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {cap.points.map((point) => (
                      <li key={point} className="flex gap-2.5 font-medium leading-snug"><Check className="mt-0.5 h-5 w-5 shrink-0" />{point}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[15px] text-zinc-800">{cap.chips.join(', ')}</p>
                </div>
                <div className={`relative mt-auto ${wide ? 'h-72 lg:mt-0 lg:h-[26rem] lg:w-5/12' : 'h-64 sm:h-72'}`}>
                  <Image src={`/service-png/${look.image}.png`} alt="" fill sizes="(min-width: 1024px) 40vw, 90vw" className="jelly-inner object-contain px-6 pb-8" />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* How we work */}
      <section className="mx-auto max-w-[100rem] px-3 sm:px-5">
        <div className="rounded-[2rem] bg-[#09090B] py-16 text-white lg:rounded-[2.75rem] lg:py-24">
          <div className={wrap}>
            <div className="max-w-4xl">
              <h2 className={h2}><BouncyText>{details.workingModel.heading}</BouncyText></h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300">{details.workingModel.subtitle}</p>
            </div>
            <div className="mt-12 rounded-[1.75rem] bg-[#C3F53C] p-7 text-black sm:p-10 lg:mt-16">
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{cycle.heading}</h3>
              <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {cycle.steps.map((step: CycleStep) => (
                  <li key={step.title} className="group">
                    <p className="font-semibold">{sentence(step.when).replace(/\b0(\d)/g, '$1')}</p>
                    <div className="service-step" aria-hidden="true" />
                    <h4 className={h3}>{step.title}</h4>
                    <p className="mt-2 leading-relaxed">{step.desc}</p>
                    <p className="mt-3 font-semibold leading-snug">You get: {step.output}</p>
                  </li>
                ))}
              </ol>
            </div>
            <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {pillars.map((p) => (
                <li key={p.title}>
                  <h3 className={h3}>{p.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-zinc-300">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={`${wrap} py-20 lg:py-28`}>
        <Heading sub={details.phases.subtitle}>{`Our ${page.name.toLowerCase().replace('seo', 'SEO').replace('ui/ux', 'UI/UX')} process`}</Heading>
        <ol>
          {phases.map((phase) => (
            <li key={phase.phase} className="service-row">
              <ElasticLine />
              <div className="service-row-body grid gap-x-10 gap-y-3 lg:grid-cols-12">
                <p className="text-lg font-semibold text-[#C24A18] lg:col-span-2 lg:pt-1">{sentence(phase.timeframe)}</p>
                <div className="lg:col-span-6">
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{phase.phase}</h3>
                  <p className={`mt-2 ${lead}`}>{phase.description}</p>
                  <p className="mt-3 font-semibold">You get: {phase.deliverable}</p>
                </div>
                <ul className="space-y-1.5 text-zinc-700 lg:col-span-4 lg:pt-1">
                  {phase.activities.map((a) => <li key={a} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-zinc-950" />{a}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Why Twofloww */}
      <section className="bg-[#E9E5FF] py-20 lg:py-28">
        <div className={wrap}>
          <h2 className="text-lg font-semibold">Why Twofloww</h2>
          <p className="mt-4 max-w-5xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl lg:text-[2.6rem] lg:leading-[1.2]">{details.whyIntro}</p>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {page.whyUs.map((w: Item) => (
              <li key={w.title}>
                <ElasticLine className="mb-5" />
                <h3 className={h3}>{w.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-zinc-800">{w.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      {caseStudies.length > 0 && (
        <section className={`${wrap} pt-20 lg:pt-28`}>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
            <h2 className={h2}><BouncyText>Projects we delivered</BouncyText></h2>
            <Link href="/case-studies" className="wave-link inline-flex items-center gap-1.5 text-lg font-semibold">All case studies <ArrowUpRight className="h-5 w-5" /></Link>
          </div>
          <div className="service-swipe" tabIndex={0} role="group" aria-label="Projects we delivered">
            {caseStudies.map((p, i) => {
              const wide = caseStudies.length % 2 === 1 && i === 0;
              return <div key={p.slug} className={wide ? 'lg:col-span-2' : ''}><ProjectPanel project={p} half={!wide} /></div>;
            })}
          </div>
        </section>
      )}

      {/* Reviews: a row you can swipe */}
      <section className="overflow-hidden py-20 lg:py-28">
        <div className={wrap}><Heading>What clients say</Heading></div>
        <ul className="service-reviews" tabIndex={0} aria-label="Client reviews">
          {clientReviews.map((r) => (
            <li key={r.author}>
              <figure className="flex h-full flex-col rounded-[1.75rem] bg-zinc-100 p-7 sm:p-9">
                <blockquote className="text-lg leading-relaxed">{r.quote}</blockquote>
                <figcaption className="mt-auto pt-8">
                  <span className="block font-display text-xl font-bold">{r.author}</span>
                  <span className="text-zinc-700">{r.role}, {r.brand}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Tools */}
      <section className={wrap}>
        <Heading>Technologies we use</Heading>
        <ul className="flex flex-wrap gap-3">
          {page.tech.map((name: string) => (
            <li key={name} className="jelly flex items-center gap-3 rounded-full border border-zinc-300 py-2.5 pl-4 pr-6 text-lg font-medium">
              <TechLogo name={name} className="h-7 w-7 object-contain" />{name}
            </li>
          ))}
        </ul>
      </section>

      {/* Cost */}
      <section id="cost" className={`${wrap} scroll-mt-28 py-20 lg:py-28`}>
        <div className="grid gap-10 rounded-[2rem] bg-[#F6F2EB] p-7 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:rounded-[2.5rem] lg:p-16">
          <div className="lg:col-span-7">
            <h2 className={h2}><BouncyText>{page.cost.heading}</BouncyText></h2>
            <div className="mt-6 space-y-4">{page.cost.paragraphs.map((p: string) => <p key={p} className={lead}>{p}</p>)}</div>
            <div className="mt-8"><ConsultButton>Get an estimate</ConsultButton></div>
          </div>
          <div className="lg:col-span-5">
            <h3 className={h3}>What changes the price</h3>
            <ul className="mt-5 text-lg">
              {page.cost.factors.map((f: string) => <li key={f} className="border-t border-black/15 py-3.5 leading-snug">{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`${wrap} pb-20 lg:pb-28`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className={`${h2} lg:col-span-5`}><BouncyText>Frequently asked questions</BouncyText></h2>
          <div className="border-b border-zinc-300 lg:col-span-7">
            {page.faqs.map((f: { q: string; a: string }) => (
              <details key={f.q} className="group border-t border-zinc-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-bold leading-snug tracking-tight [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 transition-[rotate,background-color] duration-500 ease-[cubic-bezier(0.34,1.8,0.5,1)] group-open:rotate-45 group-open:bg-[#C3F53C]"><Plus className="h-5 w-5" /></span>
                </summary>
                <p className={`max-w-2xl pb-7 ${lead}`}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className={`${wrap} grid gap-12 pb-20 sm:grid-cols-2 lg:grid-cols-4 lg:pb-28`}>
        <nav aria-label="Other services">
          <h3 className={h3}>Other services</h3>
          <ul className="mt-5 space-y-2.5">
            {otherServices.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="wave-link text-zinc-700">{s.name}</Link></li>)}
          </ul>
        </nav>
        {solutions.length > 0 && (
          <nav aria-label="Industry solutions">
            <h3 className={h3}>Industry solutions</h3>
            <ul className="mt-5 space-y-2.5">
              {solutions.map((s) => <li key={s.slug}><Link href={`/solutions/${s.slug}`} className="wave-link text-zinc-700">{s.title}</Link></li>)}
            </ul>
          </nav>
        )}
        {cityService && (
          <nav aria-label={`${cityService.label} by city`} className="sm:col-span-2">
            <h3 className={h3}>{cityService.label} by city</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {locationsData.locations.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/${cityService.key}-agency-in-${loc.slug}`} className="jelly inline-block rounded-full bg-zinc-100 px-4 py-2 text-[15px] text-zinc-900 transition-colors hover:bg-[#C3F53C]">{loc.city ?? loc.country}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>

      <ClosingCta heading="Tell us what you want to build">
        We reply within 24 hours with a scope outline, a timeline and a free first wireframe. Or email{' '}
        <a href={`mailto:${brand.email}`} className="font-semibold underline underline-offset-4">{brand.email}</a>.
      </ClosingCta>
    </main>
  );
}
