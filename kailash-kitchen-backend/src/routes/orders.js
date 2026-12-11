import { Router } from 'express';
import crypto from 'node:crypto';
import { SIZES, unitPrice } from '../data/seed.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { readStore, updateStore } from '../store/db.js';
import { sendOrderConfirmationEmail, sendAdminOrderAlert } from '../utils/email.js';

const router = Router();
const VALID_STATUSES = ['pending', 'packing', 'dispatched', 'delivered', 'cancelled'];

function formatWhatsAppUrl(phoneRaw, text) {
  const intl = normalizeWhatsAppPhone(phoneRaw);
  if (!intl) return '';
  return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
}

function normalizeWhatsAppPhone(phoneRaw) {
  let digits = String(phoneRaw || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('0')) return `94${digits.slice(1)}`;
  if (digits.length === 9) return `94${digits}`;
  return digits;
}

function getTrackingUrl(ref) {
  const storefrontUrl = (process.env.STOREFRONT_URL || 'http://localhost:3005').replace(/\/+$/, '');
  return `${storefrontUrl}/orders?ref=${encodeURIComponent(ref)}`;
}

async function sendWhatsAppConfirmation(order) {
  const config = {
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
    templateName: process.env.WHATSAPP_TEMPLATE_NAME,
    templateLanguage: process.env.WHATSAPP_TEMPLATE_LANGUAGE || 'en_US',
    graphApiVersion: process.env.WHATSAPP_GRAPH_API_VERSION,
  };
  const required = ['accessToken', 'phoneNumberId', 'templateName', 'graphApiVersion'];
  const missing = required.filter((key) => !config[key]?.trim());

  if (missing.length === required.length) {
    return {
      status: 'not_configured',
      message: 'WhatsApp Business automatic messaging is not configured.',
    };
  }
  if (missing.length) {
    console.error(`[WHATSAPP] Automatic confirmation is missing configuration: ${missing.join(', ')}`);
    return {
      status: 'failed',
      message: 'WhatsApp Business automatic messaging is not fully configured.',
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(
      `https://graph.facebook.com/${config.graphApiVersion}/${config.phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.accessToken}`,
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: normalizeWhatsAppPhone(order.customer.phone),
          type: 'template',
          template: {
            name: config.templateName,
            language: { code: config.templateLanguage },
            components: [
              {
                type: 'body',
                parameters: [
                  { type: 'text', text: order.customer.name },
                  { type: 'text', text: order.ref },
                  { type: 'text', text: `Rs. ${order.total}` },
                  { type: 'text', text: order.trackingUrl },
                ],
              },
            ],
          },
        }),
      }
    );
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      const detail = result.error?.message || `WhatsApp returned HTTP ${response.status}`;
      console.error(`[WHATSAPP] Order ${order.ref} confirmation failed: ${detail}`);
      return {
        status: 'failed',
        message: 'WhatsApp could not send the confirmation. Use the prepared message below.',
      };
    }
    return {
      status: 'accepted',
      message: 'WhatsApp Business accepted the confirmation message.',
    };
  } catch (err) {
    console.error(`[WHATSAPP] Order ${order.ref} confirmation failed: ${err.message}`);
    return {
      status: 'failed',
      message: 'WhatsApp could not send the confirmation. Use the prepared message below.',
    };
  } finally {
    clearTimeout(timeout);
  }
}

router.get('/', requireAdmin, async (_req, res, next) => {
  try {
    const store = await readStore();
    res.json({ orders: store.orders });
  } catch (err) {
    next(err);
  }
});

