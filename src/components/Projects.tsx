'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/data/dictionary';
import { projects, type CaseStudy } from '@/data/projects';
import { projectSlug } from '@/data/project-utils';

type Filter = 'all' | 'web' | 'integration';
const filters: Filter[] = ['all', 'web', 'integration'];
const integrationTools = ['ERPNext', 'REST API', 'Postman', 'Hermes', 'ChatGPT', 'Claude Code', 'Cursor', 'Copilot'];

export function matchesProjectFilter(project: CaseStudy, filter: Filter) {
  if (filter === 'web') return !project.categories.includes('mobile');
  if (filter === 'integration') return project.categories.includes('erp') || project.techStack.some((tech) => ['REST API', 'Fastify'].includes(tech));
  return true;
}

export function Projects({ locale }: { locale: Locale }) {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const isId = locale === 'id';
  const labels = isId
    ? { all: 'Semua', web: 'Aplikasi Web', integration: 'Integrasi' }
    : { all: 'All', web: 'Web Apps', integration: 'Integration' };
  const filteredProjects = projects[locale].filter((project) => matchesProjectFilter(project, activeFilter));
  const showCurrentWork = activeFilter !== 'web';

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section-title">{isId ? 'Proyek & studi kasus' : 'Projects & case studies'}</h2>
        <p className="section-copy">{isId
          ? 'Aplikasi web, sistem operasional, dan integrasi API. Studi kasus profesional tetap anonim.'
          : 'Web applications, operational systems, and API integrations. Professional case studies remain anonymized.'}</p>

        <div className="filter-row mt-8" role="group" aria-label={isId ? 'Filter proyek' : 'Project filters'}>
          {filters.map((filter) => (
            <button key={filter} type="button" className="filter-button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>
              {labels[filter]}
            </button>
          ))}
        </div>
        <p className="muted my-5 text-sm" role="status" aria-live="polite" aria-atomic="true">
          {filteredProjects.length} {isId ? 'dari' : 'of'} {projects[locale].length} {isId ? 'studi kasus' : 'case studies'}
          {showCurrentWork ? (isId ? ' + ringkasan pekerjaan saat ini' : ' + current work summary') : ''}
        </p>

        {showCurrentWork ? (
          <article className="project-feature mb-6 border border-indigo-100 bg-indigo-50/40 p-6 sm:p-8" aria-labelledby="integration-title">
            <p className="muted text-sm">{isId ? 'Pekerjaan saat ini' : 'Current work'} · PT Wistara Jaya Ananta</p>
            <h3 id="integration-title" className="mt-3 text-2xl font-semibold tracking-tight">ERPNext × CEISA</h3>
            <p className="mt-4 max-w-3xl leading-7 text-zinc-600">{isId
              ? 'Koordinasi integrasi berbantuan AI: verifikasi CEISA DEV, dokumentasi API, koordinasi UAT (~10), dan perencanaan HR. Peran berfokus pada koordinasi, verifikasi, dan dokumentasi, bukan pengembangan kode.'
              : 'AI-assisted integration coordination: CEISA DEV verification, API documentation, UAT coordination (~10), and HR planning. The role focuses on coordination, verification, and documentation, not writing code.'}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={isId ? 'Alat yang digunakan' : 'Tools used'}>
              {integrationTools.map((tool) => <li key={tool} className="pill">{tool}</li>)}
            </ul>
            <div className="project-links mt-6">
              <Link href={`/?lang=${locale}#experience`} prefetch={false} className="button button-secondary">{isId ? 'Lihat pengalaman' : 'View experience'}</Link>
            </div>
          </article>
        ) : null}

        <div className="project-grid">
          {filteredProjects.map((project) => {
            const index = projects[locale].indexOf(project);
            const featured = index === 0;
            return (
              <article key={project.title} className={`project-card${featured ? ' project-feature' : ''}`}>
                {featured ? <Image src="/projects/mini-erp.png" alt={isId ? 'Tampilan Mini ERP Invoicing System' : 'Mini ERP Invoicing System screenshot'} width={640} height={360} sizes="(max-width: 640px) 100vw, 320px" className="mb-6 h-auto w-full max-w-xs rounded-md border border-zinc-200 object-contain" /> : null}
                <p className="muted text-sm">{project.type}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-4 leading-7 text-zinc-600">{project.summary}</p>
                {project.status ? <p className="muted mt-4 text-sm leading-6">{project.status}</p> : null}
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={isId ? 'Teknologi' : 'Technology'}>
                  {project.techStack.slice(0, 6).map((tech) => <li key={tech} className="pill">{tech}</li>)}
                </ul>
                <div className="project-links mt-6">
                  <Link href={`/projects/${projectSlug(projects.en[index].title)}?lang=${locale}`} prefetch={false} className="button button-secondary">{isId ? 'Baca studi kasus' : 'Read case study'}</Link>
                  {project.liveUrl && project.liveDemoLabel ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">{project.liveDemoLabel}</a> : null}
                  {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">{project.backendGithubUrl ? 'Frontend GitHub' : 'GitHub'}</a> : null}
                  {project.backendGithubUrl ? <a href={project.backendGithubUrl} target="_blank" rel="noopener noreferrer" className="button button-secondary">Backend GitHub</a> : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
