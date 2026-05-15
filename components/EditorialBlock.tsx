'use client';

import { motion } from 'framer-motion';

export function EditorialBlock() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-32">
      {/* Interview Section */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-20 md:mb-32"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <div className="lg:col-span-4">
          <span className="text-xs uppercase tracking-widest text-text-secondary">Interview</span>
          <h2 className="text-3xl md:text-4xl font-thin tracking-editorial mt-4">
            On Creative Process & Digital Craft
          </h2>
          <p className="text-sm text-text-secondary mt-4">
            Published May 2026 &middot; 8 min read
          </p>
        </div>
        <div className="lg:col-span-8">
          <blockquote className="text-2xl md:text-3xl font-thin leading-relaxed tracking-editorial mb-8">
            &ldquo;I believe the best digital experiences are those that disappear into the background,
            leaving only the content and the emotion it evokes.&rdquo;
          </blockquote>
          <div className="h-px bg-border my-8" />
          <p className="text-base leading-relaxed text-text-secondary max-w-2xl">
            In this conversation, we explore the intersection of brutal minimalism and rich interaction
            design, discussing how constraint-driven creativity produces the most compelling digital
            experiences. The interview covers topics from typography as a design system to the role
            of motion in creating spatial understanding.
          </p>
        </div>
      </motion.div>

      {/* Articles Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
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
            className="bg-white p-6 md:p-8 group"
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            transition={{ duration: 0.3 }}
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              {article.category}
            </span>
            <h3 className="text-lg font-light mt-3 mb-4 group-hover:text-text-secondary transition-colors leading-snug">
              {article.title}
            </h3>
            <span className="text-xs text-text-secondary">{article.date}</span>
          </motion.article>
        ))}
      </motion.div>

      {/* Comments Section */}
      <motion.div
        className="mt-20 md:mt-32 max-w-3xl"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-xs uppercase tracking-widest text-text-secondary">Community</span>
        <h2 className="text-3xl md:text-4xl font-thin tracking-editorial mt-4 mb-8">
          What People Are Saying
        </h2>

        <div className="space-y-8">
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
            <div key={index} className="border-t border-border pt-6">
              <p className="text-base leading-relaxed text-text-secondary mb-4 italic">
                &ldquo;{item.comment}&rdquo;
              </p>
              <div>
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-xs text-text-secondary">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
