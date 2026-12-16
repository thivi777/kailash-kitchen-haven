import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';
import {
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD,
  PRODUCTS,
} from '../data/seed.js';
import { hashPassword } from '../utils/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.STORE_DATA_DIR
  ? path.resolve(process.env.STORE_DATA_DIR)
  : path.resolve(__dirname, '../../data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

const DEFAULT_SETTINGS = {
  storeName: 'KAILASH',
  whatsappNumber: '94773031664',
  freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
  deliveryZones: DELIVERY_ZONES,
};

function buildDefaultOwner() {
  const username = (process.env.ADMIN_OWNER_USER || 'owner').trim().toLowerCase();
  const password = process.env.ADMIN_OWNER_PASS || 'KKHaven@2026!';
  return {
    username,
    name: 'Store Owner',
    role: 'owner',
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString(),
  };
}

function getDefaultStore() {
  return {
    products: PRODUCTS.map((p) => ({ ...p, inStock: true })),
    orders: [],
    alerts: [],
    subscribers: [],
    adminUsers: [buildDefaultOwner()],
    settings: DEFAULT_SETTINGS,
  };
}

let mongoClient = null;
let mongoDb = null;
let mongoAttempted = false;
let mongoError = null;
let mongoRetryAt = 0;
let writeQueue = Promise.resolve();

async function getMongoDb() {
  const uri = (process.env.MONGODB_URI || '').trim();
  if (!uri) return null;
  if (mongoDb) return mongoDb;
  if (mongoAttempted && mongoError && Date.now() < mongoRetryAt) {
    throw new Error('Configured MongoDB is unavailable.');
  }

  mongoAttempted = true;
  try {
    mongoClient = new MongoClient(uri, { serverSelectionTimeoutMS: 4000 });
    await mongoClient.connect();
    const dbName = process.env.MONGODB_DB || 'kailash_Homade_Product_app';
    mongoDb = mongoClient.db(dbName);
    mongoError = null;

    const productsCol = mongoDb.collection('products');
    const adminCol = mongoDb.collection('adminUsers');
    const settingsCol = mongoDb.collection('settings');
    const ordersCol = mongoDb.collection('orders');
    const subscribersCol = mongoDb.collection('subscribers');
    const alertsCol = mongoDb.collection('alerts');
    const [productsCount, adminsCount, settingsCount, ordersCount, subscribersCount, alertsCount] =
      await Promise.all([
        productsCol.countDocuments(),
        adminCol.countDocuments(),
        settingsCol.countDocuments(),
        ordersCol.countDocuments(),
        subscribersCol.countDocuments(),
        alertsCol.countDocuments(),
      ]);

    const isFreshStore =
      productsCount === 0 &&
      adminsCount === 0 &&
      settingsCount === 0 &&
      ordersCount === 0 &&
      subscribersCount === 0 &&
      alertsCount === 0;
    if (isFreshStore) {
      const defaults = getDefaultStore();
      await Promise.all([
        productsCol.insertMany(defaults.products),
        adminCol.insertMany(defaults.adminUsers),
        settingsCol.insertOne({ _id: 'store', ...DEFAULT_SETTINGS }),
      ]);
    }
    
    // Auto-seed products if collection is empty but other data exists
    if (productsCount === 0 && (adminsCount > 0 || settingsCount > 0)) {
      const defaults = getDefaultStore();
      await productsCol.insertMany(defaults.products);
      console.log(`[DB] Auto-seeded ${defaults.products.length} products into MongoDB`);
    }
    console.log(`[DB] Connected to MongoDB (${dbName})`);
    return mongoDb;
  } catch (err) {
    mongoError = err.message;
    mongoRetryAt = Date.now() + 10000;
    mongoClient = null;
    console.error(`[DB] Configured MongoDB is unavailable: ${err.message}`);
    throw new Error('Configured MongoDB is unavailable.');
  }
}

export function getDbStatus() {
  const uriSet = Boolean((process.env.MONGODB_URI || '').trim());
  if (mongoDb) return { mode: 'mongodb', connected: true, error: null };
  return {
    mode: uriSet ? 'mongodb-unavailable' : 'json-fallback',
    connected: false,
    uriConfigured: uriSet,
    error: mongoError,
  };
}

async function ensureJsonStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.writeFile(STORE_PATH, JSON.stringify(getDefaultStore(), null, 2), 'utf8');
  }
}

