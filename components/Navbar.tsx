'use client';

import { useState, useEffect } from 'react';
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { SidebarMenu } from './SidebarMenu';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > (previous ?? 0) && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/80 backdrop-blur-md border-b border-border h-8"
        animate={{ y: hidden && !isMenuOpen ? -32 : 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="max-w-[1440px] mx-auto px-4 h-full flex items-center justify-between relative">
          {/* Left: Menu & Search */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-2 group"
              data-cursor-hover
            >
              <Menu size={14} strokeWidth={1.5} className="group-hover:opacity-50 transition-opacity" />
              <span className="text-meta uppercase tracking-widest hidden sm:block">Menu</span>
            </button>
            <div className="h-3 w-px bg-border hidden sm:block" />
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center gap-2 group"
              data-cursor-hover
            >
              <Search size={14} strokeWidth={1.5} className="group-hover:opacity-50 transition-opacity" />
              <span className="text-meta uppercase tracking-widest hidden sm:block">Search</span>
            </button>
          </div>

          {/* Center: Title */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <a href="/" className="text-title font-medium tracking-[0.3em] uppercase" data-cursor-hover>
              Portfolio &mdash; 2026
            </a>
          </div>

          {/* Right: Metadata */}
          <div className="flex items-center gap-4">
            <span className="text-meta uppercase tracking-widest text-text-secondary hidden md:block">
              Selected Works
            </span>
            <div className="h-3 w-px bg-border hidden md:block" />
            <a
              href="/"
              className="text-meta font-medium tracking-widest uppercase hover:opacity-50 transition-opacity"
              data-cursor-hover
            >
              Girish Lade
            </a>
          </div>

          {/* Search Overlay Mini */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute top-8 left-0 right-0 bg-white border-b border-border p-4 shadow-xl"
              >
                <div className="max-w-[1440px] mx-auto flex items-center gap-4">
                  <Search size={16} className="text-text-secondary" />
                  <input
                    type="text"
                    placeholder="Search projects, awards, articles..."
                    className="flex-1 bg-transparent border-none outline-none text-[14px] font-light placeholder:text-text-secondary/50"
                    autoFocus
                  />
                  <button onClick={() => setIsSearchOpen(false)}>
                    <X size={16} className="text-text-secondary" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && <SidebarMenu onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}

