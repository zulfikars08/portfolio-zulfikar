import assert from 'node:assert/strict';
import { dictionary } from '../src/data/dictionary.ts';
for (const locale of ['en', 'id'] as const) {
  const text = dictionary[locale];
  assert.equal(text.hero.location, 'Jakarta Timur, Jakarta, Indonesia');
  assert.equal(text.hero.availability, locale === 'en' ? 'Available from 7 December 2026' : 'Tersedia mulai 7 Desember 2026');
  assert.ok(text.contact.description.includes(locale === 'en' ? '7 December 2026' : '7 Desember 2026'));
  assert.ok(text.contact.availability.includes('zulfikarsiswanto@gmail.com'));
  assert.ok(text.seo.description.includes('ERPNext'));
  assert.ok(!/Email contact|currently open|Ilmu Komputer/.test(JSON.stringify(text)));
}
console.log('PASS: bilingual availability, location, plain email wording, and metadata');