function normalizeStore(parsed) {
  const defaults = getDefaultStore();
  return {
    products:
      Array.isArray(parsed?.products)
        ? parsed.products
        : defaults.products,
    orders: Array.isArray(parsed?.orders) ? parsed.orders : [],
    alerts: Array.isArray(parsed?.alerts) ? parsed.alerts : [],
    subscribers: Array.isArray(parsed?.subscribers) ? parsed.subscribers : [],
    adminUsers: Array.isArray(parsed?.adminUsers) ? parsed.adminUsers : defaults.adminUsers,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(parsed?.settings || {}),
      deliveryZones:
        Array.isArray(parsed?.settings?.deliveryZones) &&
        parsed.settings.deliveryZones.length > 0
          ? parsed.settings.deliveryZones
          : DEFAULT_SETTINGS.deliveryZones,
    },
  };
}

export async function readStore() {
  let db = null;
  try {
    db = await getMongoDb();
  } catch {
    db = null;
  }
  if (db) {
    const [products, orders, alerts, subscribers, adminUsers, settingsDoc] = await Promise.all([
      db.collection('products').find({}, { projection: { _id: 0 } }).toArray(),
      db.collection('orders').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray(),
      db.collection('alerts').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(50).toArray(),
      db.collection('subscribers').find({}, { projection: { _id: 0 } }).sort({ subscribedAt: -1 }).toArray(),
      db.collection('adminUsers').find({}, { projection: { _id: 0 } }).toArray(),
      db.collection('settings').findOne({ _id: 'store' }, { projection: { _id: 0 } }),
    ]);
    return normalizeStore({ products, orders, alerts, subscribers, adminUsers, settings: settingsDoc });
  }

  await ensureJsonStore();
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  return normalizeStore(JSON.parse(raw));
}

async function syncMongoCollection(db, collectionName, key, previousRows, nextRows) {
  const previous = new Map(previousRows.map((row) => [row[key], row]));
  const next = new Map(nextRows.map((row) => [row[key], row]));
  if (previous.has(undefined) || next.has(undefined)) {
    throw new Error(`Cannot save ${collectionName}: a record is missing its ${key}.`);
  }

  const changedRows = [...next.values()].filter(
    (row) => JSON.stringify(previous.get(row[key])) !== JSON.stringify(row)
  );
  const removedKeys = [...previous.keys()].filter((id) => !next.has(id));
  const collection = db.collection(collectionName);

  if (changedRows.length) {
    await collection.bulkWrite(
      changedRows.map((row) => ({
        replaceOne: {
          filter: { [key]: row[key] },
          replacement: row,
          upsert: true,
        },
      }))
    );
  }
  if (removedKeys.length) {
    await collection.deleteMany({ [key]: { $in: removedKeys } });
  }
}

async function syncMongoSettings(db, previousSettings, nextSettings) {
  const set = {};
  const unset = {};
  for (const [key, value] of Object.entries(nextSettings)) {
    if (JSON.stringify(previousSettings[key]) !== JSON.stringify(value)) set[key] = value;
  }
  for (const key of Object.keys(previousSettings)) {
    if (!Object.prototype.hasOwnProperty.call(nextSettings, key)) unset[key] = '';
  }

  const update = {};
  if (Object.keys(set).length) update.$set = set;
  if (Object.keys(unset).length) update.$unset = unset;
  if (Object.keys(update).length) {
    await db.collection('settings').updateOne({ _id: 'store' }, update, { upsert: true });
  }
}

export function updateStore(mutator) {
  const next = writeQueue.then(async () => {
    let db = null;
    try {
      db = await getMongoDb();
    } catch {
      db = null;
    }
    const store = await readStore();
    const updated = normalizeStore((await mutator(structuredClone(store))) || store);

    if (db) {
      await Promise.all([
        syncMongoCollection(db, 'products', 'id', store.products, updated.products),
        syncMongoCollection(db, 'orders', 'ref', store.orders, updated.orders),
        syncMongoCollection(db, 'alerts', 'id', store.alerts, updated.alerts),
        syncMongoCollection(db, 'subscribers', 'email', store.subscribers, updated.subscribers),
        syncMongoCollection(db, 'adminUsers', 'username', store.adminUsers, updated.adminUsers),
        syncMongoSettings(db, store.settings, updated.settings),
      ]);
      return updated;
    }

    await ensureJsonStore();
    const tmpPath = `${STORE_PATH}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(updated, null, 2), 'utf8');
    await fs.rename(tmpPath, STORE_PATH);
    return updated;
  });
  writeQueue = next.catch(() => {});
  return next;
}
