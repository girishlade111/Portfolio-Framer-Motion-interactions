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
      className="max-w-[1440px] mx-auto px-4 py-6 border-b border-border"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-wrap items-center gap-3">
        {/* Category filter */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => updateFilters({ category: e.target.value })}
            className="appearance-none bg-transparent border border-border px-3 py-1.5 pr-8 text-[10px] text-text-primary focus:outline-none focus:border-text-primary transition-colors"
            data-cursor-hover
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Month filter */}
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => updateFilters({ month: e.target.value })}
            className="appearance-none bg-transparent border border-border px-3 py-1.5 pr-8 text-[10px] text-text-primary focus:outline-none focus:border-text-primary transition-colors"
            data-cursor-hover
          >
            <option value="">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Year filter */}
        <div className="relative">
          <select
            value={selectedYear}
            onChange={(e) => updateFilters({ year: e.target.value })}
            className="appearance-none bg-transparent border border-border px-3 py-1.5 pr-8 text-[10px] text-text-primary focus:outline-none focus:border-text-primary transition-colors"
            data-cursor-hover
          >
            <option value="">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Clear */}
        {(selectedYear || selectedMonth || selectedCategory) && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => {
              setSelectedYear('');
              setSelectedMonth('');
              setSelectedCategory('');
              onFilterChange({ category: '', year: '', month: '', search: '' });
            }}
            className="text-[9px] uppercase tracking-[0.15em] text-text-secondary hover:text-text-primary transition-colors"
            data-cursor-hover
          >
            Clear
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
