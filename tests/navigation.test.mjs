import test from 'node:test';
import assert from 'node:assert/strict';
import { appRoutes, mobileRouteIds, routeFromPath } from '../src/navigation/routes.ts';

test('all main sections resolve to their own route and keep one canonical label', () => {
  const expected = [
    ['home', '/', 'Inicio'],
    ['diagnosis', '/diagnostico', 'Diagnóstico'],
    ['practice', '/practicar', 'Practicar'],
    ['simulations', '/simulacros', 'Simulacros'],
    ['progress', '/progreso', 'Progreso'],
    ['goal', '/meta', 'Mi meta'],
    ['profile', '/perfil', 'Perfil y configuración'],
  ];

  assert.deepEqual(appRoutes.map(({ id, path, label }) => [id, path, label]), expected);
  for (const [id, path] of expected) assert.equal(routeFromPath(path)?.id, id);
});

test('the mobile quick navigation contains the five matching primary section IDs', () => {
  assert.deepEqual(mobileRouteIds, ['home', 'diagnosis', 'practice', 'simulations', 'progress']);
  assert.deepEqual(
    mobileRouteIds.map((id) => appRoutes.find((route) => route.id === id)?.label),
    ['Inicio', 'Diagnóstico', 'Practicar', 'Simulacros', 'Progreso'],
  );
});

test('unknown paths do not masquerade as a valid section', () => {
  assert.equal(routeFromPath('/ruta-inexistente'), null);
});
