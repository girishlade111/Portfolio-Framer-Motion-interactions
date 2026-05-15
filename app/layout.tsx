import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/ScrollProgress';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500'],
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['300', '400'],
});

const SITE_URL = 'https://ladestack.in';
const SITE_NAME = 'Girish Lade — Creative Development Portfolio';
const SITE_DESCRIPTION =
  'Award-winning creative development portfolio by Girish Lade. Specializing in FWA-inspired design, brutal minimalism, editorial layouts, interactive animations, and ultra-smooth user experiences. Built with Next.js, Framer Motion, and Tailwind CSS.';

export const metadata: Metadata = {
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
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
    creator: '@girishlade',
    site: '@girishlade',
  },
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
  verification: {
    google: 'google-site-verification-code',
  },
  category: 'technology',
  classification: 'Portfolio',
  referrer: 'origin-when-cross-origin',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light',
  themeColor: '#f5f5f5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://picsum.photos" />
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
                'https://linkedin.com/in/girish-lade-075bba201/',
                'https://www.instagram.com/girish_lade_/',
                'https://codepen.io/Girish-Lade-the-looper'
              ],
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
