import test from 'node:test';
import assert from 'node:assert/strict';
import { appRoutes, mobileRouteIds, navigationRouteIds, routeFromPath } from '../src/navigation/routes.ts';

test('desktop and mobile navigation use the approved order and labels', () => {
  assert.deepEqual(navigationRouteIds, ['home', 'learn', 'simulations', 'progress', 'profile']);
  assert.deepEqual(mobileRouteIds, navigationRouteIds);
  assert.deepEqual(
    mobileRouteIds.map((id) => appRoutes.find((route) => route.id === id)?.label),
    ['Inicio', 'Clases', 'Simulacros', 'Mi progreso', 'Mi perfil'],
  );

  for (const id of navigationRouteIds) {
    const route = appRoutes.find((candidate) => candidate.id === id);
    assert.ok(route, `${id} has a registered route`);
    assert.equal(routeFromPath(route.path)?.id, id, `${route.path} resolves to ${id}`);
  }
});

test('every registered route remains directly accessible', () => {
  for (const route of appRoutes) {
    assert.equal(routeFromPath(route.path)?.id, route.id, `${route.path} resolves to ${route.id}`);
  }
});

test('public entry routes select registration or sign-in without replacing the dashboard route', () => {
  assert.deepEqual(
    { id: routeFromPath('/')?.id, kind: routeFromPath('/')?.kind },
    { id: 'landing', kind: 'landing' },
  );
  assert.equal(routeFromPath('/acceso')?.kind, 'access');
  assert.equal(routeFromPath('/acceso?mode=register')?.mode, 'register');
  assert.equal(routeFromPath('/acceso?mode=login')?.mode, 'login');
  assert.equal(routeFromPath('/inicio')?.id, 'home');
  assert.equal(routeFromPath('/inicio')?.kind, 'dashboard');
  assert.equal(appRoutes.find(({ id }) => id === 'home')?.path, '/inicio');
});

test('credits are directly accessible as a public route without changing core destinations', () => {
  assert.equal(routeFromPath('/creditos')?.id, 'credits');
  assert.equal(routeFromPath('/creditos')?.kind, 'credits');
  assert.deepEqual(
    ['/', '/acceso', '/inicio', '/legal'].map((path) => routeFromPath(path)?.path),
    ['/', '/acceso', '/inicio', '/legal'],
  );
});

test('diagnosis and personal goal remain directly routable without appearing in navigation', () => {
  for (const [id, path] of [['diagnosis', '/diagnostico'], ['goal', '/meta']]) {
    assert.equal(routeFromPath(path)?.id, id);
    assert.equal(navigationRouteIds.includes(id), false);
  }
});

test('unknown paths do not masquerade as a valid section', () => {
  assert.equal(routeFromPath('/ruta-inexistente'), null);
});

test('learning deep links remain inside the Clases section', () => {
  for (const path of [
    '/aprender/matematicas',
    '/aprender/matematicas/modulo-2',
    '/aprender/matematicas/modulo-2/tema-1',
    '/aprender/matematicas/interpretacion-y-representacion',
    '/clases/leer-tablas',
    '/clases/leer-tablas/demuestra',
    '/resultados/leer-tablas-demo',
  ]) {
    assert.equal(routeFromPath(path)?.id, 'learn', path);
  }
  assert.equal(routeFromPath('/aprender')?.label, 'Clases');
  assert.equal(routeFromPath('/aprender')?.page, 'areas');
  assert.equal(routeFromPath('/aprender/matematicas')?.page, 'modules');
  assert.equal(routeFromPath('/aprender/matematicas')?.areaSlug, 'matematicas');
  assert.equal(routeFromPath('/aprender/matematicas/modulo-2')?.page, 'topics');
  assert.equal(routeFromPath('/aprender/matematicas/modulo-2/tema-1')?.page, 'classes');
  assert.equal(routeFromPath('/clases/leer-tablas')?.label, 'Aprende');
  assert.equal(routeFromPath('/clases/leer-tablas/demuestra')?.label, 'Demuestra lo aprendido');
});
