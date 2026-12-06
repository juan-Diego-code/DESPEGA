import test from 'node:test';
import assert from 'node:assert/strict';
import { appRoutes, mobileRouteIds, routeFromPath } from '../src/navigation/routes.ts';

test('all main sections resolve to their own route and keep one canonical label', () => {
  const expected = [
    ['home', '/', 'Inicio'],
    ['diagnosis', '/diagnostico', 'Diagnóstico'],
    ['learn', '/aprender', 'Aprender'],
    ['simulations', '/simulacros', 'Simulacros'],
    ['progress', '/progreso', 'Mi progreso'],
    ['goal', '/meta', 'Mi meta'],
    ['profile', '/perfil', 'Perfil y configuración'],
  ];

  assert.deepEqual(appRoutes.map(({ id, path, label }) => [id, path, label]), expected);
  for (const [id, path] of expected) assert.equal(routeFromPath(path)?.id, id);
});

test('the mobile quick navigation contains the five matching primary section IDs', () => {
  assert.deepEqual(mobileRouteIds, ['home', 'diagnosis', 'learn', 'simulations', 'progress']);
  assert.deepEqual(
    mobileRouteIds.map((id) => appRoutes.find((route) => route.id === id)?.label),
    ['Inicio', 'Diagnóstico', 'Aprender', 'Simulacros', 'Mi progreso'],
  );
});

test('unknown paths do not masquerade as a valid section', () => {
  assert.equal(routeFromPath('/ruta-inexistente'), null);
});

test('learning deep links resolve to the Aprender navigation item', () => {
  for (const path of [
    '/aprender/matematicas',
    '/aprender/matematicas/interpretacion-y-representacion',
    '/clases/leer-tablas',
    '/clases/leer-tablas/demuestra',
    '/resultados/leer-tablas-demo',
  ]) {
    assert.equal(routeFromPath(path)?.id, 'learn', path);
  }
});
