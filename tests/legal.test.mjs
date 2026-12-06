import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { appRoutes, navigationRouteIds, routeFromPath } from '../src/navigation/routes.ts';

const gatePath = fileURLToPath(new URL('../src/config/legalGate.ts', import.meta.url));
const pagePath = fileURLToPath(new URL('../src/components/LegalPage.tsx', import.meta.url));

test('legal information has a direct route without entering primary navigation or blocking home', () => {
  const route = routeFromPath('/legal');
  assert.equal(route?.id, 'legal');
  assert.equal(route?.kind, 'legal');
  assert.equal(navigationRouteIds.includes('legal'), false);
  assert.equal(routeFromPath('/inicio')?.id, 'home');
  assert.equal(appRoutes.find(({ id }) => id === 'legal')?.path, '/legal');
});

test('legal acceptance stays disabled until every legal prerequisite and explicit approval exist', async () => {
  assert.equal(existsSync(gatePath), true, 'central legal gate exists');
  const { legalReadiness, isLegalConsentEnabled } = await import(pathToFileURL(gatePath).href);
  assert.ok(Object.values(legalReadiness).every((ready) => ready === false));
  assert.equal(isLegalConsentEnabled(), false);
});

test('legal page contains separate disabled acceptance controls and transparent data states', () => {
  assert.equal(existsSync(pagePath), true, 'legal page exists');
  const page = readFileSync(pagePath, 'utf8');
  assert.match(page, /disabled/);
  assert.match(page, /Condiciones de uso/);
  assert.match(page, /Autorización de tratamiento/);
  assert.match(page, /representante legal/);
  assert.match(page, /no se recopilan/);
  assert.match(page, /ubicación.*pendiente|pendiente.*ubicación/i);
});
