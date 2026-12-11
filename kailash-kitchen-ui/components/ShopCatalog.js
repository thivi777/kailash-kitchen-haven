'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { fetchProducts } from '@/lib/api';
import { CATS } from '@/lib/data';

const HEAT_FILTERS = [
  { id: 'all', label: 'Any Heat' },
  { id: 'mild', label: 'Mild (1–2)' },
  { id: 'medium', label: 'Medium (3)' },
  { id: 'fiery', label: 'Fiery (4–5)' },
];

export default function ShopCatalog({ products: initialProducts, initialCat = '' }) {
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState('');
  const [heat, setHeat] = useState('all');
  const [sort, setSort] = useState('featured');
  const [catalogError, setCatalogError] = useState('');

  useEffect(() => {
    let active = true;
    fetchProducts({ includeOutOfStock: 'false' })
      .then((data) => {
        if (active && Array.isArray(data?.products)) {
          setProducts(data.products);
          setCatalogError('');
        }
      })
      .catch(() => {
        if (active) setCatalogError('Current product prices are unavailable. Checkout will remain disabled until prices load.');
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (initialCat && p.cat !== initialCat) return false;
      if (heat === 'mild' && p.heat > 2) return false;
      if (heat === 'medium' && p.heat !== 3) return false;
      if (heat === 'fiery' && p.heat < 4) return false;
      if (q) {
        const hay = `${p.name} ${p.cat} ${p.origin} ${p.flavorNote}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [products, initialCat, heat, query, sort]);

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-top">
          <div className="search-wrap">
            <svg
              className="search-icon"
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
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spices, blends, or origin (e.g. Jaffna, Cinnamon)..."
              aria-label="Search spices"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                ×
              </button>
            )}
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13.5, color: 'var(--muted)', fontWeight: 500 }}>
              Sort
            </span>
            <select
              className="select-field"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort spices"
            >
              <option value="featured">Best Selling</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
        </div>

        <div className="pills pills-scroll" style={{ marginBottom: 0 }}>
          <Link className={'pill' + (!initialCat ? ' on' : '')} href="/shop">
            All
          </Link>
          {CATS.map((c) => (
            <Link
              key={c}
              className={'pill' + (c === initialCat ? ' on' : '')}
              href={`/shop?cat=${encodeURIComponent(c)}`}
            >
              {c}
            </Link>
          ))}
        </div>

        <div className="row" style={{ gap: 10 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
              Heat:
            </span>
            {HEAT_FILTERS.map((h) => (
              <button
                key={h.id}
                type="button"
                className={'pill' + (heat === h.id ? ' on' : '')}
                style={{ padding: '6px 13px', fontSize: 13 }}
                onClick={() => setHeat(h.id)}
              >
                {h.label}
              </button>
            ))}
          </div>
          <span
            style={{ fontSize: 13.5, color: 'var(--muted)' }}
            aria-live="polite"
          >
            Showing <strong style={{ color: 'var(--ink)' }}>{filtered.length}</strong>{' '}
            spice{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {filtered.length ? (
        <>
          {catalogError && (
            <p role="status" style={{ color: '#B3261E', marginBottom: 16 }}>
              {catalogError}
            </p>
          )}
          <div className="grid-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        </>
      ) : (
        <div
          className="card"
          style={{ padding: 36, textAlign: 'center', alignItems: 'center', gap: 12 }}
        >
          <h3>No matching spices found</h3>
          <p className="sub" style={{ margin: 0 }}>
            Try clearing your search or switching the heat filter.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setQuery('');
                setHeat('all');
                setSort('featured');
              }}
            >
              Reset filters
            </button>
            {initialCat && (
              <Link className="pill" href="/shop">
                View all categories
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
