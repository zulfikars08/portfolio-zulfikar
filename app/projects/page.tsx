import Link from 'next/link';
import type { Metadata } from 'next';
import { Projects } from '@/components/Projects';
import { projects } from '@/data/projects';

type PageProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const isId = (await searchParams).lang === 'id';
  return {
    title: `${isId ? 'Proyek' : 'Projects'} | Zulfikar Airlangga Siswanto`,
    description: isId
      ? 'Proyek publik dan studi kasus profesional anonim oleh Zulfikar Airlangga Siswanto.'
      : 'Public projects and anonymized professional case studies by Zulfikar Airlangga Siswanto.',
    alternates: { canonical: '/projects' },
  };
}

export default async function ProjectIndex({ searchParams }: PageProps) {
  const locale = (await searchParams).lang === 'id' ? 'id' : 'en';
  const isId = locale === 'id';

  return (
    <main className="case-page min-h-screen">
      <header className="container pt-10 sm:pt-16">
        <Link href={`/?lang=${locale}`} prefetch={false} className="button button-secondary">← {isId ? 'Beranda' : 'Home'}</Link>
        <h1 className="section-title mt-10">{isId ? 'Portofolio proyek' : 'Project portfolio'}</h1>
        <p className="section-copy">{projects[locale].length} {isId ? 'proyek, dari aplikasi publik hingga sistem operasional internal.' : 'projects, from public applications to internal operational systems.'}</p>
      </header>
      <Projects locale={locale} />
    </main>
  );
}
