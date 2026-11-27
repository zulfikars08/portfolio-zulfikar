import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { projects } from '../src/data/projects.ts';
import { projectSlug } from '../src/data/project-utils.ts';

const expectedSlugs = [
  'mini-erp-invoicing-system',
  'pixelqueue',
  'article-management-system',
  'modular-erp-operations-platform',
  'ecommerce-sales-mobile-app',
  'warehouse-picking-delivery-app',
  'multi-company-saas-builder',
  'dynamic-internal-app-platform',
  'boarding-house-management-system-nur-residence',
];
assert.equal(projects.en.length, projects.id.length, 'locale project counts differ');
assert.deepEqual(projects.en.map((p) => projectSlug(p.title)), expectedSlugs, 'all nine case-study routes must remain');
assert.equal(new Set(expectedSlugs).size, projects.en.length, 'slugs must be unique');

for (const locale of ['en', 'id'] as const) {
  const liveProjects = projects[locale].filter((project) => project.liveUrl);
  assert.equal(liveProjects.length, 1, `${locale}: only the verified login landing should have a live URL`);
  const erp = projects[locale][0];
  assert.equal(erp.title, 'Mini ERP Invoicing System');
  assert.equal(erp.liveUrl, 'https://mini-erp-invoicing.vercel.app');
  assert.equal(erp.liveDemoLabel, locale === 'en'
    ? 'Live Demo — Login with demo account'
    : 'Demo Langsung — Login dengan akun demo');
  assert.match(erp.status ?? '', locale === 'en' ? /not verified/ : /belum diverifikasi/);

  const ams = projects[locale][2];
  assert.equal(ams.liveUrl, undefined, `${locale}: AMS demo must stay hidden pending seeded backend`);
  assert.equal(ams.liveDemoLabel, undefined);
  assert.match(ams.status ?? '', locale === 'en' ? /pending seeded backend/ : /menunggu backend dengan data contoh/);
  assert.equal(ams.screenshot, '/projects/article-cms.png', 'use the complete screenshot, not the card crop');
  const png = readFileSync(new URL(`../public${ams.screenshot}`, import.meta.url));
  assert.equal(ams.screenshotWidth, png.readUInt32BE(16));
  assert.equal(ams.screenshotHeight, png.readUInt32BE(20));

  for (const [index, project] of projects[locale].entries()) {
    const counterpart = projects[locale === 'en' ? 'id' : 'en'][index];
    assert.equal(project.liveUrl, counterpart.liveUrl, 'live URL policy must match across locales');
    assert.deepEqual(project.categories, counterpart.categories, 'localized projects must retain their order');
    assert.equal(Boolean(project.liveUrl), Boolean(project.liveDemoLabel), 'live URL and explicit scoped label must occur together');
    assert.ok(!['Live', 'Online'].includes(project.status ?? ''), 'unqualified live status is not verified');
    for (const key of ['title', 'summary', 'problem', 'solution', 'role', 'impact', 'confidentiality'] as const) {
      assert.ok(project[key].trim(), `${locale} ${project.title}: ${key} missing`);
    }
  }
}

// Keep every renderer independent of translated status prose.
for (const path of [
  '../src/components/FeaturedProjects.tsx',
  '../src/components/Projects.tsx',
  '../app/projects/page.tsx',
  '../app/projects/[slug]/page.tsx',
]) {
  const source = readFileSync(new URL(path, import.meta.url), 'utf8');
  assert.ok(source.includes('project.liveUrl && project.liveDemoLabel'), `${path}: explicit URL/label policy missing`);
  assert.ok(!source.includes("project.status === 'Live'"), `${path}: translated status must not control visibility`);
  assert.ok(source.includes('{project.liveDemoLabel}'), `${path}: scoped localized label missing`);
}
const indexSource = readFileSync(new URL('../app/projects/page.tsx', import.meta.url), 'utf8');
assert.ok(indexSource.includes('{projects[locale].length}'), 'visible project total must derive from localized data');
const detailSource = readFileSync(new URL('../app/projects/[slug]/page.tsx', import.meta.url), 'utf8');
assert.ok(detailSource.includes("const locale = (await searchParams).lang === 'id' ? 'id' : 'en';"));
assert.ok(detailSource.includes('const project = index < 0 ? undefined : projects[locale][index];'), 'case-study metadata must use localized project data with stable English slug indexing');
const screenshotMarkup = detailSource.split(': project.screenshot ? <Image')[1]?.split('/>')[0] ?? '';
assert.match(screenshotMarkup, /h-auto/);
assert.match(screenshotMarkup, /object-contain/);
assert.doesNotMatch(screenshotMarkup, /object-cover|aspect-video/);
console.log(`PASS: ${projects.en.length} bilingual projects; nine routes retained; locale parity; scoped demo controls on all four surfaces; dynamic total; complete AMS screenshot dimensions`);
