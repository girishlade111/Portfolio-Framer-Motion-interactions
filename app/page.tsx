'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroGrid } from '@/components/HeroGrid';
import { FilterSection } from '@/components/FilterSection';
import { EditorialBlock } from '@/components/EditorialBlock';
import { RecommendationGrid } from '@/components/RecommendationGrid';
import { Footer } from '@/components/Footer';
import { projects } from '@/lib/data';

export default function Home() {
  const [filters, setFilters] = useState({
    category: '',
    year: '',
    month: '',
    search: '',
  });

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      if (filters.category && project.category !== filters.category) return false;
      if (filters.year && project.year !== filters.year) return false;
      if (filters.month && project.month !== filters.month) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        return (
          project.title.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filters]);

  return (
    <main>
      <Navbar />
      <HeroGrid projects={filteredProjects} />
      <FilterSection onFilterChange={setFilters} />
      <EditorialBlock />
      <RecommendationGrid projects={projects} />
      <Footer />
    </main>
  );
}
