import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

try {
  const __dir = path.dirname(fileURLToPath(import.meta.url));
  process.loadEnvFile(path.resolve(__dir, '../../.env'));
} catch {}

import { CATS, DELIVERY_ZONES, PRODUCTS, RECIPES } from '../data/seed.js';
import { getDbStatus, readStore } from '../store/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '../../data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

export async function runDiagnosticsCheck() {
  const issues = [];

  // 1. Check data directory & store.json
  let storeInfo = {
    path: STORE_PATH,
    writable: false,
    ordersCount: 0,
    subscribersCount: 0,
  };

  try {
    const store = await readStore();
    const dbStatus = getDbStatus();
    if (!dbStatus.connected) {
      await fs.access(STORE_PATH, fs.constants.W_OK);
    }
    storeInfo = {
      path: dbStatus.connected
        ? `MongoDB Atlas (${process.env.MONGODB_DB || 'kailash_Homade_Product_app'})`
        : STORE_PATH,
      writable: true,
      ordersCount: store.orders.length,
      subscribersCount: store.subscribers.length,
    };
  } catch (err) {
    issues.push({
      area: 'storage',
      severity: 'error',
      message: `Cannot read/write store.json: ${err.message}`,
    });
  }

  // 2. Check catalog & recipe cross-references
  const productIds = new Set(PRODUCTS.map((p) => p.id));
  for (const recipe of RECIPES) {
    for (const sid of recipe.spiceIds) {
      if (!productIds.has(sid)) {
        issues.push({
          area: 'recipes',
          severity: 'warning',
          message: `Recipe "${recipe.id}" references missing product "${sid}"`,
        });
      }
    }
  }

  for (const p of PRODUCTS) {
    if (!CATS.includes(p.cat)) {
      issues.push({
        area: 'catalog',
        severity: 'warning',
        message: `Product "${p.id}" has unknown category "${p.cat}"`,
      });
    }
  }

  return {
    ok: issues.filter((i) => i.severity === 'error').length === 0,
    issues,
    database: getDbStatus(),
    store: storeInfo,
    catalog: {
      productsCount: PRODUCTS.length,
      categoriesCount: CATS.length,
      recipesCount: RECIPES.length,
      deliveryZonesCount: DELIVERY_ZONES.length,
    },
  };
}

// Allow running directly via `npm run check`
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await runDiagnosticsCheck();
  console.log('=== KAILASH Backend Self-Check ===');
  console.log('Store writable:', result.store.writable, `(${result.store.path})`);
  console.log('Orders saved:', result.store.ordersCount, '| Subscribers:', result.store.subscribersCount);
  console.log(
    'Catalog:',
    `${result.catalog.productsCount} products, ${result.catalog.categoriesCount} categories, ${result.catalog.recipesCount} recipes`
  );
  if (result.issues.length === 0) {
    console.log('Issues found: 0 (All checks passed!)');
    process.exit(0);
  } else {
    console.error('Issues found:', result.issues);
    process.exit(1);
  }
}
