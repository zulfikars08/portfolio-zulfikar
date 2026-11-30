import type { Locale } from '@/data/dictionary';
import { education } from '@/data/education';

export function Education({ locale }: { locale: Locale; theme?: 'dark' | 'light' }) {
  const entry = education[locale];

  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <h2 id="education-title" className="section-title">{entry.title}</h2>
        <article className="education-card">
          <header>
            <p className="muted">{entry.period}</p>
            <h3>{entry.institution}</h3>
            <p>{entry.degree}</p>
          </header>
          <dl className="education-grid">
            <div>
              <dt id="gpa-label" className="muted">{entry.gpaLabel}</dt>
              <dd>
                <strong>{entry.gpa}</strong>
                <progress className="score-track" max={entry.gpaMax} value={entry.gpaValue} aria-labelledby="gpa-label" aria-valuetext={entry.gpa} style={{ display: 'block', width: '100%', marginTop: '0.75rem', accentColor: '#4f46e5' }}>{entry.gpa}</progress>
              </dd>
            </div>
            <div>
              <dt className="muted">{entry.toeflLabel}</dt>
              <dd><strong>{entry.toefl}</strong></dd>
            </div>
            <div>
              <dt className="muted">{entry.thesisLabel}</dt>
              <dd>{entry.thesis}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
