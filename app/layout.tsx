import type { Metadata } from 'next';
import { IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const sans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL('https://portfolio-zulfikar.vercel.app'),
  title: 'Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  keywords: [
    'Zulfikar Airlangga Siswanto',
    'Full Stack Developer',
    'Laravel Developer',
    'Next.js Developer',
    'Flutter Developer',
    'PostgreSQL',
    'MySQL',
    'ERP Developer',
    'Dashboard Developer',
    'Portfolio',
  ],
  openGraph: {
    title: 'Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Zulfikar Airlangga Siswanto Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Zulfikar Airlangga Siswanto', url: 'https://portfolio-zulfikar.vercel.app', jobTitle: 'Full Stack Developer', sameAs: ['https://github.com/zulfikars08'] };
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />{children}</body>
    </html>
  );
}
