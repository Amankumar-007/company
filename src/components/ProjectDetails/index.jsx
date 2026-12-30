import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ClosingCta from '@/components/ClosingCta';
import ProjectPanel from '@/components/Card/ProjectPanel';
import TechLogo from '@/components/TechLogo';
import BouncyText from '@/components/ui/BouncyText';
import ElasticLine from '@/components/ui/ElasticLine';
import { projectColor } from '@/data/project-colors';
import './project-details.css';

const wrap = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const h2 = 'font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl';
const h3 = 'font-display text-2xl font-bold leading-tight tracking-tight';

/** Case study page. `subtitle` is title-cased by the page; `next` is the project shown at the end. */
export default function ProjectDetails({ project, subtitle, next, others, industry }) {
  const { challenge, solution, results } = project.caseStudy ?? {};
  const color = projectColor(project.slug);
  const facts = [
    ['Type', project.category],
    ['Built in', project.developmentTime?.replace(' Development', '').toLowerCase()],
    ['Address', project.domain],
  ].filter(([, value]) => value);

  return (
    <main className="bg-white text-zinc-950">
      <section className="mx-auto max-w-[100rem] px-3 pt-24 sm:px-5 md:pt-4">
        <div className="overflow-hidden rounded-[2rem] lg:rounded-[2.75rem]" style={{ backgroundColor: color }}>
          <div className="p-7 sm:p-12 lg:p-16">
            <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-[15px] text-zinc-800">
              <Link href="/" className="wave-link">Home</Link><span aria-hidden="true">/</span>
              <Link href="/case-studies" className="wave-link">Case studies</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{project.title}</span>
            </nav>
            <h1 className="hero-line mt-10 break-words font-display text-[clamp(2.75rem,10vw,9rem)] font-bold leading-[0.92] tracking-[-0.045em]">{project.title}</h1>
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="text-xl font-semibold leading-snug lg:text-2xl">{subtitle}</p>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-900">{project.description}</p>
                {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="jelly group mt-8 inline-flex items-center gap-3 rounded-full bg-black py-3 pl-6 pr-3 font-semibold text-white">
                    Visit the live site
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
                  </a>
                )}
              </div>
              <dl className="self-end lg:col-span-5">
                {facts.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 border-t border-black/25 py-3.5 text-lg">
                    <dt>{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="case-shots">
            <div className="case-desktop">
              <Image src={project.desktopImage || project.image} alt={`${project.title} on a computer`} fill priority sizes="(min-width: 1600px) 1400px, 92vw" className="object-cover object-top" />
            </div>
            {project.mobileImage && (
              <div className="case-phone">
                <Image src={project.mobileImage} alt={`${project.title} on a phone`} fill sizes="(min-width: 1024px) 260px, 30vw" className="object-cover object-top" />
              </div>
            )}
          </div>
        </div>
      </section>

      {results?.metrics && (
        <section className={`${wrap} pt-16 lg:pt-24`} aria-label="Results">
          <dl className="grid gap-8 sm:grid-cols-3 sm:gap-10">
            {results.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-lg text-zinc-700">{m.label}</dt>
                <dd className="font-display text-6xl font-bold leading-none tracking-[-0.04em] lg:text-8xl"><BouncyText>{m.value}</BouncyText></dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {challenge && (
        <section className={`${wrap} grid gap-8 pt-20 lg:grid-cols-12 lg:gap-16 lg:pt-32`}>
          <h2 className={`${h2} lg:col-span-5`}><BouncyText>The challenge</BouncyText></h2>
          <div className="space-y-5 lg:col-span-7">
            {challenge.content?.map((p, i) => (
              <p key={p} className={i === 0 ? 'text-xl font-medium leading-relaxed lg:text-2xl lg:leading-relaxed' : 'text-lg leading-relaxed text-zinc-700'}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {solution && (
        <section className={`${wrap} pt-20 lg:pt-32`}>
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <h2 className={`${h2} lg:col-span-5`}><BouncyText>What we built</BouncyText></h2>
            <div className="space-y-5 lg:col-span-7">
              {solution.content?.map((p, i) => (
                <p key={p} className={i === 0 ? 'text-xl font-medium leading-relaxed lg:text-2xl lg:leading-relaxed' : 'text-lg leading-relaxed text-zinc-700'}>{p}</p>
              ))}
            </div>
          </div>
          {solution.features && (
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
              {solution.features.map((f) => (
                <li key={f.title} className="jelly rounded-[1.75rem] p-7" style={{ backgroundColor: `color-mix(in srgb, ${color} 45%, white)` }}>
                  <h3 className={h3}>{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-800">{f.description}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {project.features && (
        <section className={`${wrap} grid gap-8 pt-20 lg:grid-cols-12 lg:gap-16 lg:pt-32`}>
          <h2 className={`${h2} lg:col-span-5`}><BouncyText>Key features</BouncyText></h2>
          <ul className="lg:col-span-7">
            {project.features.map((f) => (
              <li key={f.title}>
                <ElasticLine />
                <div className="py-6">
                  <h3 className={h3}>{f.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-zinc-700">{f.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.technologies && (
        <section className={`${wrap} pt-20 lg:pt-28`}>
          <h2 className={h2}><BouncyText>Built with</BouncyText></h2>
          <ul className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            {project.technologies.map((t) => (
              <li key={t.name} className="jelly flex items-center gap-3 rounded-full border border-zinc-300 py-2.5 pl-4 pr-6 text-lg font-medium">
                <TechLogo name={t.name} className="h-7 w-7 object-contain" />{t.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More case studies" className={`${wrap} py-20 lg:py-32`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-12">
          <h2 className={h2}><BouncyText>Next project</BouncyText></h2>
          {industry && <Link href={`/industries/${industry.slug}`} className="wave-link text-lg font-semibold">More {industry.name} projects</Link>}
        </div>
        <ProjectPanel project={next} />
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {others.map((p) => (
            <li key={p.slug}><Link href={`/case-studies/${p.slug}`} className="jelly inline-block rounded-full bg-zinc-100 px-5 py-2.5 font-medium transition-colors hover:bg-[#C3F53C]">{p.title}</Link></li>
          ))}
        </ul>
      </nav>

      <ClosingCta heading="Want something like this?">
        Tell us about your idea and we&apos;ll reply within 24 hours with a scope outline, a timeline and a free first wireframe.
      </ClosingCta>
    </main>
  );
}
