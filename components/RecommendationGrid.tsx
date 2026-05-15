'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface RecommendationGridProps {
  projects: Project[];
}

export function RecommendationGrid({ projects }: RecommendationGridProps) {
  const recommended = projects.slice(0, 8);

  return (
    <section className="max-w-[1440px] mx-auto py-16 md:py-24">
      <motion.div
        className="mb-6 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[20px] md:text-[24px] font-light tracking-editorial font-[family-name:var(--font-inter-tight)]">
            More Projects
          </h2>
          <Link
            href="#portfolio"
            className="text-[9px] uppercase tracking-[0.15em] text-text-secondary hover:text-text-primary transition-colors"
            data-cursor-hover
          >
            View All
          </Link>
        </div>
        <div className="h-px bg-border mt-4" />
      </motion.div>

      {/* Horizontal scrolling cards */}
      <div className="scroll-container">
        <div className="flex gap-3 px-4 pb-4" style={{ width: 'max-content' }}>
          {recommended.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.03 }}
              className="flex-shrink-0"
              style={{ width: 160 }}
            >
              <Link href={`/project/${project.slug}`} className="group block" data-cursor-hover>
                <div className="relative overflow-hidden bg-bg-dark mb-2" style={{ width: 160, height: 90 }}>
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </motion.div>
                </div>
                <h4 className="text-[10px] font-medium group-hover:opacity-70 transition-opacity duration-500 truncate">
                  {project.title}
                </h4>
                <p className="text-[9px] text-text-secondary mt-0.5">{project.category}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
