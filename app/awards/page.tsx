'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { projects } from '@/lib/data';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

export default function AwardsPage() {
  const awardedProjects = projects.filter(p => p.awards.length > 0);

  return (
    <main className="bg-bg-primary">
      <Navbar />
      
      <div className="max-w-[1440px] mx-auto px-4 pt-32 pb-24">
        <motion.div 
          className="flex items-end justify-between mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Recognition</span>
            <h1 className="text-[48px] md:text-[80px] font-light leading-none tracking-tight mt-4">
              Awards & Grid
            </h1>
          </div>
          <span className="text-meta uppercase tracking-[0.2em] text-text-secondary hidden md:block pb-2">
            {awardedProjects.length} &mdash; Honors
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-border border-editorial overflow-hidden">
          {awardedProjects.map((project, index) => (
            <motion.div 
              key={project.slug} 
              className="col-span-12 md:col-span-4 bg-white p-8 md:p-12 flex flex-col justify-between aspect-square group"
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div className="w-10 h-10 border-editorial flex items-center justify-center">
                    <Award size={18} strokeWidth={1} />
                  </div>
                  <span className="text-meta text-text-secondary uppercase tracking-widest">{project.year}</span>
                </div>
                <h2 className="text-[24px] md:text-[32px] font-light leading-tight mb-4 group-hover:italic transition-all">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.awards.map(award => (
                    <span key={award} className="text-[9px] uppercase tracking-widest text-text-secondary border-b border-border">
                      {award}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-end mt-12">
                <div>
                  <p className="text-title uppercase">{project.category}</p>
                  <p className="text-meta text-text-secondary uppercase tracking-widest">{project.agency}</p>
                </div>
                <div className="text-[24px] font-light opacity-20">
                  {project.points}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}

