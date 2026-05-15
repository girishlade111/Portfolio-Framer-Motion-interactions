'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/lib/data';

interface HeroGridProps {
  projects: Project[];
}

export function HeroGrid({ projects }: HeroGridProps) {
  // Create masonry rows: alternating large (2fr) and small (1fr) cards
  const rows: { large: Project; small: Project | null }[] = [];
  for (let i = 0; i < projects.length; i += 2) {
    rows.push({
      large: projects[i],
      small: projects[i + 1] || null,
    });
  }

  return (
    <section id="portfolio" className="max-w-[1440px] mx-auto px-4 pt-12 pb-8">
      {/* Section header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[28px] md:text-[36px] font-light tracking-editorial font-[family-name:var(--font-inter-tight)]">
            Selected Works
          </h1>
          <span className="text-[9px] uppercase tracking-[0.15em] text-text-secondary">
            {projects.length} Projects
          </span>
        </div>
        <div className="h-px bg-border" />
      </motion.div>

      {/* Asymmetrical masonry grid */}
      <div className="flex flex-col gap-[18px]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-[10px]"
            style={{ gap: '10px' }}
          >
            <ProjectCard
              project={row.large}
              index={rowIndex * 2}
              large={true}
            />
            {row.small && (
              <ProjectCard
                project={row.small}
                index={rowIndex * 2 + 1}
                large={false}
              />
            )}
          </div>
        ))}
      </div>

      {/* Large negative space */}
      <div className="h-24 md:h-40" />
    </section>
  );
}
