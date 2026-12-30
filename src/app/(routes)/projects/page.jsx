import FAQ from '@/components/Faq';
import ProjectPanel from '@/components/Card/ProjectPanel';
import ClosingCta from '@/components/ClosingCta';
import ProjectTimeline from '@/components/ProjectTimeline';
import ElasticLine from '@/components/ui/ElasticLine';
import { faqSchema } from '@/data/faqs';
import { getAllProjects } from '@/data/projects';
import { listPageSchema } from '@/lib/listSchema';

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <main className="bg-white text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([...listPageSchema('Projects', '/projects', projects.map((p) => ({ name: p.title, path: `/case-studies/${p.slug}` }))), faqSchema]) }} />
      <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6 md:pt-10 lg:px-8 lg:pt-14">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="hero-line font-display text-[clamp(3.25rem,10vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.045em] lg:col-span-8">Our projects</h1>
          <p className="text-lg leading-relaxed text-zinc-700 lg:col-span-4 lg:pb-3">
            Web apps, marketplaces and booking platforms we designed and built. Open a case study to see the problem, what we made and the tools behind it.
          </p>
        </header>
        <ElasticLine className="my-8 lg:my-12" />
        {/* One wide panel, then a pair, and so on */}
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {projects.map((project, i) => {
            const wide = i % 3 === 0;
            return (
              <div key={project.slug} className={wide ? 'lg:col-span-2' : ''}>
                <ProjectPanel project={project} half={!wide} showLive headingLevel="h2" />
              </div>
            );
          })}
        </div>
      </div>
      <ProjectTimeline />
      <FAQ />
      <ClosingCta heading="Yours could be the next one here">
        Tell us about your idea and we&apos;ll reply within 24 hours with a scope outline, a timeline and a free first wireframe.
      </ClosingCta>
    </main>
  );
}
