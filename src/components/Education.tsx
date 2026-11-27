import type { Locale } from '@/data/dictionary';
import { education } from '@/data/education';
import { SectionHeading } from './SectionHeading';

export function Education({ locale, theme }: { locale: Locale; theme: 'dark' | 'light' }) {
  const isDark = theme === 'dark';
  const entry = education[locale];

  return (
    <section id="education" className="border-b border-slate-500/20 px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={entry.eyebrow} title={entry.title} theme={theme} />
        <article className={isDark ? 'rounded-md border border-white/15 bg-slate-900 p-6 sm:p-8' : 'rounded-md border border-slate-300 bg-white p-6 sm:p-8'}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className={isDark ? 'text-2xl font-black text-white' : 'text-2xl font-black text-slate-950'}>{entry.institution}</h3>
              <p className={isDark ? 'mt-2 font-bold text-cyan-400' : 'mt-2 font-bold text-cyan-700'}>{entry.degree}</p>
            </div>
            <p className={isDark ? 'shrink-0 text-sm font-semibold text-slate-300' : 'shrink-0 text-sm font-semibold text-slate-600'}>{entry.period}</p>
          </div>
          <dl className={isDark ? 'mt-6 grid gap-5 text-slate-300 sm:grid-cols-[auto_1fr] sm:gap-x-10' : 'mt-6 grid gap-5 text-slate-700 sm:grid-cols-[auto_1fr] sm:gap-x-10'}>
            <div>
              <dt className={isDark ? 'text-sm font-bold text-slate-400' : 'text-sm font-bold text-slate-600'}>{entry.gpaLabel}</dt>
              <dd className="mt-1 leading-7">{entry.gpa}</dd>
            </div>
            <div>
              <dt className={isDark ? 'text-sm font-bold text-slate-400' : 'text-sm font-bold text-slate-600'}>{entry.thesisLabel}</dt>
              <dd className="mt-1 leading-7">{entry.thesis}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
