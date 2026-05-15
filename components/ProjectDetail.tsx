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
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 pt-24 pb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
          data-cursor-hover
        >
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
      </div>

      {/* Hero Image */}
      <motion.div
        className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Main content */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-xs uppercase tracking-widest text-text-secondary">
                {project.category}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-thin tracking-editorial mt-4 mb-6">
                {project.title}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mt-16 mb-16 md:mb-24"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {project.stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 text-center">
                  <p className="text-3xl md:text-4xl font-thin tracking-editorial mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs text-text-secondary uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Sections */}
            {[
              { title: 'Overview', content: project.overview },
              { title: 'Challenge', content: project.challenge },
              { title: 'Process', content: project.process },
              { title: 'Solution', content: project.solution },
            ].map((section, index) => (
              <motion.section
                key={section.title}
                className="mb-16 md:mb-24"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-xs text-text-secondary font-mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-thin tracking-editorial">
                    {section.title}
                  </h2>
                </div>
                <div className="h-px bg-border mb-8" />
                <p className="text-base leading-relaxed text-text-secondary max-w-3xl">
                  {section.content}
                </p>

                {/* Image between sections */}
                {index < 3 && (
                  <div className="relative aspect-[16/9] mt-12 overflow-hidden bg-bg-dark">
                    <Image
                      src={`https://picsum.photos/seed/${project.slug}-${index}/1200/675`}
                      alt={`${project.title} - ${section.title}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 75vw"
                    />
                  </div>
                )}
              </motion.section>
            ))}

            {/* Technology Stack */}
            <motion.section
              className="mb-16 md:mb-24"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs text-text-secondary font-mono">05</span>
                <h2 className="text-2xl md:text-3xl font-thin tracking-editorial">
                  Technology Stack
                </h2>
              </div>
              <div className="h-px bg-border mb-8" />
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 border border-border text-sm text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.section>

            {/* Judging Evolution / Timeline */}
            <motion.section
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs text-text-secondary font-mono">06</span>
                <h2 className="text-2xl md:text-3xl font-thin tracking-editorial">
                  Timeline
                </h2>
              </div>
              <div className="h-px bg-border mb-8" />
              <div className="space-y-0">
                {project.timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 border-b border-border"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="md:col-span-3">
                      <span className="text-sm text-text-secondary">{item.date}</span>
                    </div>
                    <div className="md:col-span-3">
                      <span className="text-sm font-medium">{item.title}</span>
                    </div>
                    <div className="md:col-span-6">
                      <span className="text-sm text-text-secondary">{item.description}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-8">
              <motion.div
                className="border border-border p-6 space-y-6"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="flex items-center gap-3">
                  <Building2 size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-widest">Agency</p>
                    <p className="text-sm font-medium mt-1">{project.agency}</p>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-widest">Date</p>
                    <p className="text-sm font-medium mt-1">{project.month} {project.year}</p>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex items-center gap-3">
                  <Layers size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-widest">Category</p>
                    <p className="text-sm font-medium mt-1">{project.category}</p>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex items-center gap-3">
                  <Award size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary uppercase tracking-widest">Points</p>
                    <p className="text-sm font-medium mt-1">{project.points} / 100</p>
                  </div>
                </div>

                {/* Awards */}
                <div className="h-px bg-border" />
                <div>
                  <p className="text-xs text-text-secondary uppercase tracking-widest mb-3">Awards</p>
                  <div className="space-y-2">
                    {project.awards.map((award) => (
                      <div key={award} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span className="text-sm">{award}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Related link */}
              <a
                href="#"
                className="flex items-center justify-between p-4 border border-border hover:bg-white transition-colors group"
                data-cursor-hover
              >
                <span className="text-sm">View Live Project</span>
                <ExternalLink size={14} className="text-text-secondary group-hover:text-text-primary transition-colors" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
