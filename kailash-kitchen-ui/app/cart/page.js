'use client';
import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/components/CartProvider';
import ProductCard from '@/components/ProductCard';
import SpiceArt from '@/components/SpiceArt';
import {
  createRazorpayOrder,
  fetchPaymentConfig,
  submitOrder,
  verifyRazorpayPayment,
} from '@/lib/api';
import { DELIVERY_ZONES, PRODUCTS, fmt, unitPrice } from '@/lib/data';

export default function Cart() {
  const {
    lines,
    changeQty,
    remove,
    clear,
    subtotal,
    findProduct: findLiveProduct,
    deliveryZones,
    freeDeliveryThreshold,
    catalogLoading,
    catalogError,
    unavailableCount,
  } = useCart();

  const [zoneId, setZoneId] = useState(DELIVERY_ZONES[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('cod');
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const razorpayScriptLoaded = useRef(false);

  // Fetch Razorpay config once
  useEffect(() => {
    fetchPaymentConfig()
      .then((cfg) => setRazorpayEnabled(Boolean(cfg?.enabled)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!deliveryZones.some((zone) => zone.id === zoneId) && deliveryZones.length) {
      setZoneId(deliveryZones[0].id);
    }
  }, [deliveryZones, zoneId]);

  const selectedZone = deliveryZones.find((z) => z.id === zoneId) || deliveryZones[0];
  const deliveryFee =
    subtotal === 0 || subtotal >= freeDeliveryThreshold ? 0 : selectedZone?.fee || 0;
  const grandTotal = subtotal + deliveryFee;
  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const pct =
    freeDeliveryThreshold > 0
      ? Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100))
      : 100;

  // ── Place Order ──────────────────────────────────────────────────────────────
  const handleCheckout = async (e) => {
    e.preventDefault();
    if (submitting || catalogLoading || catalogError || unavailableCount > 0) return;
    setSubmitting(true);
    setError('');

    try {
      // 1. Create the KKH order on the backend (all payment methods)
      const { order } = await submitOrder({
        items: lines.map((l) => ({ id: l.id, size: l.size, qty: l.qty })),
        zoneId,
        name,
        phone,
        email,
        address,
        paymentMethod: payment,
        whatsappOptIn,
      });

      // 2. If online payment chosen, open Razorpay checkout
      if (payment === 'online' && razorpayEnabled) {
        await openRazorpayCheckout(order);
        return; // setSubmittedOrder is called inside openRazorpayCheckout on success
      }

      // 3. COD / WhatsApp — done immediately
      setSubmittedOrder(order);
      clear();
    } catch (err) {
      setError(
        err.message || 'Unable to place order right now. Please check your connection.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Razorpay checkout ────────────────────────────────────────────────────────
  const openRazorpayCheckout = (order) =>
    new Promise(async (resolve, reject) => {
      try {
        const rzData = await createRazorpayOrder(order.ref);

        const options = {
          key: rzData.keyId,
          amount: rzData.amount,
          currency: rzData.currency,
          name: 'KAILASH',
          description: `Order ${order.ref}`,
          order_id: rzData.razorpayOrderId,
          prefill: {
            name: name,
            contact: phone,
            email: email,
          },
          theme: { color: '#781A18' },
          handler: async (response) => {
            try {
              await verifyRazorpayPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                kkhOrderRef: order.ref,
              });
              setSubmittedOrder({ ...order, paymentStatus: 'paid', paymentId: response.razorpay_payment_id });
              clear();
              setSubmitting(false);
              resolve();
            } catch (err) {
              setError('Payment completed but verification failed. Please contact us with your order ref: ' + order.ref);
              setSubmitting(false);
              reject(err);
            }
          },
          modal: {
            ondismiss: () => {
              setError('Payment was cancelled. Your order is saved — you can pay later or choose Cash on Delivery.');
              setSubmitting(false);
              reject(new Error('Payment dismissed'));
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (resp) => {
          setError(`Payment failed: ${resp.error?.description || 'Unknown error'}. Please try again.`);
          setSubmitting(false);
          reject(new Error(resp.error?.description));
        });
        rzp.open();
      } catch (err) {
        setError(err.message || 'Could not initialize payment. Please try Cash on Delivery.');
        setSubmitting(false);
        reject(err);
      }
    });

  // ── Order Confirmation Screen ────────────────────────────────────────────────
  if (submittedOrder) {
    const isPaid = submittedOrder.paymentStatus === 'paid';
    return (
      <div className="wrap">
        <div
          className="card"
          style={{ maxWidth: 640, margin: '32px auto', padding: 36, gap: 14 }}
        >
          <span className="eyebrow">{isPaid ? '✓ Payment Received' : 'Order Confirmed'}</span>
          <h1>Thank you, {submittedOrder.customer?.name || 'Spice Lover'}!</h1>
          <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6 }}>
            Your order <strong className="tabular">{submittedOrder.ref}</strong> for{' '}
            <strong className="tabular">{fmt(submittedOrder.total)}</strong> (
            {submittedOrder.paymentMethod}) has been saved and is queued for fresh
            small-batch packing via <strong>{submittedOrder.zone}</strong>.
          </p>

          {/* Payment status */}
          {isPaid && (
            <div style={{ background: '#E6F4EB', borderRadius: 10, padding: '12px 16px', border: '1px solid #A8D5B5' }}>
              <strong style={{ color: '#1F6E43' }}>✓ Payment confirmed</strong>
              <p style={{ margin: '4px 0 0', color: '#2D7A4F', fontSize: 13 }}>
                Payment ID: {submittedOrder.paymentId}
              </p>
            </div>
          )}

          {/* Email confirmation */}
          {submittedOrder.emailNotification?.status === 'sent' && (
            <p role="status" style={{ margin: 0, color: '#1F6E43', lineHeight: 1.5 }}>
              📧 Order confirmation sent to your email.
            </p>
          )}

          {/* WhatsApp status */}
          {submittedOrder.whatsappNotification?.status === 'accepted' && (
            <p role="status" style={{ margin: 0, color: '#1F6E43', lineHeight: 1.5 }}>
              WhatsApp Business accepted your order confirmation for sending.
            </p>
          )}
          {['failed', 'not_configured'].includes(
            submittedOrder.whatsappNotification?.status
          ) && (
            <p role="status" style={{ margin: 0, color: '#8A4B08', lineHeight: 1.5 }}>
              {submittedOrder.whatsappNotification.message} Your order is saved; use
              the WhatsApp button below to contact the store.
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 10 }}>
            {submittedOrder.whatsappUrl && (
              <a
                href={submittedOrder.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ background: '#1F6E43' }}
              >
                Send Order via WhatsApp →
              </a>
            )}
            <Link
              href={`/orders?ref=${encodeURIComponent(submittedOrder.ref)}`}
              className="btn"
            >
              Track Order ({submittedOrder.ref}) →
            </Link>
            <Link href="/shop" className="pill">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Cart / Checkout Form ─────────────────────────────────────────────────────
  return (
    <>
      {/* Load Razorpay script only when needed */}
      {razorpayEnabled && (
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
          onLoad={() => { razorpayScriptLoaded.current = true; }}
        />
      )}

      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / <span>Basket</span>
        </div>
        <span className="eyebrow">Freshly Packed to Order</span>
        <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>Your Basket</h1>

        {!lines.length ? (
          <div
            className="card"
            style={{ padding: 32, marginTop: 20, alignItems: 'flex-start', gap: 12 }}
          >
            <h2 style={{ fontSize: 26 }}>Your spice basket is empty</h2>
            <p className="sub" style={{ margin: 0 }}>
              Add authentic powder products, single-origin spices, or blends to get started.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
              <Link className="btn" href="/shop">
                Browse spices →
              </Link>
              <Link className="pill" href="/orders">
                Track an existing order
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Free delivery progress */}
            <div className="progress-box">
              <div className="row">
                <span style={{ fontSize: 14, fontWeight: 600 }}>
                  {remaining === 0
                    ? '✓ Free Islandwide Delivery unlocked!'
                    : `Add ${fmt(remaining)} more to unlock Free Islandwide Delivery`}
                </span>
                <span className="tabular" style={{ fontSize: 13, color: 'var(--muted)' }}>
                  {pct}%
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="cols" style={{ alignItems: 'flex-start', marginTop: 18 }}>
              {/* Cart lines */}
              <div style={{ flex: 1.6, minWidth: 290 }}>
                {lines.map((l, i) => {
                  const p = findLiveProduct(l.id);
                  if (!p || p.inStock === false) {
                    return (
                      <div key={l.id + l.size} className="card line">
                        <div style={{ flex: 1 }}>
                          <strong>{p?.name || 'Unavailable product'}</strong>
                          <p style={{ margin: 0, color: 'var(--muted)' }}>
                            {p ? 'This product is out of stock.' : 'This product is no longer sold.'}
                          </p>
                        </div>
                        <button type="button" className="linkbtn" onClick={() => remove(i)}>
                          Remove
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div key={l.id + l.size} className="card line">
                      <Link href={`/product/${p.id}`} className="line-img">
                        <SpiceArt p={p} variant="dark" />
                      </Link>
                      <div style={{ flex: 1, minWidth: 160 }}>
                        <Link href={`/product/${p.id}`} style={{ textDecoration: 'none' }}>
                          <h3 style={{ fontSize: 19 }}>{p.name}</h3>
                        </Link>
                        <span className="heat">
                          {p.origin} · {l.size} ·{' '}
                          <button type="button" className="linkbtn" onClick={() => remove(i)}>
                            Remove
                          </button>
                        </span>
                      </div>
                      <span className="qty">
                        <button type="button" aria-label={`Fewer ${p.name}`} onClick={() => changeQty(i, -1)}>−</button>
                        <b className="tabular">{l.qty}</b>
                        <button type="button" aria-label={`More ${p.name}`} onClick={() => changeQty(i, 1)}>+</button>
                      </span>
                      <span className="pr">{fmt(unitPrice(p, l.size) * l.qty)}</span>
                    </div>
                  );
                })}
                <Link href="/shop" style={{ fontWeight: 600, fontSize: 14.5 }}>
                  ← Keep shopping
                </Link>
              </div>

              {/* Order Summary & Checkout Form */}
              <form className="card sum" onSubmit={handleCheckout}>
                <h2 style={{ fontSize: 24 }}>Order summary</h2>

                {/* Delivery zone */}
                <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Delivery Zone</span>
                  <select
                    className="select-field"
                    style={{ borderRadius: 8 }}
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                  >
                    {deliveryZones.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label} — {fmt(z.fee)}
                      </option>
                    ))}
                  </select>
                </label>

                {/* Price summary */}
                <div className="row" style={{ fontSize: 15 }}>
                  <span style={{ color: 'var(--muted)' }}>Subtotal</span>
                  <b className="tabular">{fmt(subtotal)}</b>
                </div>
                <div className="row" style={{ fontSize: 15 }}>
                  <span style={{ color: 'var(--muted)' }}>Delivery</span>
                  <b className="tabular">{deliveryFee === 0 ? 'FREE' : fmt(deliveryFee)}</b>
                </div>
                <div className="row" style={{ paddingTop: 10, borderTop: '1px solid var(--line-light)', fontSize: 18 }}>
                  <strong>Total</strong>
                  <strong className="tabular">{fmt(grandTotal)}</strong>
                </div>

                {/* Delivery details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 8, borderTop: '1px solid var(--line-light)' }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Delivery Details</span>
                  <input
                    className="field-rect"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    aria-label="Full name"
                  />
                  <input
                    className="field-rect"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Mobile / WhatsApp (e.g. 077 123 4567)"
                    aria-label="Phone number"
                  />
                  <input
                    className="field-rect"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address (for order confirmation)"
                    aria-label="Email address"
                  />
                  <input
                    className="field-rect"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Delivery street address & city"
                    aria-label="Delivery address"
                  />

                  {/* WhatsApp opt-in */}
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: 13, lineHeight: 1.5, color: 'var(--muted)' }}>
                    <input
                      type="checkbox"
                      checked={whatsappOptIn}
                      onChange={(e) => setWhatsappOptIn(e.target.checked)}
                      style={{ marginTop: 3 }}
                    />
                    <span>
                      Receive order confirmation &amp; delivery updates via WhatsApp.
                    </span>
                  </label>

                  {/* Payment method */}
                  <span style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>Payment Method</span>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={'pill' + (payment === 'cod' ? ' on' : '')}
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={() => setPayment('cod')}
                    >
                      💵 Cash on Delivery
                    </button>
                    <button
                      type="button"
                      className={'pill' + (payment === 'whatsapp' ? ' on' : '')}
                      style={{ flex: 1, justifyContent: 'center' }}
                      onClick={() => setPayment('whatsapp')}
                    >
                      📲 WhatsApp / Transfer
                    </button>
                    {razorpayEnabled && (
                      <button
                        type="button"
                        className={'pill' + (payment === 'online' ? ' on' : '')}
                        style={{ flex: 1, justifyContent: 'center' }}
                        onClick={() => setPayment('online')}
                      >
                        💳 Pay Online
                      </button>
                    )}
                  </div>

                  {payment === 'online' && razorpayEnabled && (
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>
                      Secure payment via Razorpay. Accepts cards, UPI, net banking &amp; wallets.
                    </p>
                  )}
                  {payment === 'cod' && (
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>
                      Pay in cash when your order is delivered to your door.
                    </p>
                  )}
                  {payment === 'whatsapp' && (
                    <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)' }}>
                      We will send payment details via WhatsApp after confirming your order.
                    </p>
                  )}
                </div>

                {/* Errors */}
                {error && (
                  <p style={{ margin: 0, color: '#B3261E', fontSize: 13 }}>{error}</p>
                )}
                {catalogError && (
                  <p style={{ margin: 0, color: '#B3261E', fontSize: 13 }}>
                    Current prices could not be refreshed. Reload the page before ordering.
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="btn"
                  style={{ width: '100%' }}
                  disabled={
                    submitting ||
                    catalogLoading ||
                    Boolean(catalogError) ||
                    unavailableCount > 0
                  }
                >
                  {submitting
                    ? payment === 'online'
                      ? 'Opening payment...'
                      : 'Placing order...'
                    : catalogLoading
                      ? 'Loading current prices...'
                      : payment === 'online'
                        ? `Pay Online · ${fmt(grandTotal)}`
                        : `Place Order · ${fmt(grandTotal)}`}
                </button>
              </form>
            </div>
          </>
        )}
      </div>

      {/* Suggested products when cart is empty */}
      {!lines.length && (
        <section className="section-mahogany">
          <div className="container">
            <h2 style={{ marginBottom: 24 }}>
              Popular <span className="accent-gold">Staples</span>
            </h2>
            <div className="grid-4">
              {PRODUCTS.slice(0, 4).map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
