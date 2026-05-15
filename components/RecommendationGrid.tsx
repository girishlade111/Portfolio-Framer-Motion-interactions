'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface RecommendationGridProps {
  projects: Project[];
}

export function RecommendationGrid({ projects }: RecommendationGridProps) {
  const recommended = projects.slice(0, 6);

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-32">
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-3xl md:text-4xl font-thin tracking-editorial">
            More Projects
          </h2>
          <Link
            href="#portfolio"
            className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors"
            data-cursor-hover
          >
            View All
          </Link>
        </div>
        <div className="h-px bg-border mt-6" />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
        {recommended.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <Link href={`/project/${project.slug}`} className="group block" data-cursor-hover>
              <div className="relative aspect-square overflow-hidden bg-bg-dark mb-3">
                <motion.div
                  className="w-full h-full"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  />
                </motion.div>
              </div>
              <h4 className="text-sm font-medium group-hover:text-text-secondary transition-colors truncate">
                {project.title}
              </h4>
              <p className="text-xs text-text-secondary mt-1">{project.category}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
