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
        className="fixed top-0 left-0 right-0 z-50 bg-bg-nav border-b border-border"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        style={{ height: 32 }}
      >
        <div className="max-w-[1440px] mx-auto px-4 h-full flex items-center justify-between">
          {/* Left: logo, menu, search */}
          <div className="flex items-center gap-3">
            <a href="/" className="text-[10px] font-medium tracking-[0.15em] uppercase" data-cursor-hover>
              Portfolio
            </a>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-0.5"
              data-cursor-hover
              aria-label="Open menu"
            >
              <Menu size={13} strokeWidth={1.2} />
            </button>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-0.5"
              data-cursor-hover
              aria-label="Search"
            >
              <Search size={13} strokeWidth={1.2} />
            </button>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 160, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full text-[10px] bg-transparent border-b border-text-primary outline-none py-0.5 placeholder:text-text-secondary"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: page title */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:block">
            <span className="text-[10px] tracking-[0.2em] uppercase text-text-secondary">
              Selected Works
            </span>
          </div>

          {/* Right: user name */}
          <div className="flex items-center">
            <a
              href="/"
              className="text-[10px] font-medium tracking-[0.12em] uppercase text-text-secondary hover:text-text-primary transition-colors"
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
