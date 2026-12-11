'use client';
import Link from 'next/link';
import { useEffect } from 'react';
import { useCart } from './CartProvider';
import SpiceArt from './SpiceArt';
import { fmt, unitPrice } from '@/lib/data';

export default function BasketDrawer() {
  const {
    lines,
    changeQty,
    remove,
    subtotal,
    count,
    drawerOpen,
    closeDrawer,
    findProduct,
    freeDeliveryThreshold,
    catalogLoading,
    catalogError,
    unavailableCount,
  } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const pct =
    freeDeliveryThreshold > 0
      ? Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100))
      : 100;

  return (
    <div className="backdrop" onClick={closeDrawer}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your spice basket"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <h3 style={{ fontSize: 22 }}>Your Basket ({count})</h3>
            <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
              Packed fresh in sealed pouches &amp; jars
            </span>
          </div>
          <button
            type="button"
            className="icon-btn-close"
            aria-label="Close basket"
            onClick={closeDrawer}
          >
            ×
          </button>
        </div>

        <div className="drawer-body">
          <div className="progress-box" style={{ marginTop: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>
              {remaining === 0
                ? '✓ You unlocked Free Islandwide Delivery!'
                : `Add ${fmt(remaining)} more for Free Islandwide Delivery`}
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {!lines.length ? (
            <div style={{ textAlign: 'center', padding: '32px 12px' }}>
              <p className="sub" style={{ marginBottom: 18 }}>
                Your spice basket is empty.
              </p>
              <Link href="/shop" className="btn" onClick={closeDrawer}>
                Browse Spices
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lines.map((l, i) => {
                const p = findProduct(l.id);
                if (!p || p.inStock === false) {
                  return (
                    <div key={l.id + l.size} className="card" style={{ padding: 12 }}>
                      <strong>{p?.name || 'Unavailable product'}</strong>
                      <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                        {p ? 'Out of stock' : 'No longer available'}
                      </span>
                      <button type="button" className="linkbtn" onClick={() => remove(i)}>
                        Remove
                      </button>
                    </div>
                  );
                }
                return (
                  <div
                    key={l.id + l.size}
                    className="card"
                    style={{
                      padding: 12,
                      flexDirection: 'row',
                      gap: 12,
                      alignItems: 'center',
                      boxShadow: '3px 3px 0 var(--ink)',
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 8,
                        overflow: 'hidden',
                        flex: 'none',
                        background: 'var(--mahogany-tile)',
                      }}
                    >
                      <SpiceArt p={p} variant="dark" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Link
                        href={`/product/${p.id}`}
                        onClick={closeDrawer}
                        style={{
                          fontWeight: 700,
                          fontSize: 15,
                          textDecoration: 'none',
                        }}
                      >
                        {p.name}
                      </Link>
                      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                        {l.size} ·{' '}
                        <button
                          type="button"
                          className="linkbtn"
                          onClick={() => remove(i)}
                        >
                          Remove
                        </button>
                      </div>
                      <div
                        className="row"
                        style={{ marginTop: 8, alignItems: 'center' }}
                      >
                        <span className="qty" style={{ minHeight: 34, padding: '2px 8px' }}>
                          <button
                            type="button"
                            aria-label={`Fewer ${p.name}`}
                            onClick={() => changeQty(i, -1)}
                          >
                            −
                          </button>
                          <b className="tabular">{l.qty}</b>
                          <button
                            type="button"
                            aria-label={`More ${p.name}`}
                            onClick={() => changeQty(i, 1)}
                          >
                            +
                          </button>
                        </span>
                        <span className="pr" style={{ fontSize: 15 }}>
                          {fmt(unitPrice(p, l.size) * l.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="drawer-foot">
            <div className="row">
              <span style={{ color: 'var(--muted)', fontWeight: 500 }}>
                Subtotal
              </span>
              <span className="pr" style={{ fontSize: 20 }}>
                {fmt(subtotal)}
              </span>
            </div>
            <Link
              href="/cart"
              className="btn"
              style={{ width: '100%' }}
              onClick={closeDrawer}
            >
              Review Basket &amp; Checkout →
            </Link>
            {(catalogLoading || catalogError || unavailableCount > 0) && (
              <span style={{ color: '#B3261E', fontSize: 13 }}>
                {catalogLoading
                  ? 'Loading current prices...'
                  : catalogError
                    ? 'Current prices could not be refreshed.'
                    : 'Remove unavailable items before checkout.'}
              </span>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
