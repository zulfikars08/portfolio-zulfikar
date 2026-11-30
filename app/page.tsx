'use client';
import { useEffect, useState } from 'react';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Education } from '@/components/Education';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { dictionary, type Locale } from '@/data/dictionary';
export default function Home() {
  const [locale, setLocale] = useState<Locale>('en');
  const t = dictionary[locale];
  useEffect(() => {
    const query = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('locale');
    if (query === 'en' || query === 'id') setLocale(query);
    else if (saved === 'en' || saved === 'id') setLocale(saved);
  }, []);
  useEffect(() => { document.documentElement.lang = locale; localStorage.setItem('locale', locale); }, [locale]);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Content stays visible; only an entering section gets a one-shot animation.
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('enter-once'); observer.unobserve(entry.target); } }, { threshold: 0.06 });
    document.querySelectorAll('main > .section').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <>
    <meta name="description" content={t.seo.description} /><meta property="og:description" content={t.seo.description} /><meta name="twitter:description" content={t.seo.description} />
    <a href="#main-content" className="skip-link">{locale === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}</a>
    <Navbar locale={locale} setLocale={(next) => {
      const url = new URL(location.href);
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
      setLocale(next);
    }} />
    <main id="main-content"><Hero locale={locale} /><About locale={locale} /><ExperienceTimeline locale={locale} /><Skills locale={locale} /><Projects locale={locale} /><Education locale={locale} /><Contact t={t.contact} locale={locale} /></main>
    <footer className="site-footer"><div className="container"><p>Zulfikar Airlangga Siswanto</p><p>{locale === 'id' ? 'Dibuat dengan Next.js + Tailwind' : 'Built with Next.js + Tailwind'}</p><a href="#home">{locale === 'id' ? 'Kembali ke atas' : 'Back to top'} ↑</a></div></footer>
  </>;
}
