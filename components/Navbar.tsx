'use client';

import { useState, useEffect } from 'react';
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, Search } from 'lucide-react';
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
        className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-1"
              data-cursor-hover
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1"
              data-cursor-hover
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <input
                    type="text"
                    placeholder="Search projects..."
                    className="w-full text-sm bg-transparent border-b border-text-primary outline-none py-1 placeholder:text-text-secondary"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center - Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <a href="/" className="text-sm font-semibold tracking-widest uppercase" data-cursor-hover>
              Portfolio
            </a>
          </div>

          {/* Right */}
          <div className="flex items-center">
            <a
              href="/"
              className="text-xs font-medium tracking-widest uppercase text-text-secondary hover:text-text-primary transition-colors"
              data-cursor-hover
            >
              Girish Lade
            </a>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && <SidebarMenu onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
