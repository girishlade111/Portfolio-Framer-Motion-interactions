'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <motion.div
        className="text-center px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-[64px] md:text-[96px] font-light tracking-editorial mb-3 font-[family-name:var(--font-inter-tight)]">
          404
        </h1>
        <p className="text-[12px] text-text-secondary mb-6">Page not found</p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[10px] text-text-secondary hover:text-text-primary transition-colors uppercase tracking-[0.1em]"
        >
          <ArrowLeft size={12} />
          Back to Portfolio
        </Link>
      </motion.div>
    </main>
  );
}
