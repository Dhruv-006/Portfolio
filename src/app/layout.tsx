import type { Metadata, Viewport } from 'next';
import '@fontsource/geist';
import '@fontsource/geist-mono';
import '@/styles/globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Dhruv Tapaniya | AI/ML Engineer & Software Developer',
  description: 'Explore Dhruv Tapaniya\'s portfolio, AI/ML projects, technical skills, software development work, and professional experience.',
  metadataBase: new URL('https://dhruvtapaniya.dev'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Dhruv Tapaniya | AI/ML Engineer & Software Developer',
    description: 'Explore Dhruv Tapaniya\'s portfolio, AI/ML projects, technical skills, software development work, and professional experience.',
    siteName: 'Dhruv Tapaniya Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Dhruv Tapaniya - AI/ML Engineer & Software Developer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhruv Tapaniya | AI/ML Engineer & Software Developer',
    description: 'Explore Dhruv Tapaniya\'s portfolio, AI/ML projects, technical skills, software development work, and professional experience.',
    images: ['/og-image.svg'],
    creator: '@dhruvtapaniya',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0F1115' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-screen" role="main">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}