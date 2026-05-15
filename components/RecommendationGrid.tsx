'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface RecommendationGridProps {
  projects: Project[];
}

export function RecommendationGrid({ projects }: RecommendationGridProps) {
  const recommended = projects.slice(0, 10);

  return (
    <section className="max-w-[1440px] mx-auto py-24 md:py-32">
      <motion.div
        className="mb-8 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-end justify-between">
          <div>
            <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Related</span>
            <h2 className="text-[32px] font-light tracking-editorial mt-2">
              Keep Exploring
            </h2>
          </div>
          <Link
            href="/"
            className="text-meta uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors border-b border-border pb-1"
            data-cursor-hover
          >
            View All Index
          </Link>
        </div>
      </motion.div>

      {/* Horizontal scrolling cards */}
      <div className="no-scrollbar overflow-x-auto">
        <div className="flex gap-4 px-4 pb-12" style={{ width: 'max-content' }}>
          {recommended.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex-shrink-0"
              style={{ width: 180 }}
            >
              <Link href={`/project/${project.slug}`} className="group block" data-cursor-hover>
                <div className="relative overflow-hidden bg-bg-primary border-editorial mb-3 aspect-[16/9]" style={{ width: 180 }}>
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="180px"
                    />
                  </motion.div>
                </div>
                <h4 className="text-title font-normal group-hover:opacity-70 transition-opacity duration-300 truncate uppercase">
                  {project.title}
                </h4>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-meta text-text-secondary uppercase">{project.category}</p>
                  <p className="text-meta text-text-secondary/40">{project.year}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

