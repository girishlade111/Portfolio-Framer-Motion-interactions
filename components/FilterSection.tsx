'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown } from 'lucide-react';
import { categories, years, months } from '@/lib/data';

interface FilterSectionProps {
  onFilterChange: (filters: { category: string; year: string; month: string; search: string }) => void;
}

export function FilterSection({ onFilterChange }: FilterSectionProps) {
  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const updateFilters = (updates: Partial<{ category: string; year: string; month: string; search: string }>) => {
    const newFilters = {
      search,
      year: selectedYear,
      month: selectedMonth,
      category: selectedCategory,
      ...updates,
    };
    if (updates.search !== undefined) setSearch(updates.search);
    if (updates.year !== undefined) setSelectedYear(updates.year);
    if (updates.month !== undefined) setSelectedMonth(updates.month);
    if (updates.category !== undefined) setSelectedCategory(updates.category);
    onFilterChange(newFilters);
  };

  return (
    <motion.section
      className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-12 border-b border-border"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
        {/* Category filter */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => updateFilters({ category: e.target.value })}
            className="appearance-none bg-transparent border border-border px-4 py-2.5 pr-10 text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors min-w-[160px]"
            data-cursor-hover
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Month filter */}
        <div className="relative">
          <select
            value={selectedMonth}
            onChange={(e) => updateFilters({ month: e.target.value })}
            className="appearance-none bg-transparent border border-border px-4 py-2.5 pr-10 text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors min-w-[140px]"
            data-cursor-hover
          >
            <option value="">All Months</option>
            {months.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Year filter */}
        <div className="relative">
          <select
            value={selectedYear}
            onChange={(e) => updateFilters({ year: e.target.value })}
            className="appearance-none bg-transparent border border-border px-4 py-2.5 pr-10 text-sm text-text-primary focus:outline-none focus:border-text-primary transition-colors min-w-[120px]"
            data-cursor-hover
          >
            <option value="">All Years</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
        </div>

        {/* Search */}
        <div className="relative flex-1 min-w-0 w-full md:w-auto">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            value={search}
            onChange={(e) => updateFilters({ search: e.target.value })}
            placeholder="Search projects..."
            className="w-full bg-transparent border border-border pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-text-primary transition-colors"
            data-cursor-hover
          />
        </div>

        {/* Clear */}
        {(selectedCategory || selectedYear || selectedMonth || search) && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => {
              setSearch('');
              setSelectedYear('');
              setSelectedMonth('');
              setSelectedCategory('');
              onFilterChange({ category: '', year: '', month: '', search: '' });
            }}
            className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap"
            data-cursor-hover
          >
            Clear All
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
