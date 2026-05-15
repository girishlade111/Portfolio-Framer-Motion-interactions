import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { Navbar } from '@/components/Navbar';
import { ProjectDetail } from '@/components/ProjectDetail';
import { Footer } from '@/components/Footer';
import { RecommendationGrid } from '@/components/RecommendationGrid';
import type { Metadata } from 'next';

const SITE_URL = 'https://girishlade.com';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Not Found' };

  const title = `${project.title} — Creative Development Project`;
  const description = `${project.description} Created by ${project.agency}. ${project.awards.length > 0 ? `Awards: ${project.awards.join(', ')}.` : ''} Built with ${project.technologies.join(', ')}.`;

  return {
    title,
    description,
    keywords: [
      project.title,
      project.category,
      project.agency,
      ...project.technologies,
      ...project.awards,
      'portfolio',
      'creative development',
      'web design',
      'Girish Lade',
    ],
    authors: [{ name: 'Girish Lade', url: SITE_URL }],
    creator: 'Girish Lade',
    publisher: 'Girish Lade',

    // Open Graph
    openGraph: {
      type: 'article',
      locale: 'en_US',
      url: `${SITE_URL}/project/${slug}`,
      siteName: 'Girish Lade Portfolio',
      title,
      description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 800,
          alt: `${project.title} — ${project.category}`,
          type: 'image/jpeg',
        },
      ],
      publishedTime: `${project.year}-${getMonthNumber(project.month)}-01T00:00:00Z`,
      modifiedTime: new Date().toISOString(),
      authors: ['Girish Lade'],
      tags: [project.category, ...project.technologies],
    },

    // Twitter
    twitter: {
      card: 'summary_large_image',
      title,
      description: project.description,
      images: [project.image],
      creator: '@girishlade',
      site: '@girishlade',
    },

    // Robots
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // Alternates
    alternates: {
      canonical: `${SITE_URL}/project/${slug}`,
    },
  };
}

function getMonthNumber(month: string): string {
  const months: Record<string, string> = {
    January: '01', February: '02', March: '03', April: '04',
    May: '05', June: '06', July: '07', August: '08',
    September: '09', October: '10', November: '11', December: '12',
  };
  return months[month] || '01';
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Structured Data for Project
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/project/${slug}`,
    image: project.image,
    author: {
      '@type': 'Person',
      name: 'Girish Lade',
      url: SITE_URL,
    },
    creator: {
      '@type': 'Organization',
      name: project.agency,
    },
    genre: project.category,
    dateCreated: `${project.year}-${getMonthNumber(project.month)}-01`,
    keywords: project.technologies.join(', '),
    award: project.awards,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: project.points / 20,
      bestRating: 5,
      worstRating: 1,
      ratingCount: project.awards.length,
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <Navbar />
      <ProjectDetail project={project} />
      <RecommendationGrid projects={projects.filter((p) => p.slug !== slug)} />
      <Footer />
    </main>
  );
}
