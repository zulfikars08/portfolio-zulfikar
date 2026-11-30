import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectSlug } from '@/data/project-utils';
import { projects } from '@/data/projects';

export function generateStaticParams() {
  return projects.en.map((project) => ({ slug: projectSlug(project.title) }));
}

export async function generateMetadata({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const locale = (await searchParams).lang === 'id' ? 'id' : 'en';
  const index = projects.en.findIndex((item) => projectSlug(item.title) === slug);
  const project = index < 0 ? undefined : projects[locale][index];
  return project ? {
    title: `${project.title} | Zulfikar`,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: project.title, description: project.summary, images: project.screenshot ? [project.screenshot] : [] },
  } : {};
}

export default async function ProjectDetail({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }) {
  const { slug } = await params;
  const locale = (await searchParams).lang === 'id' ? 'id' : 'en';
  const index = projects.en.findIndex((item) => projectSlug(item.title) === slug);
  if (index < 0) notFound();
  const project = projects[locale][index];
  const isId = locale === 'id';
  const confidential = project.type.includes('Confidential') || project.type.includes('Rahasia');
  const facts = [
    [isId ? 'Masalah' : 'Problem', project.problem],
    [isId ? 'Solusi' : 'Solution', project.solution],
    [isId ? 'Peran saya' : 'My role', project.role],
    [isId ? 'Arsitektur teknis' : 'Technical architecture', project.architecture],
    [isId ? 'Hasil' : 'Result', project.impact],
    ['Status', project.status],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <main className="case-page section min-h-screen">
      <article className="container">
        <Link href={`/projects?lang=${locale}`} prefetch={false} className="button button-secondary">← {isId ? 'Semua proyek' : 'All projects'}</Link>
        <header className="my-10 max-w-4xl">
          <p className="muted text-sm">{project.type}</p>
          <h1 className="section-title mt-4">{project.title}</h1>
          <p className="section-copy mt-5">{project.summary}</p>
        </header>

        {!confidential && project.demoVideo ? <video controls preload="metadata" className="case-media h-auto w-full rounded-lg border border-zinc-200 object-contain"><source src={project.demoVideo} /></video>
          : !confidential && project.demoGif ? <Image unoptimized src={project.demoGif} alt={isId ? `Demo ${project.title}` : `${project.title} demo`} width={1280} height={720} priority sizes="(max-width: 1120px) 100vw, 1120px" className="case-media h-auto w-full rounded-lg border border-zinc-200 object-contain" />
          : project.screenshot && !confidential ? <Image src={project.screenshot} alt={isId ? `Tampilan aplikasi ${project.title}` : `${project.title} application screenshot`} width={project.screenshotWidth ?? 1280} height={project.screenshotHeight ?? 720} priority sizes="(max-width: 1120px) 100vw, 1120px" className="case-media h-auto w-full rounded-lg border border-zinc-200 object-contain" />
          : null}

        <div className="project-links my-8">
          {project.liveUrl && project.liveDemoLabel ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">{project.liveDemoLabel}</a> : null}
          {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">{project.backendGithubUrl ? 'Frontend GitHub' : 'GitHub'}</a> : null}
          {project.backendGithubUrl ? <a href={project.backendGithubUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">Backend GitHub</a> : null}
        </div>

        <div className="detail-grid">{facts.map(([label, value]) => <Info key={label} label={label} value={value} />)}</div>
        <section className="detail-card mt-6" aria-labelledby="workflow-title">
          <h2 id="workflow-title" className="text-xl font-semibold">{isId ? 'Alur kerja' : 'Workflow'}</h2>
          <ol className="mt-4 grid list-inside list-decimal gap-4 sm:grid-cols-2">
            {project.workflow.map((step) => <li key={step} className="leading-7 text-zinc-600">{step}</li>)}
          </ol>
        </section>
        <List title={isId ? 'Fitur utama' : 'Key features'} values={project.keyFeatures} />
        <List title={isId ? 'Tantangan teknis' : 'Engineering challenges'} values={project.challenges ?? []} />
        <List title={isId ? 'Keputusan teknis' : 'Technical decisions'} values={project.technicalDecisions} />
        <List title={isId ? 'Teknologi' : 'Tech stack'} values={project.techStack} tags />
        {confidential ? <Info label={isId ? 'Catatan kerahasiaan' : 'Confidentiality note'} value={project.confidentiality} className="mt-6" /> : null}
      </article>
    </main>
  );
}

function Info({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return <section className={`detail-card ${className}`}><h2 className="text-xl font-semibold">{label}</h2><p className="mt-3 leading-7 text-zinc-600">{value}</p></section>;
}

function List({ title, values, tags = false }: { title: string; values: string[]; tags?: boolean }) {
  if (!values.length) return null;
  return <section className="detail-card mt-6"><h2 className="text-xl font-semibold">{title}</h2><ul className={`mt-4 ${tags ? 'flex flex-wrap gap-2' : 'grid list-inside list-disc gap-3 sm:grid-cols-2'}`}>{values.map((value) => <li key={value} className={tags ? 'pill' : 'leading-7 text-zinc-600'}>{value}</li>)}</ul></section>;
}
