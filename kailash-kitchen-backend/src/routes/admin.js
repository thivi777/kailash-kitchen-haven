import { Router } from 'express';
import { requireAdmin, requireOwner } from '../middleware/requireAdmin.js';
import { readStore, updateStore } from '../store/db.js';
import { hashPassword, signAdminToken, verifyPassword } from '../utils/auth.js';

const isWhatsAppCloudConfigured = () =>
  Boolean(
    (process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim() &&
      (process.env.WHATSAPP_ACCESS_TOKEN || '').trim()
  );

const router = Router();

// Public Login endpoint
router.post('/login', async (req, res, next) => {
  try {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    const store = await readStore();
    const user = store.adminUsers.find((u) => u.username === username);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const token = signAdminToken(user);
    res.json({
      token,
      user: {
        username: user.username,
        name: user.name,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

// All routes below require authenticated Owner or Owner-added Staff
router.use(requireAdmin);

router.get('/me', (req, res) => {
  res.json({
    user: {
      username: req.adminUser.sub,
      name: req.adminUser.name,
      role: req.adminUser.role,
    },
  });
});

router.post('/change-password', async (req, res, next) => {
  try {
    const currentPassword = String(req.body?.currentPassword || '');
    const newPassword = String(req.body?.newPassword || '');
    if (newPassword.length < 12) {
      return res.status(400).json({ error: 'New password must be at least 12 characters.' });
    }

    let ok = false;
    await updateStore((store) => {
      const idx = store.adminUsers.findIndex((u) => u.username === req.adminUser.sub);
      if (idx === -1) return store;
      if (!verifyPassword(currentPassword, store.adminUsers[idx].passwordHash)) {
        return store;
      }
      store.adminUsers[idx] = {
        ...store.adminUsers[idx],
        passwordHash: hashPassword(newPassword),
        updatedAt: new Date().toISOString(),
      };
      ok = true;
      return store;
    });

    if (!ok) return res.status(401).json({ error: 'Current password is incorrect.' });
    res.json({ ok: true, message: 'Password updated.' });
  } catch (err) {
    next(err);
  }
});

router.get('/overview', async (_req, res, next) => {
  try {
    const store = await readStore();
    const totalRevenue = store.orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + (o.total || 0), 0);
    const pendingOrders = store.orders.filter((o) => o.status === 'pending').length;
    const unreadAlerts = store.alerts.filter((a) => !a.read).length;
    const outOfStockCount = store.products.filter((p) => p.inStock === false).length;

    res.json({
      stats: {
        totalRevenue,
        ordersCount: store.orders.length,
        pendingOrders,
        unreadAlerts,
        productsCount: store.products.length,
        outOfStockCount,
        subscribersCount: store.subscribers.length,
      },
      alerts: store.alerts,
      settings: {
        ...store.settings,
        whatsappCloudConfigured: isWhatsAppCloudConfigured(),
      },
    });
  } catch (err) {
    next(err);
  }
});

router.get('/alerts', async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({
      alerts: store.alerts,
      unreadCount: store.alerts.filter((a) => !a.read).length,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/alerts/:id/read', async (req, res, next) => {
  try {
    let found = false;
    await updateStore((store) => {
      store.alerts = store.alerts.map((a) => {
        if (a.id === req.params.id) {
          found = true;
          return { ...a, read: true };
        }
        return a;
      });
      return store;
    });
    if (!found) return res.status(404).json({ error: 'Alert not found' });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.post('/alerts/read-all', async (_req, res, next) => {
  try {
    await updateStore((store) => {
      store.alerts = store.alerts.map((a) => ({ ...a, read: true }));
      return store;
    });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

router.get('/settings', async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({ settings: store.settings });
  } catch (err) {
    next(err);
  }
});

router.put('/settings', requireOwner, async (req, res, next) => {
  try {
    const { whatsappNumber, freeDeliveryThreshold, storeName } = req.body || {};
    let updatedSettings;
    await updateStore((store) => {
      store.settings = {
        ...store.settings,
        ...(storeName !== undefined ? { storeName: String(storeName).trim() } : {}),
        ...(whatsappNumber !== undefined
          ? { whatsappNumber: String(whatsappNumber).replace(/\D/g, '') }
          : {}),
        ...(freeDeliveryThreshold !== undefined &&
        Number.isFinite(Number(freeDeliveryThreshold))
          ? { freeDeliveryThreshold: Math.max(0, Math.round(Number(freeDeliveryThreshold))) }
          : {}),
      };
      updatedSettings = store.settings;
      return store;
    });
    res.json({ settings: updatedSettings });
  } catch (err) {
    next(err);
  }
});

// Owner-only Team Management (add/remove 1+ authorized staff person)
router.get('/users', requireOwner, async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({
      users: store.adminUsers.map((u) => ({
        username: u.username,
        name: u.name,
        role: u.role,
        createdAt: u.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
});

router.post('/users', requireOwner, async (req, res, next) => {
  try {
    const username = String(req.body?.username || '').trim().toLowerCase();
    const name = String(req.body?.name || '').trim() || username;
    const password = String(req.body?.password || '');

    if (!/^[a-z0-9_.-]{3,32}$/.test(username)) {
      return res.status(400).json({
        error: 'Username must be 3–32 lowercase letters, numbers, or ._-',
      });
    }
    if (password.length < 12) {
      return res.status(400).json({ error: 'Password must be at least 12 characters.' });
    }

    let duplicate = false;
    let createdUser;
    await updateStore((store) => {
      if (store.adminUsers.some((u) => u.username === username)) {
        duplicate = true;
        return store;
      }
      createdUser = {
        username,
        name,
        role: 'staff',
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      };
      store.adminUsers.push(createdUser);
      return store;
    });

    if (duplicate) {
      return res.status(409).json({ error: 'That username already exists.' });
    }
    res.status(201).json({
      user: {
        username: createdUser.username,
        name: createdUser.name,
        role: createdUser.role,
        createdAt: createdUser.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/users/:username', requireOwner, async (req, res, next) => {
  try {
    const target = req.params.username.trim().toLowerCase();
    let errorMsg = null;
    await updateStore((store) => {
      const hit = store.adminUsers.find((u) => u.username === target);
      if (!hit) {
        errorMsg = 'User not found.';
        return store;
      }
      if (hit.role === 'owner') {
        errorMsg = 'Cannot delete the owner account.';
        return store;
      }
      store.adminUsers = store.adminUsers.filter((u) => u.username !== target);
      return store;
    });
    if (errorMsg) return res.status(400).json({ error: errorMsg });
    res.json({ ok: true, username: target });
  } catch (err) {
    next(err);
  }
});

export default router;
