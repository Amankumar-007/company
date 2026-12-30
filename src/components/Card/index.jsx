'use client'
import Link from 'next/link';
import { useRef } from 'react';
import { useTransform, useScroll, useReducedMotion, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BouncyText from '@/components/ui/BouncyText';
import ElasticLine from '@/components/ui/ElasticLine';
import ProjectPanel from './ProjectPanel';
import styles from './style.module.css';

/** Homepage "Recent work": full-width panels that stack as you scroll. */
export default function ProjectStack({ projects }) {
  const stack = useRef(null);
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] });

  return (
    <section className="bg-white pt-20 pb-20 lg:pt-28 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
            <BouncyText>Recent work</BouncyText>
          </h2>
          <Link href="/projects" className="wave-link inline-flex items-center gap-1.5 text-lg font-semibold text-zinc-950">
            See all projects <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
        <ElasticLine className="my-6 lg:my-9" />
        <div ref={stack} className={styles.stack}>
          {projects.map((project, i) => (
            <Panel key={project.slug} project={project} i={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Panel({ project, i, total, progress }) {
  // Panels underneath shrink a little as the next ones slide over them
  const still = useReducedMotion();
  const scale = useTransform(progress, [i / total, 1], [1, still ? 1 : 1 - (total - 1 - i) * 0.03]);

  return (
    <div className={styles.slot} style={{ '--i': i }}>
      <motion.div style={{ scale, transformOrigin: '50% 0' }}>
        <ProjectPanel project={project} showLive />
      </motion.div>
    </div>
  );
}
