'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowLeft, Award, Calendar, Building2, Layers, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <article>
      {/* Back link */}
      <div className="max-w-[1440px] mx-auto px-4 pt-12 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[10px] text-text-secondary hover:text-text-primary transition-colors uppercase tracking-[0.1em]"
          data-cursor-hover
        >
          <ArrowLeft size={12} />
          Back to Portfolio
        </Link>
      </div>

      {/* Hero Image */}
      <motion.div
        className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden"
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </motion.div>

      {/* Content */}
      <div className="max-w-[1440px] mx-auto px-4 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Main content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary">
                {project.category}
              </span>
              <h1 className="text-[32px] md:text-[48px] font-light tracking-editorial mt-2 mb-4 font-[family-name:var(--font-inter-tight)]">
                {project.title}
              </h1>
              <p className="text-[14px] leading-[1.7] text-text-secondary mb-8">
                {project.overview}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="h-px bg-border my-8" />

              <h2 className="text-[18px] font-light tracking-editorial mb-4 font-[family-name:var(--font-inter-tight)]">
                The Challenge
              </h2>
              <p className="text-[14px] leading-[1.7] text-text-secondary mb-8">
                {project.challenge}
              </p>

              <h2 className="text-[18px] font-light tracking-editorial mb-4 font-[family-name:var(--font-inter-tight)]">
                The Process
              </h2>
              <p className="text-[14px] leading-[1.7] text-text-secondary mb-8">
                {project.process}
              </p>

              <h2 className="text-[18px] font-light tracking-editorial mb-4 font-[family-name:var(--font-inter-tight)]">
                The Solution
              </h2>
              <p className="text-[14px] leading-[1.7] text-text-secondary mb-8">
                {project.solution}
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border my-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {project.stats.map((stat, index) => (
                <div key={index} className="bg-white p-4 md:p-5">
                  <p className="text-[20px] md:text-[24px] font-light tracking-editorial font-[family-name:var(--font-inter-tight)]">
                    {stat.value}
                  </p>
                  <p className="text-[9px] text-text-secondary uppercase tracking-[0.15em] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Timeline */}
            {project.timeline && project.timeline.length > 0 && (
              <motion.div
                className="mt-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
              >
                <h2 className="text-[18px] font-light tracking-editorial mb-6 font-[family-name:var(--font-inter-tight)]">
                  Project Timeline
                </h2>
                <div className="space-y-0">
                  {project.timeline.map((item, index) => (
                    <div key={index} className="border-t border-border py-4">
                      <div className="flex items-start gap-4">
                        <span className="text-[10px] text-text-secondary whitespace-nowrap min-w-[80px]">
                          {item.date}
                        </span>
                        <div>
                          <h3 className="text-[12px] font-medium mb-1">{item.title}</h3>
                          <p className="text-[12px] text-text-secondary leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <motion.div
              className="lg:sticky lg:top-12"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Meta info */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-3">
                  <Calendar size={14} className="text-text-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary">Date</p>
                    <p className="text-[12px] mt-0.5">{project.month} {project.year}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building2 size={14} className="text-text-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary">Agency</p>
                    <p className="text-[12px] mt-0.5">{project.agency}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award size={14} className="text-text-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary">Score</p>
                    <p className="text-[12px] mt-0.5">{project.points}/100</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Layers size={14} className="text-text-secondary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary">Technologies</p>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[9px] px-2 py-0.5 border border-border text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Awards */}
              {project.awards.length > 0 && (
                <div className="border-t border-border pt-5 mb-8">
                  <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary mb-3">
                    Awards & Recognition
                  </p>
                  <div className="space-y-2">
                    {project.awards.map((award) => (
                      <div key={award} className="flex items-center gap-2">
                        <Award size={10} className="text-text-secondary" />
                        <span className="text-[11px]">{award}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visit button */}
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-border px-4 py-2 text-[10px] uppercase tracking-[0.15em] hover:bg-hover transition-colors"
                data-cursor-hover
              >
                Visit Project
                <ExternalLink size={10} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
