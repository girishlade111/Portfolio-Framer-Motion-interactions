'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowLeft, Award, ExternalLink, MessageSquare, Quote } from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/lib/data';

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <article className="bg-bg-primary">
      {/* Back link - 32px height equivalent */}
      <div className="max-w-[1440px] mx-auto px-4 h-12 flex items-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-meta text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest"
          data-cursor-hover
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to Index
        </Link>
      </div>

      {/* Hero Image - 70vh */}
      <motion.div
        className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden border-y border-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/5" />
        
        {/* Floating Metadata */}
        <div className="absolute bottom-12 left-12 text-white z-10 hidden md:block">
          <span className="text-meta uppercase tracking-[0.3em] opacity-60 mb-4 block">Case Study</span>
          <h1 className="text-[64px] font-light leading-none tracking-tight">
            {project.title}
          </h1>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="max-w-[1440px] mx-auto px-4 py-24 md:py-32">
        <div className="grid grid-cols-12 gap-x-3 gap-y-24">
          
          {/* Column 1: Project Info & Stats */}
          <div className="col-span-12 lg:col-span-4">
            <div className="sticky top-24 space-y-16">
              {/* Info Block */}
              <div>
                <span className="text-meta uppercase tracking-[0.2em] text-text-secondary mb-6 block">Project Info</span>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-meta text-text-secondary uppercase">Client</span>
                    <span className="text-title uppercase">{project.agency}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-meta text-text-secondary uppercase">Year</span>
                    <span className="text-title uppercase">{project.year}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-meta text-text-secondary uppercase">Sector</span>
                    <span className="text-title uppercase">{project.category}</span>
                  </div>
                  <div className="flex justify-between border-b border-border pb-2">
                    <span className="text-meta text-text-secondary uppercase">Role</span>
                    <span className="text-title uppercase">Lead Developer</span>
                  </div>
                </div>
              </div>

              {/* Judging Graph - Mock visualization */}
              <div>
                <span className="text-meta uppercase tracking-[0.2em] text-text-secondary mb-8 block">Project Score &mdash; {project.points}/100</span>
                <div className="space-y-6">
                  {[
                    { label: 'Design', value: 92 },
                    { label: 'Usability', value: 88 },
                    { label: 'Creativity', value: 95 },
                    { label: 'Content', value: 84 },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-meta uppercase mb-2">
                        <span>{item.label}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-0.5 bg-border w-full relative">
                        <motion.div 
                          className="absolute inset-y-0 left-0 bg-black"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "circOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Awards */}
              {project.awards.length > 0 && (
                <div>
                  <span className="text-meta uppercase tracking-[0.2em] text-text-secondary mb-6 block">Awards</span>
                  <div className="flex flex-col gap-2">
                    {project.awards.map((award) => (
                      <div key={award} className="flex items-center gap-3 border-editorial p-3 bg-white">
                        <Award size={14} strokeWidth={1.5} />
                        <span className="text-title uppercase tracking-wider">{award}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full border border-black py-4 text-meta uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all duration-300"
                data-cursor-hover
              >
                Visit Live Site
                <ExternalLink size={12} className="ml-2" />
              </a>
            </div>
          </div>

          {/* Column 2: Narrative & Details */}
          <div className="col-span-12 lg:col-span-7 lg:col-start-6 space-y-32">
            
            {/* Overview */}
            <section>
              <h2 className="text-article-title font-light leading-[1.1] mb-12">
                {project.overview}
              </h2>
              <div className="h-px bg-border mb-12" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <span className="text-meta uppercase tracking-widest text-text-secondary">The Challenge</span>
                  <p className="text-[15px] leading-[1.7] font-light">
                    {project.challenge}
                  </p>
                </div>
                <div className="space-y-4">
                  <span className="text-meta uppercase tracking-widest text-text-secondary">The Solution</span>
                  <p className="text-[15px] leading-[1.7] font-light">
                    {project.solution}
                  </p>
                </div>
              </div>
            </section>

            {/* Large Project Image 2 */}
            <div className="aspect-[16/9] border-editorial overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
              <Image
                src={project.image}
                alt="Detail"
                fill
                className="object-cover"
              />
            </div>

            {/* Interview Block */}
            <section className="bg-white p-12 md:p-20 border-editorial">
              <Quote className="text-border mb-8" size={48} strokeWidth={0.5} />
              <h3 className="text-[32px] md:text-[40px] font-light leading-tight mb-8">
                &ldquo;We wanted to challenge the conventional grid and create a space that feels truly digital yet organic.&rdquo;
              </h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-bg-primary border-editorial flex items-center justify-center">
                  <span className="text-meta font-medium">GL</span>
                </div>
                <div>
                  <p className="text-title uppercase tracking-wider">Girish Lade</p>
                  <p className="text-meta text-text-secondary uppercase tracking-widest">Lead Creative Developer</p>
                </div>
              </div>
            </section>

            {/* Process & Technology */}
            <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-8">
                <span className="text-meta uppercase tracking-widest text-text-secondary mb-6 block">Technology Stack</span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-4 py-2 border-editorial text-meta uppercase tracking-widest bg-white">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-4">
                <span className="text-meta uppercase tracking-widest text-text-secondary mb-6 block">Engagement</span>
                <div className="space-y-4">
                  {project.stats.slice(0, 2).map(stat => (
                    <div key={stat.label}>
                      <p className="text-[24px] font-light">{stat.value}</p>
                      <p className="text-meta text-text-secondary uppercase">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Comments / Reviews Section */}
            <section>
              <div className="flex items-center gap-3 mb-12">
                <MessageSquare size={16} strokeWidth={1.5} />
                <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Community Reviews &mdash; 02</span>
              </div>
              <div className="space-y-12">
                {[
                  {
                    name: "Sarah Jenkins",
                    role: "Art Director, VOGUE",
                    comment: "The fluidity of the interactions is unparalleled. It sets a new benchmark for editorial digital experiences."
                  },
                  {
                    name: "David Rossi",
                    role: "Product Lead, NIKE",
                    comment: "A perfect blend of aesthetic precision and functional depth. The performance is especially impressive given the visual richness."
                  }
                ].map((review, i) => (
                  <div key={i} className="border-t border-border pt-8">
                    <p className="text-[18px] font-light leading-relaxed mb-6 italic">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-title uppercase tracking-wider">{review.name}</p>
                        <p className="text-meta text-text-secondary uppercase tracking-widest">{review.role}</p>
                      </div>
                      <span className="text-meta text-text-secondary opacity-30">MAY 2026</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}

