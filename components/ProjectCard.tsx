'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface ProjectCardProps {
  project: Project;
  index: number;
  large?: boolean;
}

export function ProjectCard({ project, index, large = false }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative overflow-hidden ${large ? 'col-span-2 row-span-2' : 'col-span-1'}`}
    >
      <Link href={`/project/${project.slug}`} className="block" data-cursor-hover>
        <div className={`relative overflow-hidden bg-bg-dark ${large ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes={large ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
            />
          </motion.div>

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 md:p-8"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <span className="text-xs uppercase tracking-widest text-white/60 mb-2 block">
                {project.category}
              </span>
              <h3 className={`${large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'} font-light text-white mb-2`}>
                {project.title}
              </h3>
              <p className="text-sm text-white/70 line-clamp-2">{project.description}</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Card info below image */}
        <div className="flex items-center justify-between py-4 border-b border-border">
          <div>
            <h4 className="text-sm font-medium">{project.title}</h4>
            <p className="text-xs text-text-secondary mt-1">{project.category}</p>
          </div>
          <span className="text-xs text-text-secondary">{project.year}</span>
        </div>
      </Link>
    </motion.div>
  );
}
