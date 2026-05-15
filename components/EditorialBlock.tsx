'use client';

import { motion } from 'framer-motion';

export function EditorialBlock() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 py-16 md:py-24">
      {/* Interview Section */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-20 md:mb-32"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="lg:col-span-4">
          <span className="text-[10px] uppercase tracking-[0.15em] text-text-secondary">Interview</span>
          <h2 className="text-[28px] md:text-[48px] font-light tracking-editorial mt-3 font-[family-name:var(--font-inter-tight)]">
            On Creative Process & Digital Craft
          </h2>
          <p className="text-[10px] text-text-secondary mt-3 tracking-[0.05em]">
            Published May 2026 &middot; 8 min read
          </p>
        </div>
        <div className="lg:col-span-8">
          <blockquote className="text-[20px] md:text-[32px] font-light leading-[1.4] tracking-editorial mb-8 font-[family-name:var(--font-inter-tight)]">
            &ldquo;I believe the best digital experiences are those that disappear into the background,
            leaving only the content and the emotion it evokes.&rdquo;
          </blockquote>
          <div className="h-px bg-border my-6" />
          <p className="text-[14px] leading-[1.7] text-text-secondary max-w-2xl">
            In this conversation, we explore the intersection of brutal minimalism and rich interaction
            design, discussing how constraint-driven creativity produces the most compelling digital
            experiences. The interview covers topics from typography as a design system to the role
            of motion in creating spatial understanding.
          </p>
        </div>
      </motion.div>

      {/* Quote Section - Oversized, right aligned */}
      <motion.div
        className="mb-20 md:mb-32 flex justify-end"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <blockquote className="max-w-3xl text-right">
          <p className="text-[32px] md:text-[48px] font-light leading-[1.3] tracking-editorial font-[family-name:var(--font-inter-tight)]">
            &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
          </p>
          <cite className="block mt-4 text-[10px] text-text-secondary tracking-[0.15em] uppercase not-italic">
            &mdash; Steve Jobs
          </cite>
        </blockquote>
      </motion.div>

      {/* Articles Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border mb-20 md:mb-32"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {[
          {
            category: 'Design Systems',
            title: 'Building Adaptive Design Tokens for Multi-Brand Platforms',
            date: 'April 2026',
          },
          {
            category: 'Development',
            title: 'Performance Budgets: The Missing Layer in Frontend Architecture',
            date: 'March 2026',
          },
          {
            category: 'Opinion',
            title: 'Why Brutalism Won the Web (And What Comes Next)',
            date: 'February 2026',
          },
        ].map((article, index) => (
          <motion.article
            key={index}
            className="bg-white p-5 md:p-6 group"
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.03)' }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-[9px] uppercase tracking-[0.2em] text-text-secondary">
              {article.category}
            </span>
            <h3 className="text-[13px] font-light mt-2 mb-3 group-hover:text-text-secondary transition-colors leading-snug">
              {article.title}
            </h3>
            <span className="text-[10px] text-text-secondary">{article.date}</span>
          </motion.article>
        ))}
      </motion.div>

      {/* Comments Section */}
      <motion.div
        className="max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-[10px] uppercase tracking-[0.15em] text-text-secondary">Community</span>
        <h2 className="text-[24px] md:text-[32px] font-light tracking-editorial mt-3 mb-8 font-[family-name:var(--font-inter-tight)]">
          What People Are Saying
        </h2>

        <div className="space-y-6">
          {[
            {
              name: 'Alex Chen',
              role: 'Design Director, IDEO',
              comment: 'The attention to micro-interactions here is extraordinary. Every transition feels intentional and meaningful.',
            },
            {
              name: 'Sarah Kim',
              role: 'Engineering Lead, Stripe',
              comment: 'A masterclass in balancing performance with visual richness. The Lighthouse scores speak for themselves.',
            },
          ].map((item, index) => (
            <div key={index} className="border-t border-border pt-5">
              <p className="text-[14px] leading-[1.7] text-text-secondary mb-3">
                &ldquo;{item.comment}&rdquo;
              </p>
              <div>
                <p className="text-[11px] font-medium">{item.name}</p>
                <p className="text-[10px] text-text-secondary">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
