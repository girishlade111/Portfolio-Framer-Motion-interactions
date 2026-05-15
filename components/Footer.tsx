'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { label: 'Twitter', href: 'https://twitter.com/girishlade' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/girishlade' },
  { label: 'Email', href: 'mailto:hello@girishlade.com' },
];

export function Footer() {
  return (
    <footer className="bg-bg-dark text-white" style={{ minHeight: 140 }}>
      <div className="max-w-[1440px] mx-auto px-4 py-10 md:py-14">
        {/* CTA Section */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-[32px] md:text-[48px] font-light tracking-editorial font-[family-name:var(--font-inter-tight)]">
            Have a project in mind?
          </h2>
          <a
            href="mailto:hello@girishlade.com"
            className="inline-flex items-center gap-1.5 mt-4 text-[10px] uppercase tracking-[0.15em] text-white/60 hover:text-white transition-colors"
            data-cursor-hover
          >
            Start a Conversation
            <ArrowUpRight size={12} />
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="flex items-center gap-6 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-white/40 hover:text-white transition-colors tracking-[0.1em] uppercase"
              data-cursor-hover
            >
              {link.label}
            </a>
          ))}
        </motion.div>

        {/* Bottom metadata */}
        <div className="border-t border-white/[0.06] pt-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-[9px] text-white/30 tracking-[0.1em]">
            &copy; 2026 Girish Lade. All rights reserved.
          </p>
          <p className="text-[9px] text-white/30 tracking-[0.1em]">
            Designed & Developed with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
