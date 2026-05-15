'use client';

import { motion } from 'framer-motion';

export function EditorialBlock() {
  return (
    <section className="max-w-[1440px] mx-auto px-4 py-24 md:py-32">
      {/* Interview Section */}
      <motion.div
        className="grid grid-cols-12 gap-x-3 gap-y-16 mb-32 md:mb-48"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="col-span-12 lg:col-span-4">
          <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Interview</span>
          <h2 className="text-article-title mt-4 font-light leading-[1.1]">
            On Creative Process & Digital Craft
          </h2>
          <p className="text-meta text-text-secondary mt-4 tracking-[0.05em]">
            Published May 2026 &middot; 8 min read
          </p>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <blockquote className="text-[24px] md:text-[36px] font-light leading-[1.3] tracking-editorial mb-10">
            &ldquo;I believe the best digital experiences are those that disappear into the background,
            leaving only the content and the emotion it evokes.&rdquo;
          </blockquote>
          <div className="h-px bg-border my-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-wider mb-3">The Philosophy</h4>
              <p className="text-[13px] leading-[1.6] text-text-secondary">
                In this conversation, we explore the intersection of brutal minimalism and rich interaction
                design, discussing how constraint-driven creativity produces the most compelling digital
                experiences.
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-medium uppercase tracking-wider mb-3">The Outcome</h4>
              <p className="text-[13px] leading-[1.6] text-text-secondary">
                The interview covers topics from typography as a design system to the role
                of motion in creating spatial understanding and emotional connection.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quote Section - Oversized, right aligned */}
      <motion.div
        className="mb-32 md:mb-48 flex justify-end"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <blockquote className="max-w-[90%] md:max-w-4xl text-right">
          <p className="text-quote font-[100] tracking-[-0.04em] leading-[1.05]">
            &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
          </p>
          <cite className="block mt-8 text-meta text-text-secondary tracking-[0.2em] uppercase not-italic">
            &mdash; Steve Jobs
          </cite>
        </blockquote>
      </motion.div>

      {/* Articles Grid - Using 12 column logic */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border mb-32 md:mb-48 border-editorial">
        {[
          {
            category: 'Design Systems',
            title: 'Building Adaptive Design Tokens for Multi-Brand Platforms',
            date: 'April 2026',
            author: 'Girish Lade'
          },
          {
            category: 'Development',
            title: 'Performance Budgets: The Missing Layer in Frontend Architecture',
            date: 'March 2026',
            author: 'Girish Lade'
          },
          {
            category: 'Opinion',
            title: 'Why Brutalism Won the Web (And What Comes Next)',
            date: 'February 2026',
            author: 'Girish Lade'
          },
        ].map((article, index) => (
          <motion.article
            key={index}
            className="bg-bg-primary p-8 group flex flex-col justify-between aspect-square"
            whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
            transition={{ duration: 0.25 }}
          >
            <div>
              <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">
                {article.category}
              </span>
              <h3 className="text-[24px] font-light mt-4 leading-tight">
                {article.title}
              </h3>
            </div>
            <div className="flex justify-between items-end">
              <span className="text-meta text-text-secondary">{article.date}</span>
              <span className="text-meta text-text-secondary uppercase tracking-widest">{article.author}</span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Testimonial Section - FIXED: 3 columns desktop, 1 column mobile */}
      <motion.div
        className="mb-32 md:mb-48"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-end mb-12 border-b border-border pb-4">
          <div>
            <span className="text-meta uppercase tracking-[0.2em] text-text-secondary">Testimonials</span>
            <h2 className="text-[32px] font-light mt-2">What People Are Saying</h2>
          </div>
          <span className="text-meta text-text-secondary uppercase">03 Reviews</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
          {[
            {
              name: 'Alex Chen',
              role: 'Design Director',
              quote: 'The attention to micro-interactions here is extraordinary. Every transition feels intentional and meaningful.',
              date: 'May 12, 2026'
            },
            {
              name: 'Sarah Kim',
              role: 'Engineering Lead',
              quote: 'A masterclass in balancing performance with visual richness. The Lighthouse scores speak for themselves.',
              date: 'April 28, 2026'
            },
            {
              name: 'Marcus Thorne',
              role: 'Creative Developer',
              quote: 'Pushing the boundaries of what is possible with Framer Motion. The smoothness is unparalleled in current web design.',
              date: 'March 15, 2026'
            },
          ].map((item, index) => (
            <div key={index} className="flex flex-col h-full">
              <div className="flex-1">
                <blockquote className="text-[16px] leading-[1.6] font-light text-text-primary mb-8 italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <div className="border-t border-border pt-6">
                <p className="text-title font-medium uppercase tracking-wider">{item.name}</p>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-meta text-text-secondary">{item.role}</p>
                  <p className="text-[9px] text-text-secondary opacity-50">{item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

