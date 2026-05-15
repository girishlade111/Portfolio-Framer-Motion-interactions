'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/lib/data';

interface HeroGridProps {
  projects: Project[];
}

export function HeroGrid({ projects }: HeroGridProps) {
  return (
    <section id="portfolio" className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-16">
      {/* Section header */}
      <motion.div
        className="mb-12 md:mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-thin tracking-editorial">
            Selected Works
          </h1>
          <span className="text-xs uppercase tracking-widest text-text-secondary hidden md:block">
            {projects.length} Projects
          </span>
        </div>
        <div className="h-px bg-border" />
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            large={index === 0 || index === 5}
          />
        ))}
      </div>
    </section>
  );
}
