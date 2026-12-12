import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

const membershipSource = readFileSync(
  new URL('./api/membership-status.ts', import.meta.url),
  'utf8',
);

const entitlementsSource = readFileSync(
  new URL('./entitlements.ts', import.meta.url),
  'utf8',
);

const productsSource = readFileSync(
  new URL('../../constants/products.ts', import.meta.url),
  'utf8',
);

function loadMembershipApi(fetchImpl) {
  const output = ts.transpileModule(
    membershipSource,
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;

  const module = { exports: {} };

  vm.runInNewContext(output, {
    module,
    exports: module.exports,
    require(name) {
      if (name === '@/lib/api') {
        return {
          API_BASE_URL: 'https://api.test',
        };
      }

      throw new Error(
        `unexpected require: ${name}`,
      );
    },
    fetch: fetchImpl,
    Array,
    Object,
    String,
    Error,
  });

  return module.exports;
}

test(
  'membership status uses canonical entitlements endpoint with bearer auth',
  async () => {
    let call;

    const api = loadMembershipApi(
      async (url, init = {}) => {
        call = {
          url: String(url),
          init,
        };

        return {
          ok: true,
          json: async () => ({
            success: true,
            entitlements: [
              'safircan_premium',
              'sky_membership',
              'messaging_subscription',
              'unknown_membership',
            ],
          }),
        };
      },
    );

    const result =
      await api.getActiveMembershipEntitlements(
        'token-123',
      );

    assert.equal(
      call.url,
      'https://api.test/api/entitlements',
    );

    assert.equal(
      call.init.headers.Authorization,
      'Bearer token-123',
    );

    assert.deepEqual(
      Array.from(result),
      [
        'safircan_premium',
        'sky_membership',
        'messaging_subscription',
      ],
    );
  },
);

test(
  'membership status rejects failed entitlement responses',
  async () => {
    const api = loadMembershipApi(
      async () => ({
        ok: false,
        json: async () => ({
          success: false,
        }),
      }),
    );

    await assert.rejects(
      () =>
        api.getActiveMembershipEntitlements(
          'token-123',
        ),
      /membership-status-load/,
    );
  },
);

test(
  'messaging subscription is isolated from chart entitlements',
  () => {
    assert.match(
      entitlementsSource,
      /required === 'messaging_subscription'.*current === 'messaging_subscription'/,
    );

    assert.doesNotMatch(
      entitlementsSource,
      /current === 'full_chart'.*messaging_subscription/,
    );
  },
);

test(
  'messaging subscription is a subscription product and appears in premium order',
  () => {
    assert.match(
      productsSource,
      /messaging_subscription:\s*\{[\s\S]*?productType:\s*'subscription'/,
    );

    const order = productsSource.match(
      /PREMIUM_PRODUCT_ORDER[\s\S]*?=\s*\[([\s\S]*?)\];/,
    );

    assert.ok(order);

    assert.match(
      order[1],
      /'messaging_subscription'/,
    );
  },
);
test(
  'SafirCan Premium exposes monthly six-month and annual mobile plans',
  () => {
    assert.match(
      productsSource,
      /safircan_premium_monthly:\s*\{[\s\S]*?appStoreProductId:\s*'com\.safircan\.app\.premium\.monthly'[\s\S]*?prototypePrice:\s*'150 TL \/ ay'/,
    );

    assert.match(
      productsSource,
      /safircan_premium_six_month:\s*\{[\s\S]*?appStoreProductId:\s*'com\.safircan\.app\.premium\.six_month'[\s\S]*?prototypePrice:\s*'750 TL'/,
    );

    assert.match(
      productsSource,
      /safircan_premium_annual:\s*\{[\s\S]*?appStoreProductId:\s*'com\.safircan\.app\.premium\.annual'[\s\S]*?prototypePrice:\s*'1200 TL'/,
    );
  },
);

test(
  'SafirCan Premium plan pricing shows approved discount structure',
  () => {
    assert.match(
      productsSource,
      /safircan_premium_six_month:[\s\S]*?originalPrice:\s*'1500 TL'[\s\S]*?discountLabel:\s*'%50 İndirim'[\s\S]*?monthlyEquivalent:\s*'125 TL \/ ay'/,
    );

    assert.match(
      productsSource,
      /safircan_premium_annual:[\s\S]*?originalPrice:\s*'2400 TL'[\s\S]*?discountLabel:\s*'%50 İndirim'[\s\S]*?monthlyEquivalent:\s*'100 TL \/ ay'/,
    );
  },
);

test(
  'all mobile SafirCan Premium plans map to one safircan_premium backend entitlement',
  () => {
    assert.match(
      productsSource,
      /safircan_premium_monthly:\s*\{[\s\S]*?entitlementProductId:\s*'safircan_premium'/,
    );

    assert.match(
      productsSource,
      /safircan_premium_six_month:\s*\{[\s\S]*?entitlementProductId:\s*'safircan_premium'/,
    );

    assert.match(
      productsSource,
      /safircan_premium_annual:\s*\{[\s\S]*?entitlementProductId:\s*'safircan_premium'/,
    );
  },
);