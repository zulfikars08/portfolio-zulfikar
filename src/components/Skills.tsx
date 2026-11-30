import { skills } from '@/data/skills';
import type { Locale } from '@/data/dictionary';

export function Skills({ locale }: { locale: Locale; t?: { eyebrow: string; title: string; description: string }; theme?: 'dark' | 'light' }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title">{locale === 'en' ? 'Skills & tools' : 'Keahlian & alat'}</h2>
        <p className="section-copy">{locale === 'en' ? 'Technologies and practices from my projects and professional experience.' : 'Teknologi dan praktik dari proyek serta pengalaman profesional saya.'}</p>
        <div className="skill-grid">
          {skills[locale].map((category) => (
            <article key={category.title} className="skill-card">
              <h3>{category.title}</h3>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none', padding: 0, marginTop: '1.25rem' }}>
                {category.items.map((item) => <li key={item} className="pill">{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
