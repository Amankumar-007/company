'use client';
import styles from './page.module.scss'
import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import { projects } from '../data/projects';
const Projects = dynamic(() => import('../components/Projects'));
const Description = dynamic(() => import('../components/Description'));
const SlidingImages = dynamic(() => import('../components/SlidingImages'));
const VideoComponent = dynamic(() => import('@/components/VideoComponent'));
const HomeSeoSection = dynamic(() => import('../components/HomeSeoSection'));
const ServicesCardsSection = dynamic(() => import('../components/ServicesCardsSection'));
const MotionStudio = dynamic(() => import('../components/MotionStudio'));
const ReelsStrip = dynamic(() => import('../components/Reels/ReelsStrip'));
const ProjectStack = dynamic(() => import('../components/Card'));

const HOME_PROJECT_SLUGS = ['tomatoai', 'snippetsx', 'awasdhara', 'gamersground'];
const featuredProjects = HOME_PROJECT_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

export default function HomeClient({ reels }) {
  return (
    <main className={styles.main}>
      {/* The 2s "Hello / Bonjour…" preloader used to cover the page on every
          visit, pushing LCP past 11s on mobile. The hero now renders immediately. */}
      <HeroSection />
      <VideoComponent />
      <Description />
      <Projects />
      <ServicesCardsSection />
      <MotionStudio />
      <ReelsStrip reels={reels} />
      <HomeSeoSection />
      <ProjectStack projects={featuredProjects} />
      <SlidingImages />
    </main>
  );
}
