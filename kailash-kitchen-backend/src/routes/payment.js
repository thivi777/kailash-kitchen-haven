/**
 * Razorpay payment routes.
 *
 * Flow:
 *  1. POST /api/payment/create-order  → creates a Razorpay order and returns {orderId, amount, currency, key}
 *  2. Customer pays on the frontend (Razorpay checkout widget)
 *  3. POST /api/payment/verify        → verifies the HMAC signature and marks the KKH order as paid
 *
 * Required env vars:
 *   RAZORPAY_KEY_ID      — from Razorpay dashboard (test: starts with rzp_test_)
 *   RAZORPAY_KEY_SECRET  — from Razorpay dashboard
 *
 * Both are optional — if absent, Razorpay endpoints return 503 and the app falls back to COD/WhatsApp.
 */
import { Router } from 'express';
import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { readStore, updateStore } from '../store/db.js';

const router = Router();

function getRazorpay() {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

function isConfigured() {
  return Boolean(
    (process.env.RAZORPAY_KEY_ID || '').trim() &&
      (process.env.RAZORPAY_KEY_SECRET || '').trim()
  );
}

/**
 * GET /api/payment/config
 * Returns whether Razorpay is configured and the public key (safe to expose).
 */
router.get('/config', (_req, res) => {
  res.json({
    enabled: isConfigured(),
    keyId: isConfigured() ? process.env.RAZORPAY_KEY_ID.trim() : null,
    currency: 'INR', // Razorpay works in INR; for LKR adapt conversion in create-order
  });
});

/**
 * POST /api/payment/create-order
 * Body: { kkhOrderRef: string }   — reference of an existing KKH order
 *
 * Creates a Razorpay order for the amount of the KKH order.
 * Note: Razorpay amounts are in the smallest currency unit (paise for INR).
 * Since this store uses LKR, we store amount_lkr in the notes and charge INR equivalent.
 * For a production Sri Lanka store, integrate with a local gateway (e.g. PayHere) instead.
 */
router.post('/create-order', async (req, res, next) => {
  try {
    if (!isConfigured()) {
      return res.status(503).json({
        error: 'Online payment is not configured. Please use Cash on Delivery.',
      });
    }

    const kkhRef = String(req.body?.kkhOrderRef || '').trim().toUpperCase();
    if (!kkhRef) {
      return res.status(400).json({ error: 'kkhOrderRef is required.' });
    }

    const store = await readStore();
    const kkhOrder = store.orders.find(
      (o) => o.ref.toUpperCase() === kkhRef
    );
    if (!kkhOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    if (kkhOrder.paymentStatus === 'paid') {
      return res.status(409).json({ error: 'This order has already been paid.' });
    }

    const rz = getRazorpay();
    // Amount in paise (INR). For a LKR store, use a conversion rate or use PayHere (LKR gateway).
    // Here we treat 1 LKR ≈ 0.25 INR as a demo. Replace with live exchange rate in production.
    const LKR_TO_INR = Number(process.env.LKR_TO_INR_RATE) || 0.25;
    const amountInr = Math.round(kkhOrder.total * LKR_TO_INR * 100); // paise

    const rzOrder = await rz.orders.create({
      amount: amountInr,
      currency: 'INR',
      receipt: kkhRef,
      notes: {
        kkh_order_ref: kkhRef,
        amount_lkr: String(kkhOrder.total),
        customer_name: kkhOrder.customer.name,
        customer_phone: kkhOrder.customer.phone,
      },
    });

    // Save the Razorpay order ID on the KKH order
    await updateStore((s) => {
      const idx = s.orders.findIndex((o) => o.ref === kkhRef);
      if (idx !== -1) {
        s.orders[idx] = {
          ...s.orders[idx],
          razorpayOrderId: rzOrder.id,
          paymentStatus: 'pending',
        };
      }
      return s;
    });

    res.json({
      razorpayOrderId: rzOrder.id,
      amount: amountInr,
      currency: 'INR',
      keyId: process.env.RAZORPAY_KEY_ID.trim(),
      kkhOrderRef: kkhRef,
      customerName: kkhOrder.customer.name,
      customerPhone: kkhOrder.customer.phone,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/payment/verify
 * Body: {
 *   razorpay_order_id,
 *   razorpay_payment_id,
 *   razorpay_signature,
 *   kkhOrderRef
 * }
 *
 * Verifies HMAC-SHA256 signature from Razorpay and marks order as paid.
 */
router.post('/verify', async (req, res, next) => {
  try {
    if (!isConfigured()) {
      return res.status(503).json({ error: 'Payment not configured.' });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      kkhOrderRef,
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing payment verification fields.' });
    }

    // Verify HMAC signature
    const keySecret = process.env.RAZORPAY_KEY_SECRET.trim();
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSig = crypto
      .createHmac('sha256', keySecret)
      .update(body)
      .digest('hex');

    const sigBuffer = Buffer.from(razorpay_signature, 'hex');
    const expectedBuffer = Buffer.from(expectedSig, 'hex');

    if (
      sigBuffer.length !== expectedBuffer.length ||
      !crypto.timingSafeEqual(sigBuffer, expectedBuffer)
    ) {
      console.error(`[PAYMENT] Invalid signature for order ${kkhOrderRef}`);
      return res.status(400).json({ error: 'Payment signature verification failed.' });
    }

    // Mark order as paid
    const ref = String(kkhOrderRef || '').trim().toUpperCase();
    let paidOrder = null;

    await updateStore((s) => {
      const idx = s.orders.findIndex((o) => o.ref === ref);
      if (idx !== -1) {
        s.orders[idx] = {
          ...s.orders[idx],
          paymentStatus: 'paid',
          paymentId: razorpay_payment_id,
          razorpayOrderId: razorpay_order_id,
          paidAt: new Date().toISOString(),
        };
        paidOrder = s.orders[idx];
      }
      return s;
    });

    if (!paidOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }

    console.log(`[PAYMENT] Order ${ref} marked as paid. Payment ID: ${razorpay_payment_id}`);

    res.json({
      ok: true,
      message: 'Payment verified and order confirmed.',
      kkhOrderRef: ref,
      paymentId: razorpay_payment_id,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
