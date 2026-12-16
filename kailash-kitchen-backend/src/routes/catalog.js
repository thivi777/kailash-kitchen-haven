import { Router } from 'express';
import {
  CATS,
  CAT_NOTES,
  RECIPES,
  SIZES,
} from '../data/seed.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { readStore, updateStore } from '../store/db.js';

const router = Router();

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/products', async (req, res, next) => {
  try {
    const store = await readStore();
    const { cat = '', heat = 'all', q = '', sort = 'featured', includeOutOfStock = 'true' } = req.query;
    const query = String(q).trim().toLowerCase();

    let list = store.products.filter((p) => {
      if (includeOutOfStock === 'false' && p.inStock === false) return false;
      if (cat && p.cat !== cat) return false;
      if (heat === 'mild' && p.heat > 2) return false;
      if (heat === 'medium' && p.heat !== 3) return false;
      if (heat === 'fiery' && p.heat < 4) return false;
      if (query) {
        const hay = `${p.name} ${p.cat} ${p.origin} ${p.flavorNote}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);

    res.json({
      products: list,
      categories: CATS,
      categoryNotes: CAT_NOTES,
      sizes: SIZES,
      deliveryZones: store.settings.deliveryZones,
      freeDeliveryThreshold: store.settings.freeDeliveryThreshold,
      whatsappNumber: store.settings.whatsappNumber,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/products/:id', async (req, res, next) => {
  try {
    const store = await readStore();
    const product = store.products.find((p) => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ product });
  } catch (err) {
    next(err);
  }
});

router.post('/products', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const price = Number(body.price);
    if (!name || !Number.isFinite(price) || price <= 0) {
      return res.status(400).json({ error: 'Valid product name and positive LKR price are required.' });
    }

    const baseId = slugify(body.id || name) || `spice-${Date.now()}`;
    let created;

    await updateStore((store) => {
      let id = baseId;
      let counter = 2;
      while (store.products.some((p) => p.id === id)) {
        id = `${baseId}-${counter++}`;
      }
      created = {
        id,
        name,
        cat: CATS.includes(body.cat) ? body.cat : 'Blends & Mixes',
        origin: String(body.origin || 'Home Kitchen').trim(),
        form: String(body.form || 'powder'),
        image: body.image || null,
        price: Math.round(price),
        color: String(body.color || '#8A3B1B'),
        heat: Math.max(1, Math.min(5, Number(body.heat) || 2)),
        rating: Number(body.rating) || 4.9,
        reviews: Number(body.reviews) || 1,
        batch: String(body.batch || `KKH-${new Date().getFullYear()}`).trim(),
        flavorNote: String(body.flavorNote || 'Small-batch homemade masala blend').trim(),
        description: String(
          body.description ||
            'Freshly roasted and ground in small batches at KAILASH.'
        ).trim(),
        uses: Array.isArray(body.uses)
          ? body.uses
          : String(body.uses || 'Curries, Marinades')
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
        storage: String(
          body.storage || 'Keep tightly sealed in a cool, dry cupboard.'
        ).trim(),
        inStock: body.inStock !== false,
      };
      store.products.unshift(created);
      return store;
    });

    res.status(201).json({ product: created });
  } catch (err) {
    next(err);
  }
});

router.put('/products/:id', requireAdmin, async (req, res, next) => {
  try {
    const body = req.body || {};
    let updatedProduct = null;

    await updateStore((store) => {
      const idx = store.products.findIndex((p) => p.id === req.params.id);
      if (idx === -1) return store;

      const cur = store.products[idx];
      const nextName = body.name !== undefined ? String(body.name).trim() : cur.name;
      if (!nextName) {
        throw Object.assign(new Error('Product name is required.'), { status: 400 });
      }
      if (body.cat !== undefined && !CATS.includes(body.cat)) {
        throw Object.assign(new Error('Choose a valid product category.'), { status: 400 });
      }
      const nextPrice =
        body.price !== undefined ? Math.round(Number(body.price)) : cur.price;
      if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
        throw Object.assign(new Error('Price must be a positive number.'), { status: 400 });
      }

      updatedProduct = {
        ...cur,
        name: nextName,
        ...(body.cat !== undefined ? { cat: body.cat } : {}),
        ...(body.origin !== undefined ? { origin: String(body.origin).trim() } : {}),
        ...(body.form !== undefined ? { form: String(body.form) } : {}),
        ...(body.image !== undefined
          ? { image: body.image ? String(body.image).trim() : null }
          : {}),
        ...(body.color !== undefined ? { color: String(body.color) } : {}),
        ...(body.price !== undefined ? { price: nextPrice } : {}),
        ...(body.heat !== undefined
          ? { heat: Math.max(1, Math.min(5, Number(body.heat) || 1)) }
          : {}),
        ...(body.batch !== undefined ? { batch: String(body.batch).trim() } : {}),
        ...(body.flavorNote !== undefined
          ? { flavorNote: String(body.flavorNote).trim() }
          : {}),
        ...(body.description !== undefined
          ? { description: String(body.description).trim() }
          : {}),
        ...(body.storage !== undefined ? { storage: String(body.storage).trim() } : {}),
        ...(body.inStock !== undefined ? { inStock: Boolean(body.inStock) } : {}),
        ...(body.uses !== undefined
          ? {
              uses: Array.isArray(body.uses)
                ? body.uses
                : String(body.uses)
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
            }
          : {}),
      };
      store.products[idx] = updatedProduct;
      return store;
    });

    if (!updatedProduct) return res.status(404).json({ error: 'Product not found' });
    res.json({ product: updatedProduct });
  } catch (err) {
    if (err.status === 400) return res.status(400).json({ error: err.message });
    next(err);
  }
});

router.delete('/products/:id', requireAdmin, async (req, res, next) => {
  try {
    let removed = false;
    await updateStore((store) => {
      const before = store.products.length;
      store.products = store.products.filter((p) => p.id !== req.params.id);
      removed = store.products.length < before;
      return store;
    });
    if (!removed) return res.status(404).json({ error: 'Product not found' });
    res.json({ ok: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
});

router.get('/recipes', (req, res) => {
  const { spice = '' } = req.query;
  const list =
    spice && spice !== 'all'
      ? RECIPES.filter((r) => r.spiceIds.includes(String(spice)))
      : RECIPES;
  res.json({ recipes: list });
});

export default router;
