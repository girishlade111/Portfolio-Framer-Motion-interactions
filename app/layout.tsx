import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/ScrollProgress';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Portfolio — Creative Development & Design',
  description:
    'Award-winning creative development portfolio. FWA-inspired design with brutal minimalism, editorial layouts, and ultra-smooth interactions.',
  keywords: ['portfolio', 'creative', 'design', 'development', 'FWA', 'Awwwards'],
  openGraph: {
    title: 'Portfolio — Creative Development & Design',
    description: 'Award-winning creative development portfolio.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
