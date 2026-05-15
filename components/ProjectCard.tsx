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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.03 }}
      className="group"
    >
      <Link href={`/project/${project.slug}`} className="block" data-cursor-hover>
        {/* Image */}
        <div className={`relative overflow-hidden bg-bg-dark border-editorial ${large ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes={large ? '(max-width: 768px) 100vw, 65vw' : '(max-width: 768px) 100vw, 35vw'}
            />
          </motion.div>
        </div>

        {/* Metadata */}
        <div className="py-3 px-1 flex flex-col gap-1">
          <div className="flex items-start justify-between">
            <h4 className="text-title font-medium leading-tight tracking-tight uppercase group-hover:opacity-70 transition-opacity duration-300">
              {project.title}
            </h4>
            <span className="text-meta text-text-secondary">
              {project.year}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-meta text-text-secondary tracking-[0.1em] uppercase">
              {project.category}
            </span>
            <span className="w-1 h-px bg-border" />
            <span className="text-meta text-text-secondary/60">
              {project.agency}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

