'use client';

import { motion } from 'framer-motion';

export function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-gray-200 mb-4" />
      <div className="flex items-center justify-between py-4 border-b border-border">
        <div>
          <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
          <div className="h-3 w-20 bg-gray-200 rounded" />
        </div>
        <div className="h-3 w-8 bg-gray-200 rounded" />
      </div>
    </div>
  );
}
