'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const navItems = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.03, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

interface SidebarMenuProps {
  onClose: () => void;
}

export function SidebarMenu({ onClose }: SidebarMenuProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-white"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-full flex flex-col">
        {/* Header */}
        <div className="h-16 flex items-center justify-between border-b border-border">
          <span className="text-sm font-semibold tracking-widest uppercase">Menu</span>
          <button onClick={onClose} className="p-1" data-cursor-hover aria-label="Close menu">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between py-16 lg:py-0">
          {/* Nav Items */}
          <motion.nav
            className="flex flex-col gap-2 lg:gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="group relative overflow-hidden"
                variants={itemVariants}
                onClick={onClose}
                data-cursor-hover
              >
                <div className="flex overflow-hidden">
                  {item.label.split('').map((letter, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      variants={letterVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-5xl md:text-7xl lg:text-8xl font-thin tracking-editorial leading-none"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-text-primary group-hover:w-full transition-all duration-500" />
              </motion.a>
            ))}
          </motion.nav>

          {/* Right side - Featured & CTA */}
          <motion.div
            className="mt-12 lg:mt-0 lg:ml-16 flex flex-col gap-8"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {/* Featured Project Card */}
            <div className="w-full lg:w-80">
              <p className="text-xs uppercase tracking-widest text-text-secondary mb-4">Featured Project</p>
              <div className="aspect-[4/3] bg-bg-dark rounded-sm overflow-hidden mb-4">
                <img
                  src="https://picsum.photos/seed/featured/400/300"
                  alt="Featured project"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <h3 className="text-lg font-medium mb-1">Aurora Dashboard</h3>
              <p className="text-sm text-text-secondary">Real-time analytics platform</p>
            </div>

            {/* CTA */}
            <div>
              <MagneticButton className="bg-text-primary text-white px-8 py-3 text-sm font-medium tracking-wider uppercase">
                Get in Touch
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="h-16 flex items-center border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-xs text-text-secondary tracking-wider">
            &copy; 2026 Girish Lade. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
