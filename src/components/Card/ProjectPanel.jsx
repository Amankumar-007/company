import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectColor } from '@/data/project-colors';
import styles from './style.module.css';

/**
 * A project on its own colour, with its real desktop and phone screenshots.
 * `half` keeps the text above the screenshots at every width, for two-up rows.
 */
export default function ProjectPanel({ project, half = false, showLive = false, headingLevel: Heading = 'h3' }) {
  const { slug, title, category, description, liveLink } = project;
  return (
    <article className={`${styles.panel} ${half ? styles.half : styles.wide}`} style={{ backgroundColor: projectColor(slug) }}>
      <div className={styles.copy}>
        <p className="text-base font-medium">{category}</p>
        <Heading className={styles.title}>{title}</Heading>
        <p className={styles.text}>{description}</p>
        <div className={styles.links}>
          <Link href={`/case-studies/${slug}`} className="jelly group inline-flex items-center gap-3 rounded-full bg-black py-2.5 pl-6 pr-2.5 font-semibold text-white" aria-label={`${title} case study`}>
            Case study
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
          {showLive && liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="wave-link font-semibold" aria-label={`Visit the ${title} site`}>Visit site</a>
          )}
        </div>
      </div>
      <Link href={`/case-studies/${slug}`} className={styles.visual} tabIndex={-1} aria-hidden="true">
        <div className={styles.desktop}>
          <Image src={project.desktopImage || project.image} alt="" fill sizes="(min-width: 1024px) 760px, 95vw" className="object-cover object-left-top" />
        </div>
        {project.mobileImage && (
          <div className={styles.phone}>
            <Image src={project.mobileImage} alt="" fill sizes="200px" className="object-cover object-top" />
          </div>
        )}
      </Link>
    </article>
  );
}
