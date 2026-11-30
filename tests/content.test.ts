import assert from 'node:assert/strict';
import { test } from 'node:test';
import { education } from '../src/data/education.ts';
import { experience } from '../src/data/experience.ts';
import { skills } from '../src/data/skills.ts';

const expectedStack = ['ERPNext', 'REST API (CEISA integration)', 'Postman', 'Hermes Agent', 'ChatGPT', 'Claude Code', 'Cursor', 'Copilot'];
const expectedHighlights = {
  en: [
    'Coordinating AI-assisted development and translating business requirements into technical instructions',
    'Verifying document delivery and status in CEISA DEV',
    'Investigating CEISA API documentation',
    'Running UAT with ~10 Export-Import users',
  ],
  id: [
    'Mengoordinasikan pengembangan berbantuan AI dan menerjemahkan kebutuhan bisnis menjadi instruksi teknis',
    'Memverifikasi pengiriman dan status dokumen di CEISA DEV',
    'Menelusuri dokumentasi API CEISA',
    'Menjalankan UAT bersama ~10 pengguna Ekspor-Impor',
  ],
};

for (const locale of ['en', 'id'] as const) {
  test(`${locale}: Wistara is first, current, and limited to the supplied responsibilities and stack`, () => {
    const current = experience[locale][0];
    assert.equal(experience[locale].length, 3);
    assert.equal(current.company, 'PT Wistara Jaya Ananta');
    assert.equal(current.role, 'Full Stack Developer Staff');
    assert.equal(current.period, locale === 'en' ? 'Sep 2026 – Present' : 'Sep 2026 – Sekarang');
    assert.equal(current.location, 'Jakarta, Indonesia');
    assert.deepEqual(current.stack, expectedStack);
    assert.deepEqual(current.highlights, expectedHighlights[locale]);
    assert.match(current.focus, /ERPNext–CEISA/);
    assert.match(current.focus, locale === 'en' ? /HR system planning/ : /perencanaan sistem HR/);
    assert.doesNotMatch(JSON.stringify(current), /Python|JavaScript|MySQL|\bcoding\b|\bcoded\b|\bimplemented\b|\bbuilt\b/i);
    assert.deepEqual(experience[locale].slice(1).map(({ company }) => company), ['CV Seven Smarts Indonesia', 'PT Menara Astra']);
  });

  test(`${locale}: skills use four practical groups without adding or removing skills`, () => {
    assert.deepEqual(skills[locale].map(({ title }) => title), locale === 'en'
      ? ['Web Frameworks', 'Backend & Database', 'Tools', 'How I Work']
      : ['Framework Web', 'Backend & Database', 'Alat', 'Cara Saya Bekerja']);
    const category = skills[locale].find(({ title }) => title === (locale === 'en' ? 'Tools' : 'Alat'));
    assert.ok(category);
    assert.equal(category.items.filter((item) => item === 'ERPNext').length, 1);
    const actual = skills[locale].flatMap(({ items }) => items);
    const expected = ['TypeScript', 'JavaScript', 'Next.js', 'React', 'Node.js', 'Laravel', 'PHP', 'PostgreSQL', 'MySQL', 'REST API', 'Vue 3', 'Angular', 'Go', 'NestJS', 'Fastify', 'Livewire', 'Flutter', 'Dart', 'Redis', 'BullMQ', 'ERPNext', 'Testing', 'CI/CD', 'Authentication', 'RBAC', 'API Integration', 'Database Modeling', 'Input Validation', 'Git', 'GitHub', 'GitLab CI', 'Docker', 'Nginx', 'AWS Cognito', 'AWS S3', 'Prisma', 'Postman', 'Jira'];
    assert.deepEqual([...actual].sort(), expected.sort());
    assert.equal(new Set(actual).size, actual.length);
  });

  test(`${locale}: education preserves the supplied degree, dates, GPA, and thesis title`, () => {
    const entry = education[locale];
    assert.equal(entry.institution, 'Universitas Bina Nusantara');
    assert.equal(entry.degree, 'Bachelor of Computer Science');
    assert.equal(entry.period, locale === 'en' ? 'Aug 2019 – Jul 2025' : 'Agu 2019 – Jul 2025');
    assert.equal(entry.gpaLabel, locale === 'en' ? 'GPA' : 'IPK');
    assert.equal(entry.gpa, '3.01 / 4.00');
    assert.equal(entry.gpaValue, 3.01);
    assert.equal(entry.gpaMax, 4);
    assert.equal(entry.toeflLabel, 'TOEFL ITP');
    assert.equal(entry.toefl, 547);
    assert.equal(entry.thesis, 'Website Rumah Kos Nur Residence (Laravel)');
    assert.ok(entry.eyebrow && entry.title && entry.thesisLabel);
    assert.doesNotMatch(JSON.stringify(entry), /Ilmu Komputer/);
  });
}
