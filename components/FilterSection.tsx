'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { categories, years, months } from '@/lib/data';

interface FilterSectionProps {
  onFilterChange: (filters: { category: string; year: string; month: string; search: string }) => void;
}

export function FilterSection({ onFilterChange }: FilterSectionProps) {
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const updateFilters = (updates: Partial<{ category: string; year: string; month: string; search: string }>) => {
    const newFilters = {
      search: '',
      year: selectedYear,
      month: selectedMonth,
      category: selectedCategory,
      ...updates,
    };
    if (updates.year !== undefined) setSelectedYear(updates.year);
    if (updates.month !== undefined) setSelectedMonth(updates.month);
    if (updates.category !== undefined) setSelectedCategory(updates.category);
    onFilterChange(newFilters);
  };

  return (
    <motion.section
      className="max-w-[1440px] mx-auto px-4 py-12 md:py-24"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-meta uppercase tracking-[0.2em] text-text-secondary mr-4">Filter By</span>
        
        {/* Category filter */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => updateFilters({ category: e.target.value })}
            className="appearance-none bg-white border border-border h-8 px-4 pr-10 text-meta uppercase tracking-widest text-text-primary focus:outline-none focus:border-black transition-all duration-300"
            data-cursor-hover
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Month filter */}
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => updateFilters({ month: e.target.value })}
            className="appearance-none bg-white border border-border h-8 px-4 pr-10 text-meta uppercase tracking-widest text-text-primary focus:outline-none focus:border-black transition-all duration-300"
            data-cursor-hover
          >
            <option value="">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Year filter */}
        <div className="relative">
          <select
            value={selectedYear}
            onChange={(e) => updateFilters({ year: e.target.value })}
            className="appearance-none bg-white border border-border h-8 px-4 pr-10 text-meta uppercase tracking-widest text-text-primary focus:outline-none focus:border-black transition-all duration-300"
            data-cursor-hover
          >
            <option value="">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Clear */}
        {(selectedYear || selectedMonth || selectedCategory) && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => {
              setSelectedYear('');
              setSelectedMonth('');
              setSelectedCategory('');
              onFilterChange({ category: '', year: '', month: '', search: '' });
            }}
            className="text-meta uppercase tracking-[0.2em] text-text-secondary hover:text-text-primary transition-colors ml-4 border-b border-border"
            data-cursor-hover
          >
            Clear Filters
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}

