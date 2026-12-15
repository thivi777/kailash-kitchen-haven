import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient } from 'mongodb';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

try {
  process.loadEnvFile(path.resolve(__dirname, '../../.env'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const uri = (process.env.MONGODB_URI || '').trim();
const sourceName = process.env.MONGODB_SOURCE_DB || 'kailash_kitchen_haven';
const targetName = process.env.MONGODB_TARGET_DB || 'kailash_Homade_Product_app';
const batchSize = 500;

if (!uri) {
  throw new Error('MONGODB_URI must be set before migrating MongoDB data.');
}
if (sourceName === targetName) {
  throw new Error('Source and target database names must be different.');
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });

try {
  await client.connect();
  const sourceDb = client.db(sourceName);
  const targetDb = client.db(targetName);
  const sourceCollections = await sourceDb.listCollections({}, { nameOnly: true }).toArray();
  const targetCollections = await targetDb.listCollections({}, { nameOnly: true }).toArray();

  if (!sourceCollections.length) {
    throw new Error(`Source database "${sourceName}" has no collections.`);
  }
  if (targetCollections.length) {
    throw new Error(
      `Target database "${targetName}" is not empty. No data was copied; resolve the target contents before retrying.`
    );
  }
  const unsupported = sourceCollections.filter((collection) => collection.type !== 'collection');
  if (unsupported.length) {
    throw new Error(
      `Source contains unsupported non-collection objects: ${unsupported.map((item) => item.name).join(', ')}.`
    );
  }

  for (const { name } of sourceCollections) {
    const sourceCollection = sourceDb.collection(name);
    const targetCollection = targetDb.collection(name);
    const cursor = sourceCollection.find({}).batchSize(batchSize);
    let batch = [];
    let copied = 0;

    for await (const document of cursor) {
      batch.push(document);
      if (batch.length === batchSize) {
        await targetCollection.insertMany(batch);
        copied += batch.length;
        batch = [];
      }
    }

    if (batch.length) {
      await targetCollection.insertMany(batch);
      copied += batch.length;
    }

    for (const index of await sourceCollection.indexes()) {
      if (index.name === '_id_') continue;
      const { key, name: indexName, ns, v, ...options } = index;
      await targetCollection.createIndex(key, { ...options, name: indexName });
    }

    const targetCount = await targetCollection.countDocuments();
    if (targetCount !== copied) {
      throw new Error(
        `Verification failed for "${name}": copied ${copied} documents but found ${targetCount} in the target.`
      );
    }
    console.log(`Copied ${name}: ${targetCount} documents.`);
  }

  console.log(
    `Migration verified from "${sourceName}" to "${targetName}". The source database was left unchanged.`
  );
} catch (error) {
  console.error(`[MongoDB migration failed] ${error.message}`);
  process.exitCode = 1;
} finally {
  await client.close();
}
