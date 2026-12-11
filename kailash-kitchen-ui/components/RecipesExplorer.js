'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import SpiceArt from './SpiceArt';
import { useCart } from './CartProvider';
import { fetchRecipes } from '@/lib/api';
import { findProduct, fmt } from '@/lib/data';

export default function RecipesExplorer({ recipes: initialRecipes }) {
  const { add, openDrawer } = useCart();
  const [recipes, setRecipes] = useState(initialRecipes);
  const [filterId, setFilterId] = useState('all');
  const [active, setActive] = useState(null);
  const [addedAll, setAddedAll] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchRecipes()
      .then((data) => {
        if (mounted && Array.isArray(data?.recipes)) {
          setRecipes(data.recipes);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const spiceFilterOptions = [
    { id: 'all', label: 'All Recipes' },
    { id: 'red-chili-powder', label: 'Red Chili' },
    { id: 'turmeric-powder', label: 'Turmeric' },
    { id: 'cinnamon-sticks', label: 'Ceylon Cinnamon' },
    { id: 'garam-masala', label: 'Garam Masala' },
  ];

  const list =
    filterId === 'all'
      ? recipes
      : recipes.filter((r) => r.spiceIds.includes(filterId));

  const addRecipeBundle = (recipe) => {
    recipe.spiceIds.forEach((id) => add(id, '250g', 1, false));
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 1800);
  };

  return (
    <>
      <div className="pills pills-scroll">
        {spiceFilterOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={'pill' + (filterId === opt.id ? ' on' : '')}
            onClick={() => setFilterId(opt.id)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {list.map((r) => {
          const spices = r.spiceIds.map((id) => findProduct(id)).filter(Boolean);
          const lead = spices[0];
          return (
            <article key={r.id} className="card" style={{ padding: 0 }}>
              <div style={{ aspectRatio: '16 / 10', position: 'relative', overflow: 'hidden' }}>
                <span className="tag">
                  {r.time} · {r.difficulty}
                </span>
                <span className="rating-pill">Serves {r.serves}</span>
                <SpiceArt p={lead} color={r.color} variant="dark" />
              </div>
              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  KK Kitchen
                </span>
                <h3 style={{ fontSize: 19 }}>{r.name}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.5 }}>
                  {r.summary}
                </p>
                <div className="use-tags">
                  {spices.map((s) => (
                    <span key={s.id} className="use-tag">
                      {s.name}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className="pill"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => {
                      setAddedAll(false);
                      setActive(r);
                    }}
                  >
                    View Recipe &amp; Shop Spices →
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className="backdrop backdrop-center"
          onClick={() => setActive(null)}
        >
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="row" style={{ alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>
                  {active.time} · {active.difficulty} · Serves {active.serves}
                </span>
                <h2 style={{ fontSize: 28 }}>{active.name}</h2>
              </div>
              <button
                type="button"
                className="icon-btn-close"
                aria-label="Close recipe"
                onClick={() => setActive(null)}
              >
                ×
              </button>
            </div>

            <p style={{ color: 'var(--muted)', marginTop: 0 }}>{active.summary}</p>

            <h3 style={{ fontSize: 18, margin: '20px 0 10px' }}>Method</h3>
            <ol style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {active.steps.map((step, idx) => (
                <li key={idx} style={{ lineHeight: 1.55 }}>
                  {step}
                </li>
              ))}
            </ol>

            <h3 style={{ fontSize: 18, margin: '24px 0 10px' }}>
              Spices used in this recipe
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {active.spiceIds.map((id) => {
                const sp = findProduct(id);
                if (!sp) return null;
                return (
                  <div
                    key={sp.id}
                    className="row"
                    style={{
                      padding: '10px 14px',
                      background: 'var(--cream)',
                      border: '1px solid var(--line-light)',
                      borderRadius: 10,
                    }}
                  >
                    <div>
                      <Link
                        href={`/product/${sp.id}`}
                        style={{ fontWeight: 700, textDecoration: 'none' }}
                      >
                        {sp.name}
                      </Link>
                      <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                        {sp.origin} · 250g pack · {fmt(sp.price)}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="pill"
                      onClick={() => add(sp.id, '250g', 1, false)}
                    >
                      + Add 250g
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="row" style={{ marginTop: 22 }}>
              <button
                type="button"
                className="btn"
                style={{ flex: 1 }}
                onClick={() => addRecipeBundle(active)}
              >
                {addedAll
                  ? 'All recipe spices added ✓'
                  : `Add all ${active.spiceIds.length} spices to basket`}
              </button>
              {addedAll && (
                <button
                  type="button"
                  className="pill"
                  onClick={() => {
                    setActive(null);
                    openDrawer();
                  }}
                >
                  Open Basket →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
