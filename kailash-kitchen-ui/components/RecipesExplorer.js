'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import SpiceArt from './SpiceArt';
import WhatsAppLink from './WhatsAppLink';
import { fetchRecipes } from '@/lib/api';
import { findProduct } from '@/lib/data';
import { useLanguage, translations } from '@/context/LanguageContext';

export default function RecipesExplorer({ recipes: initialRecipes }) {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [filterId, setFilterId] = useState('all');
  const [active, setActive] = useState(null);
  const { language, mounted } = useLanguage();
  const t = (key) => {
    if (!mounted) return translations.en[key] || '';
    return translations[language]?.[key] || translations.en[key] || '';
  };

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
    { id: 'all', label: 'allRecipes' },
    { id: 'red-chili-powder', label: 'redChili' },
    { id: 'turmeric-powder', label: 'turmericPowder' },
    { id: 'cinnamon-sticks', label: 'ceylonCinnamon' },
    { id: 'garam-masala', label: 'garamMasala' },
  ];

  const list =
    filterId === 'all'
      ? recipes
      : recipes.filter((r) => r.spiceIds.includes(filterId));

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
            {t(opt.label)}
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
                {r.image ? (
                  <img
                    src={r.image}
                    alt={r.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                ) : (
                  <SpiceArt p={spices[0]} color={r.color} variant="dark" />
                )}
              </div>
              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {t('kkKitchen')}
                </span>
                <h3 style={{ fontSize: 19 }}>{t(`recipe_${r.id}_name`) || r.name}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.5 }}>
                  {t(`recipe_${r.id}_summary`) || r.summary}
                </p>
                <div className="use-tags">
                  {spices.map((s) => (
                    <span key={s.id} className="use-tag">
                      {t(s.id) || s.name}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <button
                    type="button"
                    className="pill"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => {
                      setActive(r);
                    }}
                  >
                    {t('viewRecipe')}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className="backdrop"
          style={{ justifyContent: 'flex-end' }}
          onClick={() => setActive(null)}
        >
          <div
            className="drawer drawer-right"
            role="dialog"
            aria-modal="true"
            aria-label={active.name}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="drawer-head"
              style={{ background: 'var(--mahogany)', borderBottomColor: 'var(--line-dark)' }}
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: 4, display: 'block' }}>
                  {active.time} · {active.difficulty} · Serves {active.serves}
                </span>
                <h2 style={{ fontSize: 22, margin: 0 }}>{t(`recipe_${active.id}_name`) || active.name}</h2>
              </div>
              <button
                type="button"
                className="nav-icon-btn"
                aria-label="Close recipe"
                onClick={() => setActive(null)}
              >
                ×
              </button>
            </div>

            <div className="drawer-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ color: 'var(--muted)', margin: 0 }}>{t(`recipe_${active.id}_summary`) || active.summary}</p>

              <div>
                <h3 style={{ fontSize: 16, margin: '0 0 12px 0', fontWeight: 700 }}>
                  {t('spicesUsedInRecipe')}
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
                          gap: 10,
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <Link
                            href={`/product/${sp.id}`}
                            style={{ fontWeight: 700, textDecoration: 'none' }}
                          >
                            {t(sp.id) || sp.name}
                          </Link>
                          <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                            {sp.origin} · 250g pack
                          </div>
                        </div>
                        <WhatsAppLink
                          className="pill"
                          message={`Hi KAILASH! Please share the current price for ${sp.name} (250g).`}
                        >
                          {t('askPrice')}
                        </WhatsAppLink>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: 16, margin: '0 0 12px 0', fontWeight: 700 }}>{t('method')}</h3>
                <ol style={{ paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {active.steps.map((step, idx) => (
                    <li key={idx} style={{ lineHeight: 1.55, fontSize: 14 }}>
                      {t(`recipe_${active.id}_step_${idx}`) || step}
                    </li>
                  ))}
                </ol>
              </div>

              <WhatsAppLink
                className="btn"
                style={{ marginTop: 'auto' }}
                message={`Hi KAILASH! Please share the current prices for the spices used in ${active.name}: ${active.spiceIds
                  .map((id) => findProduct(id)?.name)
                  .filter(Boolean)
                  .join(', ')} (250g packs).`}
              >
                {t('askAboutSpices')}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
