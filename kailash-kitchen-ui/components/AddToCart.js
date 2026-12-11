'use client';
import { useState } from 'react';
import { useCart } from './CartProvider';
import { SIZES, fmt, per100g, unitPrice } from '@/lib/data';

export default function AddToCart({ p }) {
  const { add, openDrawer, catalogLoading, catalogError } = useCart();
  const [size, setSize] = useState('250g');
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  const selectedPrice = unitPrice(p, size);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
        <span className="pr" style={{ fontSize: 30 }}>
          {fmt(selectedPrice)}
        </span>
        <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>
          ({fmt(per100g(p, size))} / 100g)
        </span>
      </div>

      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
          Select pack size
        </div>
        <div className="size-grid">
          {Object.keys(SIZES).map((s) => (
            <button
              key={s}
              type="button"
              className={'size-btn' + (s === size ? ' on' : '')}
              onClick={() => setSize(s)}
            >
              <strong className="tabular">{s}</strong>
              <small>
                {fmt(unitPrice(p, s))}
                {s === '500g' ? ' · Save 5%' : s === '250g' ? ' · Popular' : ''}
              </small>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <span className="qty">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty(Math.max(1, qty - 1))}
          >
            −
          </button>
          <b className="tabular" style={{ minWidth: 20, textAlign: 'center' }}>
            {qty}
          </b>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty(Math.min(99, qty + 1))}
          >
            +
          </button>
        </span>

        <button
          type="button"
          className="btn"
          style={{ flex: 1, minWidth: 210 }}
          disabled={p.inStock === false || catalogLoading || Boolean(catalogError)}
          onClick={() => {
            add(p.id, size, qty, false);
            setDone(true);
            setTimeout(() => setDone(false), 1400);
          }}
        >
          {p.inStock === false
            ? 'Out of stock'
            : catalogLoading || catalogError
              ? 'Loading current prices...'
            : done
              ? 'Added to basket ✓'
              : `Add to basket — ${fmt(selectedPrice * qty)}`}
        </button>

        {done && (
          <button type="button" className="pill" onClick={openDrawer}>
            View Basket →
          </button>
        )}
      </div>
    </div>
  );
}
