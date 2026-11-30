import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://www.zulfikarairlangga.my.id'),
  title: 'Zulfikar Airlangga Siswanto — Full Stack Developer Portfolio',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Zulfikar Airlangga Siswanto — Full Stack Developer',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Zulfikar Airlangga Siswanto — Full Stack Developer' }],
  },
  twitter: { card: 'summary_large_image', title: 'Zulfikar Airlangga Siswanto — Full Stack Developer', images: ['/og-image.png'] },
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: 'Zulfikar Airlangga Siswanto', url: 'https://www.zulfikarairlangga.my.id', jobTitle: 'Full Stack Developer', sameAs: ['https://github.com/zulfikars08'] };
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />{children}</body></html>;
}
