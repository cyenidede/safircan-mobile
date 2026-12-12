import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const backendSource = readFileSync(
  new URL('./backend.ts', import.meta.url),
  'utf8',
);

test(
  'premium purchase verification sends the entitlement product id to backend',
  () => {
    assert.match(
      backendSource,
      /productId:\s*product\.entitlementProductId \?\? product\.id/,
    );

    assert.match(
      backendSource,
      /data\.productId !== \(product\.entitlementProductId \?\? product\.id\)/,
    );
  },
);

test(
  'star purchase verification keeps using star package id directly',
  () => {
    const starStart = backendSource.indexOf(
      'export async function verifyStarPurchaseOnBackend',
    );

    assert.ok(starStart >= 0);

    const starSource = backendSource.slice(starStart);

    assert.doesNotMatch(
      starSource,
      /entitlementProductId/,
    );

    assert.match(
      starSource,
      /productId:\s*product\.id/,
    );
  },
);