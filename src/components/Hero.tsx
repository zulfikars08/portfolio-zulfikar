import Image from 'next/image';
import type { Locale } from '@/data/dictionary';
import { projects } from '@/data/projects';
export function Hero({ locale }: { locale: Locale }) {
  const id = locale === 'id';
  return <section id="home" className="hero"><div className="container hero-grid">
    <div className="hero-content">
      <p className="opportunity-pill"><span aria-hidden="true" />{id ? 'Terbuka untuk Peluang Baru' : 'Open to New Opportunities'}</p>
      <p className="hero-intro">{id ? 'Halo, saya' : 'Hello, I’m'}</p>
      <h1>Zulfikar<br /><span>Airlangga Siswanto<span className="name-dot">.</span></span></h1>
      <p className="hero-role"><span>Full Stack Developer</span><span className="typing-caret" aria-hidden="true">_</span></p>
      <p className="hero-stack">Next.js · Laravel · TypeScript · PostgreSQL</p>
      <p className="hero-description">{id ? 'Membangun aplikasi web, API, dan sistem bisnis yang membantu tim bekerja lebih baik. Saat ini mendukung integrasi ERPNext–CEISA dan perencanaan sistem HR.' : 'Building web applications, APIs, and business systems that help teams work better. Currently supporting ERPNext–CEISA integration and HR system planning.'}</p>
      <p className="hero-availability">{id ? 'Tersedia mulai 7 Desember 2026' : 'Available from 7 December 2026'}</p>
      <div className="hero-buttons"><a id="download-cv-button" href="/Zulfikar Airlangga Siswanto-resume.pdf" target="_blank" rel="noopener noreferrer" className="button button-primary">{id ? 'Unduh CV' : 'Download CV'}<span aria-hidden="true">↓</span></a><a id="contact-me-button" href="#contact" className="button button-secondary">{id ? 'Rekrut Saya' : 'Hire Me'}<span aria-hidden="true">↗</span></a></div>
      <div className="hero-socials"><a href="https://github.com/zulfikars08" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/zulfikar-airlangga-siswanto-556a97160/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:zulfikarsiswanto@gmail.com">Email ↗</a><a href="https://wa.me/6281380930824" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>
      <p className="hero-location"><span aria-hidden="true">◎</span> Jakarta Timur, Jakarta, Indonesia</p>
    </div>
    <div className="portrait-wrap"><div className="portrait-ring"><Image src="/zulfikar.webp" alt={id ? 'Foto formal Zulfikar Airlangga Siswanto' : 'Formal portrait of Zulfikar Airlangga Siswanto'} width={480} height={640} preload sizes="(max-width: 640px) 240px, 320px" className="hero-portrait" /></div><span className="floating-chip chip-integration"><span className="chip-symbol" aria-hidden="true">{'{ }'}</span> ERPNext × CEISA</span><span className="floating-chip chip-cases"><strong>{projects.en.length}+</strong><span>{id ? 'Studi Kasus' : 'Case Studies'}</span></span><span className="floating-chip chip-repos"><strong>28</strong><span>{id ? 'Repo GitHub' : 'GitHub Repos'}</span></span><p className="portrait-caption">{id ? 'Sistem bisnis. Kebutuhan nyata.' : 'Business systems. Real requirements.'}</p></div>
  </div></section>;
}
