'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from './CartProvider';
import SpiceArt from './SpiceArt';
import { SIZES, fmt, unitPrice } from '@/lib/data';

export default function ProductCard({ p }) {
  const { add, catalogLoading, catalogError } = useCart();
  const [size, setSize] = useState('250g');
  const [done, setDone] = useState(false);

  const price = unitPrice(p, size);

  return (
    <article className="spice-card">
      <Link className="spice-card-img" href={`/product/${p.id}`} aria-label={p.name}>
        <SpiceArt p={p} variant="dark" />
      </Link>

      <div>
        <Link className="spice-card-title" href={`/product/${p.id}`}>
          {p.name}
        </Link>
        <div className="spice-card-rating">
          <span className="star" aria-hidden="true">★</span>
          <span className="tabular">
            {p.rating} ({p.reviews})
          </span>
        </div>
      </div>

      <div className="spice-card-foot">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <select
            className="weight-select"
            value={size}
            aria-label={`Select pack weight for ${p.name}`}
            onChange={(e) => setSize(e.target.value)}
          >
            {Object.keys(SIZES).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <span className="spice-price">{fmt(price)}</span>
        </div>

        <button
          type="button"
          className={'cart-square-btn' + (done ? ' done' : '')}
          aria-label={`Add ${size} ${p.name} to basket`}
          disabled={p.inStock === false || catalogLoading || Boolean(catalogError)}
          title={
            p.inStock === false
              ? 'Out of stock'
              : catalogLoading || catalogError
                ? 'Current prices are unavailable'
                : 'Add to basket'
          }
          onClick={() => {
            add(p.id, size, 1, false);
            setDone(true);
            setTimeout(() => setDone(false), 900);
          }}
        >
          {p.inStock === false ? (
            '×'
          ) : done ? (
            '✓'
          ) : (
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          )}
        </button>
      </div>
    </article>
  );
}
