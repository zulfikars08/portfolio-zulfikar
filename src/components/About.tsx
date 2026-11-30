'use client';
import { useEffect, useRef } from 'react';
import type { Locale } from '@/data/dictionary';
import { projects } from '@/data/projects';

function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => { const progress = Math.min((now - start) / 2000, 1); node.textContent = String(Math.round(value * (1 - (1 - progress) ** 3))); if (progress < 1) frame = requestAnimationFrame(step); };
      frame = requestAnimationFrame(step);
    });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <div className="stat-card"><strong><span ref={ref} aria-hidden="true">{value}</span><span className="sr-only">{value}</span></strong><span>{label}</span></div>;
}
export function About({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  return <section id="about" className="section section-tinted"><div className="container">
    <div className="about-grid"><div><p className="eyebrow">{id ? 'Tentang Saya' : 'About Me'}</p><h2 className="section-title">{id ? 'Software yang berangkat dari kebutuhan nyata.' : 'Software grounded in real work.'}</h2></div><div className="about-copy"><p>{id ? 'Saya Full Stack Developer dengan pengalaman di aplikasi web dan mobile, dashboard, REST API, serta sistem operasional bisnis. Saya bekerja dengan Laravel, Next.js, Flutter, dan database SQL.' : 'I’m a Full Stack Developer with experience in web and mobile applications, dashboards, REST APIs, and business operations systems. I work with Laravel, Next.js, Flutter, and SQL databases.'}</p><p>{id ? 'Di PT Wistara Jaya Ananta, saya mengoordinasikan pengembangan berbantuan AI, menerjemahkan kebutuhan bisnis, memverifikasi integrasi CEISA DEV, dan menjalankan UAT. Fokus saya: kebutuhan yang jelas dan hasil yang terverifikasi.' : 'At PT Wistara Jaya Ananta, I coordinate AI-assisted development, translate business requirements, verify CEISA DEV integration, and run UAT. My focus: clear requirements and verified results.'}</p></div></div>
    <div className="stats-grid"><Stat value={projects[locale].length} label={id ? 'Proyek' : 'Projects'} /><Stat value={projects[locale].length} label={id ? 'Studi Kasus' : 'Case Studies'} /><Stat value={28} label={id ? 'Repo GitHub Publik' : 'Public GitHub Repos'} /><Stat value={547} label="TOEFL ITP" /></div>
    <div className="availability-card"><div><p className="eyebrow">{id ? 'Ketersediaan' : 'Availability'}</p><h3>{id ? 'Tersedia mulai 7 Desember 2026' : 'Available from 7 December 2026'}</h3><p>{id ? 'Masa pemberitahuan 2 minggu.' : '2 weeks’ notice.'}</p></div><a href="#contact" className="button button-secondary">{id ? 'Mari Berdiskusi' : 'Let’s Talk'}<span aria-hidden="true">↗</span></a></div>
  </div></section>;
}
