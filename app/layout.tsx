import type { Metadata, Viewport } from 'next';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  preload: true,
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: true,
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yashaswi.life'),
  title: {
    default: 'Yashaswi — A Life Told in Light',
    template: '%s | Yashaswi',
  },
  description:
    'A digital autobiography woven as an interactive journey. From childhood curiosity to craft that outlives me. Built with Three.js, GSAP, and generative art.',
  keywords: [
    'portfolio',
    'personal website',
    'creative developer',
    'three.js',
    'generative art',
    'interactive storytelling',
    'webgl',
    'autobiography',
  ],
  authors: [{ name: 'Yashaswi', url: 'https://yashaswi.life' }],
  creator: 'Yashaswi',
  publisher: 'Yashaswi',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yashaswi.life',
    siteName: 'Yashaswi — A Life Told in Light',
    title: 'Yashaswi — A Life Told in Light',
    description:
      'A digital autobiography woven as an interactive journey. From childhood curiosity to craft that outlives me.',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Yashaswi — A Life Told in Light',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yashaswi — A Life Told in Light',
    description: 'A digital autobiography woven as an interactive journey.',
    images: ['/og-default.png'],
    creator: '@yashaswi',
  },
  verification: {
    google: 'google-site-verification-code',
  },
  other: {
    'theme-color': '#070707',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070707' },
    { media: '(prefers-color-scheme: light)', color: '#f2f0ed' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const htmlLang = 'en';

  return (
    <html lang={htmlLang} className={`${interTight.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap"
          media="print"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap"
          />
        </noscript>
      </head>
      <body className="min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Yashaswi',
              url: 'https://yashaswi.life',
              sameAs: [
                'https://github.com/yashaswi',
                'https://linkedin.com/in/yashaswi',
                'https://twitter.com/yashaswi',
              ],
              knowsAbout: [
                'Web Development',
                'Creative Coding',
                'Three.js',
                'Generative Art',
                'Design Systems',
                'Public Speaking',
                'Mentoring',
              ],
              description:
                'A digital autobiography woven as an interactive journey. From childhood curiosity to craft that outlives me.',
            }),
          }}
        />
      </body>
    </html>
  );
}
