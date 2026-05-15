'use client';

import { motion } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const navItems = [
  { label: 'Index', href: '/' },
  { label: 'Works', href: '#portfolio' },
  { label: 'Awards', href: '#' },
  { label: 'Journal', href: '#' },
  { label: 'Studio', href: '#' },
  { label: 'Contact', href: '#' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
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
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4 },
  },
};

interface SidebarMenuProps {
  onClose: () => void;
}

export function SidebarMenu({ onClose }: SidebarMenuProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-white flex flex-col"
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Top Bar */}
      <div className="h-8 flex items-center justify-between px-4 border-b border-border">
        <span className="text-meta uppercase tracking-[0.2em]">Navigation</span>
        <button onClick={onClose} className="flex items-center gap-2 group" data-cursor-hover>
          <span className="text-meta uppercase tracking-widest group-hover:opacity-50 transition-opacity">Close</span>
          <X size={14} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 max-w-[1440px] mx-auto w-full px-4 py-12 md:py-0">
        {/* Left Side: Navigation */}
        <motion.nav
          className="col-span-12 md:col-span-7 flex flex-col justify-center gap-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {navItems.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              variants={itemVariants}
              onClick={onClose}
              className="group flex items-baseline gap-6"
              data-cursor-hover
            >
              <span className="text-meta text-text-secondary/40 font-normal">0{i + 1}</span>
              <span className="text-[48px] md:text-[80px] lg:text-[110px] font-light leading-[0.9] tracking-[-0.04em] group-hover:translate-x-4 transition-transform duration-500 group-hover:italic">
                {item.label}
              </span>
            </motion.a>
          ))}
        </motion.nav>

        {/* Right Side: Featured & Info */}
        <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col justify-center mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="text-meta uppercase tracking-[0.2em] text-text-secondary block mb-6">Featured Project</span>
            <div className="aspect-[4/5] bg-bg-primary border-editorial overflow-hidden relative group mb-6">
              <Image
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800"
                alt="Featured"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-title font-normal uppercase tracking-wider mb-1">Ether Vision</h3>
                <p className="text-meta text-text-secondary">Spatial Computing &mdash; 2026</p>
              </div>
              <ArrowRight size={14} className="text-text-secondary" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="h-16 md:h-24 border-t border-border flex items-center justify-between px-4">
        <div className="flex items-center gap-12">
          <a href="mailto:admin@ladestack.in" className="text-meta uppercase tracking-widest hover:opacity-50 transition-opacity" data-cursor-hover>
            Contact
          </a>
          <div className="h-3 w-px bg-border" />
          <div className="flex gap-8">
            <a href="https://www.instagram.com/girish_lade_/" target="_blank" rel="noopener noreferrer" className="text-meta uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors" data-cursor-hover>IG</a>
            <a href="https://www.linkedin.com/in/girish-lade-075bba201/" target="_blank" rel="noopener noreferrer" className="text-meta uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors" data-cursor-hover>LI</a>
            <a href="https://github.com/girishlade111" target="_blank" rel="noopener noreferrer" className="text-meta uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors" data-cursor-hover>GH</a>
            <a href="https://codepen.io/Girish-Lade-the-looper" target="_blank" rel="noopener noreferrer" className="text-meta uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors" data-cursor-hover>CP</a>
          </div>
        </div>
        <a href="https://ladestack.in" target="_blank" rel="noopener noreferrer" className="h-10 md:h-12 border border-border px-8 flex items-center text-meta uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all duration-300" data-cursor-hover>
          ladestack.in
        </a>
      </div>
    </motion.div>
  );
}

