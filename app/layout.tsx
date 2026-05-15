import type { Metadata, Viewport } from 'next';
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

const SITE_URL = 'https://girishlade.com';
const SITE_NAME = 'Girish Lade — Creative Development Portfolio';
const SITE_DESCRIPTION =
  'Award-winning creative development portfolio by Girish Lade. Specializing in FWA-inspired design, brutal minimalism, editorial layouts, interactive animations, and ultra-smooth user experiences. Built with Next.js, Framer Motion, and Tailwind CSS.';

export const metadata: Metadata = {
  // Primary Meta Tags (Long Form)
  title: {
    default: SITE_NAME,
    template: '%s | Girish Lade Portfolio',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Girish Lade',
    'portfolio',
    'creative developer',
    'frontend developer',
    'web designer',
    'UI/UX designer',
    'FWA',
    'Awwwards',
    'Framer Motion',
    'Next.js developer',
    'React developer',
    'TypeScript',
    'Tailwind CSS',
    'brutal minimalism',
    'editorial design',
    'interactive design',
    'motion design',
    'creative agency',
    'web development',
    'pixel perfect',
    'responsive design',
    'award-winning portfolio',
    'modern web design',
    'JavaScript developer',
    'animation developer',
  ],
  authors: [{ name: 'Girish Lade', url: SITE_URL }],
  creator: 'Girish Lade',
  publisher: 'Girish Lade',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },

  // Open Graph Meta Tags (Long Form)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Girish Lade — Creative Development Portfolio',
        type: 'image/png',
      },
      {
        url: '/og-image-square.png',
        width: 1200,
        height: 1200,
        alt: 'Girish Lade — Creative Development Portfolio',
        type: 'image/png',
      },
    ],
  },

  // Twitter Meta Tags (Short Form)
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: 'Award-winning creative development portfolio. FWA-inspired design with brutal minimalism and ultra-smooth interactions.',
    images: ['/og-image.png'],
    creator: '@girishlade',
    site: '@girishlade',
  },

  // Robots Meta Tags
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verification Meta Tags
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
    yahoo: 'yahoo-verification-code',
    other: {
      'msvalidate.01': 'bing-verification-code',
    },
  },

  // Additional Meta Tags
  category: 'technology',
  classification: 'Portfolio',
  referrer: 'origin-when-cross-origin',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#1d1d1d',
      },
    ],
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f5' },
    { media: '(prefers-color-scheme: dark)', color: '#1d1d1d' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://picsum.photos" />

        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />

        {/* Structured Data - Person */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Girish Lade',
              url: SITE_URL,
              jobTitle: 'Creative Developer & Designer',
              description: SITE_DESCRIPTION,
              sameAs: [
                'https://github.com/girishlade111',
                'https://linkedin.com/in/girishlade',
                'https://twitter.com/girishlade',
              ],
              knowsAbout: [
                'Web Development',
                'Frontend Development',
                'UI/UX Design',
                'Motion Design',
                'Creative Coding',
                'React',
                'Next.js',
                'TypeScript',
                'Framer Motion',
                'Tailwind CSS',
              ],
            }),
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              author: {
                '@type': 'Person',
                name: 'Girish Lade',
              },
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: `${SITE_URL}/?search={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />

        {/* Structured Data - Portfolio */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'CreativeWork',
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              author: {
                '@type': 'Person',
                name: 'Girish Lade',
              },
              genre: 'Portfolio',
              keywords: 'creative development, web design, FWA, Awwwards, brutal minimalism',
            }),
          }}
        />
      </head>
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
