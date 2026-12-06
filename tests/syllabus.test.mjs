import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { classesForTopic, syllabusAreas } from '../src/data/syllabus.ts';
import { routeFromPath } from '../src/navigation/routes.ts';

const sourcePath = fileURLToPath(new URL('../docs/temario-icfes.md', import.meta.url));
const sourceText = readFileSync(sourcePath, 'utf8').replace(/^\uFEFF/, '');

function parseSourceSyllabus(markdown) {
  const areaNames = new Set(['MATEMÁTICAS', 'LECTURA CRÍTICA', 'CIENCIAS SOCIALES', 'CIENCIAS NATURALES', 'INGLES']);
  const areas = [];
  let area;
  let module;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (areaNames.has(line)) {
      area = { title: line, modules: [] };
      areas.push(area);
      module = undefined;
      continue;
    }

    const moduleMatch = line.match(/^Módulo (\d+): (.*)$/);
    if (moduleMatch) {
      const upcoming = moduleMatch[2].endsWith(' - Próximamente');
      module = {
        number: Number(moduleMatch[1]),
        title: moduleMatch[2].replace(/ - Próximamente$/, ''),
        ...(upcoming ? { status: 'upcoming' } : {}),
        topics: [],
      };
      area.modules.push(module);
      continue;
    }

    const topicMatch = line.match(/^- \\\*Tema (\d+):\\\* (.*)$/);
    if (topicMatch) {
      const upcoming = topicMatch[2].endsWith(' - Próximamente');
      module.topics.push({
        number: Number(topicMatch[1]),
        title: topicMatch[2].replace(/ - Próximamente$/, ''),
        ...(upcoming ? { status: 'upcoming' } : {}),
      });
    }
  }

  return areas;
}

test('catalog preserves the complete source hierarchy, names and order', () => {
  const sourceAreas = parseSourceSyllabus(sourceText);
  const catalog = syllabusAreas.map(({ title, modules }) => ({
    title,
    modules: modules.map(({ number, title: moduleTitle, status, topics }) => ({
      number,
      title: moduleTitle,
      ...(status ? { status } : {}),
      topics: topics.map(({ number: topicNumber, title: topicTitle, status: topicStatus }) => ({ number: topicNumber, title: topicTitle, ...(topicStatus ? { status: topicStatus } : {}) })),
    })),
  }));

  assert.deepEqual(catalog, sourceAreas);
  assert.equal(catalog.length, 5);
  assert.equal(catalog.reduce((sum, item) => sum + item.modules.length, 0), 18);
  assert.equal(catalog.reduce((sum, item) => sum + item.modules.reduce((count, entry) => count + entry.topics.length, 0), 0), 135);
  assert.deepEqual(catalog.map(({ title, modules }) => [title, modules.length, modules.reduce((sum, entry) => sum + entry.topics.length, 0)]), [
    ['MATEMÁTICAS', 3, 27],
    ['LECTURA CRÍTICA', 3, 25],
    ['CIENCIAS SOCIALES', 3, 28],
    ['CIENCIAS NATURALES', 4, 28],
    ['INGLES', 5, 27],
  ]);
});

test('only the source-mapped mathematics topic exposes the existing pilot classes', () => {
  const available = classesForTopic('matematicas', 2, 1);
  assert.deepEqual(available.map(({ id }) => id), ['leer-tablas', 'comparar-graficas']);
  assert.deepEqual(classesForTopic('matematicas', 2, 2), []);
  assert.deepEqual(classesForTopic('ingles', 5, 6), []);
});

test('every area, module and topic has a working nested Clases route', () => {
  for (const area of syllabusAreas) {
    const areaRoute = routeFromPath(`/aprender/${area.slug}`);
    assert.equal(areaRoute?.page, 'modules', area.slug);
    assert.equal(areaRoute?.areaSlug, area.slug);

    for (const module of area.modules) {
      const moduleRoute = routeFromPath(`/aprender/${area.slug}/modulo-${module.number}`);
      assert.equal(moduleRoute?.page, 'topics', `${area.slug}, módulo ${module.number}`);
      assert.equal(moduleRoute?.moduleNumber, module.number);

      for (const topic of module.topics) {
        const topicRoute = routeFromPath(`/aprender/${area.slug}/modulo-${module.number}/tema-${topic.number}`);
        assert.equal(topicRoute?.page, 'classes', `${area.slug}, módulo ${module.number}, tema ${topic.number}`);
        assert.equal(topicRoute?.topicNumber, topic.number);
      }
    }
  }
});

test('the source has no duplicated topic titles', () => {
  const titles = syllabusAreas.flatMap((area) => area.modules.flatMap((module) => module.topics.map(({ title }) => title)));
  assert.equal(new Set(titles).size, 135);
});
