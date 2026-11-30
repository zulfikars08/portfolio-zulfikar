import { dictionary, type Locale } from '@/data/dictionary';
import { experience } from '@/data/experience';

const responsibilities = {
  en: {
    'CV Seven Smarts Indonesia': [
      'Developed and maintained integrated web and mobile applications for internal business operations: sales management, master data, pricing systems, admin dashboards, web portal APIs, and mobile app features.',
      'Built and improved backend REST APIs using Laravel and PHP; managed database structures with MySQL and PostgreSQL.',
      'Developed frontend integrations using Next.js, JavaScript, HTML, CSS, and Bootstrap; contributed to Flutter mobile app features.',
      'Supported AWS S3 file storage, AWS Cognito authentication-related functionality, debugging, maintenance, and business workflow improvements.',
    ],
    'PT Menara Astra': [
      'Supported web application and internal system development in Astra Property’s IT and Digitalization Division as a Full Stack Developer Intern.',
      'Worked on Laravel and MySQL-based web portal APIs; assisted frontend development using Angular, HTML, CSS, and JavaScript.',
      'Tested API endpoints with Postman; used Git/GitHub for collaboration.',
      'Participated in code reviews, pair programming, debugging, and feature enhancement.',
    ],
  },
  id: {
    'CV Seven Smarts Indonesia': [
      'Mengembangkan dan memelihara aplikasi web dan mobile terintegrasi untuk operasional bisnis internal: sales management, master data, pricing system, admin dashboard, web portal API, dan fitur mobile app.',
      'Membangun dan meningkatkan backend REST API menggunakan Laravel dan PHP; mengelola struktur database dengan MySQL dan PostgreSQL.',
      'Mengembangkan integrasi frontend menggunakan Next.js, JavaScript, HTML, CSS, dan Bootstrap; berkontribusi pada fitur mobile app Flutter.',
      'Mendukung AWS S3 file storage, fungsi terkait AWS Cognito authentication, debugging, maintenance, dan peningkatan workflow bisnis.',
    ],
    'PT Menara Astra': [
      'Mendukung pengembangan aplikasi web dan sistem internal sebagai Full Stack Developer Intern di Astra Property IT and Digitalization Division.',
      'Mengerjakan web portal API berbasis Laravel dan MySQL; membantu frontend development menggunakan Angular, HTML, CSS, dan JavaScript.',
      'Menguji API endpoint dengan Postman; menggunakan Git/GitHub untuk kolaborasi.',
      'Mengikuti code review, pair programming, debugging, dan feature enhancement.',
    ],
  },
} as const;

export function ExperienceTimeline({ locale }: { locale: Locale; t?: { eyebrow: string; title: string; description: string }; theme?: 'dark' | 'light' }) {
  const t = dictionary[locale].experience;

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title">{locale === 'en' ? 'Work experience' : 'Pengalaman kerja'}</h2>
        <p className="section-copy">{t.description}</p>
        <ol className="timeline">
          {experience[locale].map((item, index) => (
            <li key={`${item.company}-${item.period}`} className="timeline-item">
              <details className="experience-card" open={index === 0}>
                <summary className="experience-summary">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                    {'location' in item ? <p className="muted">{item.location}</p> : null}
                  </div>
                  <span className="muted">{item.period}</span>
                </summary>
                <div className="experience-body">
                  <h4>{'highlights' in item
                    ? locale === 'en' ? 'Work & responsibilities' : 'Pekerjaan & tanggung jawab'
                    : locale === 'en' ? 'What I Built & Owned' : 'Yang Saya Bangun & Tangani'}</h4>
                  <ul>
                    {('highlights' in item
                      ? [item.focus, ...item.highlights]
                      : responsibilities[locale][item.company]).map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <div aria-label={locale === 'en' ? 'Technologies & tools' : 'Teknologi & alat'} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
                    {item.stack.map((tech) => <span key={tech} className="pill">{tech}</span>)}
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
