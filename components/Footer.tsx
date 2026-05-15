'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const socialLinks = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/girishlade111' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@girishlade.com' },
];

export function Footer() {
  return (
    <footer className="bg-bg-dark text-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        {/* CTA Section */}
        <motion.div
          className="py-20 md:py-32 border-b border-white/10"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-white/40">Let&apos;s Connect</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-thin tracking-editorial mt-4 mb-8">
              Have a project in mind?
            </h2>
            <MagneticButton className="border border-white/20 px-8 py-4 text-sm font-medium tracking-wider uppercase text-white hover:bg-white hover:text-bg-dark transition-colors">
              <span className="flex items-center gap-2">
                Start a Conversation
                <ArrowUpRight size={16} />
              </span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Links */}
        <motion.div
          className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors group"
              data-cursor-hover
            >
              <link.icon size={16} strokeWidth={1.5} />
              <span>{link.label}</span>
              <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
            </a>
          ))}
        </motion.div>

        {/* Bottom */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 tracking-wider">
            &copy; 2026 Girish Lade. All rights reserved.
          </p>
          <p className="text-xs text-white/30 tracking-wider">
            Designed & Developed with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
