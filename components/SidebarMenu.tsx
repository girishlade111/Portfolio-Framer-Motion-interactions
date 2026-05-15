'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';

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
      staggerChildren: 0.03,
      delayChildren: 0.15,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.3 },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.2 + i * 0.03, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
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
      <div className="max-w-[1440px] mx-auto px-4 h-full flex flex-col">
        {/* Header */}
        <div className="h-8 flex items-center justify-between border-b border-border">
          <span className="text-[10px] tracking-[0.15em] uppercase">Menu</span>
          <button onClick={onClose} className="p-0.5" data-cursor-hover aria-label="Close menu">
            <X size={13} strokeWidth={1.2} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between py-12 lg:py-0">
          {/* Nav Items */}
          <motion.nav
            className="flex flex-col gap-1 lg:gap-2"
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
                      className="text-[40px] md:text-[56px] lg:text-[72px] font-light tracking-editorial leading-none font-[family-name:var(--font-inter-tight)]"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
                <span className="absolute bottom-0 left-0 w-0 h-px bg-text-primary group-hover:w-full transition-all duration-500" />
              </motion.a>
            ))}
          </motion.nav>

          {/* Right side */}
          <motion.div
            className="mt-8 lg:mt-0 lg:ml-16 flex flex-col gap-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <div className="w-full lg:w-64">
              <p className="text-[9px] uppercase tracking-[0.15em] text-text-secondary mb-3">Featured Project</p>
              <div className="aspect-[4/3] bg-bg-dark overflow-hidden mb-3">
                <img
                  src="https://picsum.photos/seed/featured/400/300"
                  alt="Featured project"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
              <h3 className="text-[12px] font-medium mb-0.5">Aurora Dashboard</h3>
              <p className="text-[10px] text-text-secondary">Real-time analytics platform</p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="h-8 flex items-center border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[9px] text-text-secondary tracking-[0.1em]">
            &copy; 2026 Girish Lade. All rights reserved.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
