'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Linkedin, Github, Terminal, Mail } from 'lucide-react';

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/girish_lade_/', icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/girish-lade-075bba201/', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/girishlade111', icon: Github },
  { label: 'Codepen', href: 'https://codepen.io/Girish-Lade-the-looper', icon: Terminal },
  { label: 'Email', href: 'mailto:admin@ladestack.in', icon: Mail },
];

export function Footer() {
  return (
    <footer className="bg-bg-dark text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 pt-32 pb-12 flex flex-col justify-between" style={{ minHeight: 600 }}>
        {/* Large CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <span className="text-meta uppercase tracking-[0.3em] text-white/40 mb-8 block">Project Inquiry</span>
          <h2 className="text-footer-cta font-light tracking-[-0.04em] max-w-4xl leading-[0.95]">
            Have a project in mind?
          </h2>
          <a
            href="mailto:admin@ladestack.in"
            className="group flex items-center gap-6 mt-16"
            data-cursor-hover
          >
            <div className="w-16 h-16 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </div>
            <span className="text-[20px] font-light tracking-tight border-b border-white/20 pb-1 group-hover:border-white transition-colors">
              Get in touch &mdash; admin@ladestack.in
            </span>
          </a>
        </motion.div>

        {/* Bottom Section */}
        <div className="mt-32">
          <div className="h-px bg-white/10 mb-12" />
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6 lg:col-span-8">
              <div className="flex flex-wrap gap-x-12 gap-y-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-meta text-white/50 hover:text-white transition-colors tracking-[0.2em] uppercase"
                    data-cursor-hover
                  >
                    <link.icon size={12} strokeWidth={1.5} />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col items-start md:items-end justify-between">
              <p className="text-meta text-white/30 tracking-[0.1em] uppercase">
                &copy; 2026 Girish Lade &middot; Precision Design
              </p>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-meta text-white/30 hover:text-white transition-colors mt-4 md:mt-0 uppercase tracking-widest"
              >
                Back to Top &uarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

