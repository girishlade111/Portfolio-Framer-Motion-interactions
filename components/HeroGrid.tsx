'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import type { Project } from '@/lib/data';

interface HeroGridProps {
  projects: Project[];
}

export function HeroGrid({ projects }: HeroGridProps) {
  // Create rows for the 12-column grid (8 and 4)
  const rows: (Project | null)[][] = [];
  for (let i = 0; i < projects.length; i += 2) {
    rows.push([projects[i], projects[i + 1] || null]);
  }

  return (
    <section id="portfolio" className="max-w-[1440px] mx-auto px-4 pt-16 pb-12">
      {/* Section header */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-end justify-between mb-6">
          <div>
            <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Portfolio</span>
            <h1 className="text-[48px] md:text-[64px] font-light leading-[1.1] tracking-editorial mt-2">
              Selected Works
            </h1>
          </div>
          <span className="text-meta uppercase tracking-[0.2em] text-text-secondary pb-2">
            {projects.length} &mdash; 001
          </span>
        </div>
        <div className="h-px bg-border" />
      </motion.div>

      {/* 12 Column Grid System */}
      <div className="flex flex-col gap-4"> {/* Vertical gap 16px */}
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-1 md:grid-cols-12 gap-3" // Horizontal gap 12px (approx 3 * 4px)
          >
            <div className="md:col-span-8">
              <ProjectCard
                project={row[0]!}
                index={rowIndex * 2}
                large={true}
              />
            </div>
            <div className="md:col-span-4">
              {row[1] ? (
                <ProjectCard
                  project={row[1]}
                  index={rowIndex * 2 + 1}
                  large={false}
                />
              ) : (
                /* Preservation of blank space */
                <div className="hidden md:block aspect-[3/4] border-editorial bg-black/[0.02]" />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Intentional Empty Space */}
      <div className="h-32 md:h-64" />
    </section>
  );
}