router.get('/:ref', async (req, res, next) => {
  try {
    const store = await readStore();
    const order = store.orders.find(
      (o) => o.ref.toUpperCase() === req.params.ref.toUpperCase()
    );
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json({
      order: {
        ref: order.ref,
        status: order.status,
        zone: order.zone,
        items: order.items.map(({ name, size, qty, lineTotal }) => ({
          name,
          size,
          qty,
          lineTotal,
        })),
        subtotal: order.subtotal,
        deliveryFee: order.deliveryFee,
        total: order.total,
        createdAt: order.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const {
      items,
      zoneId,
      name,
      phone,
      email,
      address,
      paymentMethod = 'cod',
      whatsappOptIn = false,
    } = req.body || {};
    const customerName = typeof name === 'string' ? name.trim() : '';
    const customerPhone = typeof phone === 'string' ? phone.trim() : '';
    const customerEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const customerAddress = typeof address === 'string' ? address.trim() : '';

    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: 'Basket must contain between 1 and 50 items.' });
    }
    if (!customerName || !customerPhone || !customerAddress) {
      return res.status(400).json({ error: 'Name, phone number, and delivery address are required.' });
    }
    if (customerName.length > 120 || customerPhone.length > 32 || customerAddress.length > 500) {
      return res.status(400).json({ error: 'Please check the length of your delivery details.' });
    }
    if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!['cod', 'whatsapp', 'online'].includes(paymentMethod)) {
      return res.status(400).json({ error: 'Choose a supported payment method.' });
    }
    if (typeof whatsappOptIn !== 'boolean') {
      return res.status(400).json({ error: 'WhatsApp confirmation consent must be a true or false value.' });
    }

    const currentStore = await readStore();
    const zones = currentStore.settings.deliveryZones;
    const freeThreshold = currentStore.settings.freeDeliveryThreshold;
    const zone = zones.find((z) => z.id === zoneId);
    if (!zone) return res.status(400).json({ error: 'Choose a valid delivery zone.' });
    const normalizedItems = [];

    for (const line of items) {
      if (!line || typeof line.id !== 'string') {
        return res.status(400).json({ error: 'Each basket item must have a valid product.' });
      }
      const product = currentStore.products.find((p) => p.id === line?.id);
      if (!product) {
        return res.status(400).json({ error: 'A basket item is no longer available.' });
      }
      if (product.inStock === false) {
        return res.status(400).json({ error: `${product.name} is currently out of stock.` });
      }
      if (typeof line.size !== 'string' || !Object.prototype.hasOwnProperty.call(SIZES, line.size)) {
        return res.status(400).json({ error: `Choose a valid pack size for ${product.name}.` });
      }
      const size = line.size;
      const qty = Number(line.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
        return res.status(400).json({ error: `Quantity for ${product.name} must be between 1 and 99.` });
      }
      const price = unitPrice(product, size);
      normalizedItems.push({
        id: product.id,
        name: product.name,
        origin: product.origin,
        size,
        qty,
        unitPrice: price,
        lineTotal: price * qty,
      });
    }

    const subtotal = normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const deliveryFee = subtotal >= freeThreshold ? 0 : zone.fee;
    const total = subtotal + deliveryFee;

    let createdOrder;
    await updateStore((store) => {
      const ref = `KKH-${crypto.randomBytes(12).toString('hex').toUpperCase()}`;
      const payLabel =
        paymentMethod === 'whatsapp'
          ? 'WhatsApp / Bank Transfer'
          : paymentMethod === 'online'
          ? 'Online Payment (Razorpay)'
          : 'Cash on Delivery';

      const itemSummary = normalizedItems
        .map((it) => `• ${it.name} (${it.size}) x${it.qty} = Rs. ${it.lineTotal}`)
        .join('\n');

      const trackingUrl = getTrackingUrl(ref);
      const waMessage =
        `Hello KAILASH! New order *${ref}*:\n` +
        `${itemSummary}\n` +
        `Delivery (${zone.label}): ${deliveryFee === 0 ? 'FREE' : 'Rs. ' + deliveryFee}\n` +
        `*Total: Rs. ${total}* (${payLabel})\n` +
        `Customer: ${customerName} (${customerPhone})\n` +
        `Address: ${customerAddress}\n` +
        `Track order: ${trackingUrl}`;
      const customerMessage =
        `Hi ${customerName}, we received your KAILASH order ${ref} ` +
        `(Rs. ${total}). We are preparing your fresh masalas!\n` +
        `Track your order: ${trackingUrl}`;

      createdOrder = {
        ref,
        status: 'pending',
        paymentStatus: paymentMethod === 'online' ? 'pending' : 'offline',
        customer: {
          name: customerName,
          phone: customerPhone,
          email: customerEmail || null,
          address: customerAddress,
        },
        zone: zone.label,
        zoneId: zone.id,
        paymentMethod: payLabel,
        whatsappOptIn,
        items: normalizedItems,
        subtotal,
        deliveryFee,
        total,
        trackingUrl,
        whatsappUrl: formatWhatsAppUrl(store.settings.whatsappNumber, waMessage),
        customerWhatsappUrl: formatWhatsAppUrl(customerPhone, customerMessage),
        storeWhatsapp: store.settings.whatsappNumber,
        createdAt: new Date().toISOString(),
      };

      store.orders.unshift(createdOrder);
      store.alerts.unshift({
        id: `alert-${crypto.randomBytes(12).toString('hex')}`,
        type: 'new_order',
        orderRef: ref,
        title: `New order ${ref} — Rs. ${total}`,
        message: `${customerName} ordered ${normalizedItems.length} item(s) via ${payLabel}.`,
        read: false,
        createdAt: createdOrder.createdAt,
      });
      if (store.alerts.length > 50) store.alerts.length = 50;

      return store;
    });

    const whatsappNotification = whatsappOptIn
      ? await sendWhatsAppConfirmation(createdOrder)
      : {
          status: 'not_requested',
          message: 'The customer did not opt in to WhatsApp order updates.',
        };

    // Send emails concurrently (non-blocking — failures are logged but don't fail the request)
    const [emailNotification] = await Promise.all([
      sendOrderConfirmationEmail(createdOrder),
      sendAdminOrderAlert(createdOrder),
    ]);

    res.status(201).json({
      order: {
        ref: createdOrder.ref,
        status: createdOrder.status,
        paymentStatus: createdOrder.paymentStatus,
        customer: { name: createdOrder.customer.name },
        zone: createdOrder.zone,
        paymentMethod: createdOrder.paymentMethod,
        total: createdOrder.total,
        whatsappUrl: createdOrder.whatsappUrl,
        trackingUrl: createdOrder.trackingUrl,
        whatsappNotification,
        emailNotification,
        createdAt: createdOrder.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.patch('/:ref', requireAdmin, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    let updatedOrder = null;
    await updateStore((store) => {
      const idx = store.orders.findIndex(
        (o) => o.ref.toUpperCase() === req.params.ref.toUpperCase()
      );
      if (idx !== -1) {
        const cur = store.orders[idx];
        store.orders[idx] = {
          ...cur,
          status,
          customerWhatsappUrl: formatWhatsAppUrl(
            cur.customer?.phone,
            `Hi ${cur.customer?.name}, your KAILASH order ${cur.ref} status is now: ${status.toUpperCase()}.\n` +
              `Track your order: ${cur.trackingUrl || getTrackingUrl(cur.ref)}`
          ),
          updatedAt: new Date().toISOString(),
        };
        updatedOrder = store.orders[idx];
      }
      return store;
    });

    if (!updatedOrder) return res.status(404).json({ error: 'Order not found' });
    res.json({ order: updatedOrder });
  } catch (err) {
    next(err);
  }
});

export default router;
