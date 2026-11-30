'use client';
import { useEffect, useState } from 'react';
import type { Locale } from '@/data/dictionary';
const sections = ['about', 'experience', 'skills', 'projects', 'education', 'contact'] as const;
const labels = { en: ['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'], id: ['Tentang', 'Pengalaman', 'Keahlian', 'Proyek', 'Pendidikan', 'Kontak'] };
export function Navbar({ locale, setLocale }: { locale: Locale; setLocale: (locale: Locale) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id); }, { rootMargin: '-15% 0px -65% 0px' });
    sections.forEach(id => { const node = document.getElementById(id); if (node) observer.observe(node); });
    const update = () => { const height = document.documentElement.scrollHeight - innerHeight; document.documentElement.style.setProperty('--scroll-progress', `${height > 0 ? scrollY / height * 100 : 0}%`); };
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', update); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus(); } };
    window.addEventListener('keydown', escape); return () => window.removeEventListener('keydown', escape);
  }, [open]);
  const links = sections.map((id, index) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{labels[locale][index]}</a>);
  return <header className="site-header"><div className="reading-progress" aria-hidden="true" />
    <div className="container header-inner">
      <a href="#home" id="brand-link" className="brand" aria-label={locale === 'en' ? 'Zulfikar — Home' : 'Zulfikar — Beranda'}><span aria-hidden="true">{'</>'}</span><span>Zulfikar<span className="brand-dot">.</span></span></a>
      <nav className="desktop-nav" aria-label={locale === 'en' ? 'Primary navigation' : 'Navigasi utama'}>{links}</nav>
      <div className="header-actions"><button className="language-toggle" type="button" onClick={() => setLocale(locale === 'en' ? 'id' : 'en')} aria-label={locale === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'}><span className={locale === 'en' ? 'selected-language' : ''}>EN</span><span aria-hidden="true">/</span><span className={locale === 'id' ? 'selected-language' : ''}>ID</span></button>
        <a className="button button-primary header-hire" href="#contact">{locale === 'en' ? 'Hire Me' : 'Rekrut Saya'}</a>
        <button type="button" id="menu-toggle" className="menu-toggle" aria-controls="mobile-navigation" aria-expanded={open} aria-label={locale === 'en' ? (open ? 'Close menu' : 'Open menu') : (open ? 'Tutup menu' : 'Buka menu')} onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      </div>
    </div><nav id="mobile-navigation" className="mobile-nav container" hidden={!open} aria-label={locale === 'en' ? 'Mobile navigation' : 'Navigasi seluler'}>{links}</nav>
  </header>;
}
