import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { readStore, updateStore } from '../store/db.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.get('/', requireAdmin, async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({ subscribers: store.subscribers });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    let alreadySubscribed = false;
    let subscriber;
    await updateStore((store) => {
      const hit = store.subscribers.find((s) => s.email === email);
      if (hit) {
        alreadySubscribed = true;
        subscriber = hit;
      } else {
        subscriber = { email, subscribedAt: new Date().toISOString() };
        store.subscribers.unshift(subscriber);
      }
      return store;
    });

    res.status(alreadySubscribed ? 200 : 201).json({
      subscriber,
      alreadySubscribed,
      message: alreadySubscribed
        ? 'You are already subscribed to KAILASH updates.'
        : 'Subscribed to KAILASH updates!',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
