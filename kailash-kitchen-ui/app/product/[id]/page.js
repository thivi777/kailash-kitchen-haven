'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import WhatsAppInquiry from '@/components/WhatsAppInquiry';
import ProductCard from '@/components/ProductCard';
import Heat from '@/components/Heat';
import SpiceArt from '@/components/SpiceArt';
import { fetchProduct, fetchProducts } from '@/lib/api';
import { useLanguage, translations } from '@/context/LanguageContext';

export default function Product() {
  const params = useParams();
  const { language, mounted } = useLanguage();
  const t = (key) => {
    if (!mounted) return translations.en[key] || '';
    return translations[language]?.[key] || translations.en[key] || '';
  };

  const [p, setP] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const { products } = await fetchProducts();
        const product = products.find((prod) => prod.id === params.id);
        if (product) {
          setP(product);
          setRelated(products.filter((x) => x.id !== product.id && x.inStock !== false).slice(0, 4));
        }
      } catch (error) {
        console.error('Error loading product:', error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, [params.id]);

  if (loading || !p) {
    return <div className="wrap"><p>Loading...</p></div>;
  }

  return (
    <>
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{' '}
          <Link href={`/shop?cat=${encodeURIComponent(p.cat)}`}>{p.cat}</Link> /{' '}
          <span>{p.name}</span>
        </div>

        <div className="pdp-grid">
          <div className="pdp-gallery">
            <span className="tag">{p.origin} {t('origin')}</span>
            <span className="rating-pill">{t('batch')} {p.batch}</span>
            <SpiceArt p={p} variant="dark" />
          </div>

          <div className="pdp-buy">
            <div>
              <span className="eyebrow" style={{ marginBottom: 4 }}>
                {p.cat} · {p.origin}
              </span>
              <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>{p.name}</h1>
              <div
                style={{
                  display: 'flex',
                  gap: 14,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  marginTop: 10,
                  color: 'var(--muted)',
                  fontSize: 14,
                }}
              >
                <span>
                  <span style={{ color: 'var(--gold)' }}>★</span>{' '}
                  <strong style={{ color: 'var(--ink)' }}>{p.rating}</strong> ({p.reviews} {t('reviews')})
                </span>
                <span>·</span>
                <Heat level={p.heat} showLabel />
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: 'var(--ink)' }}>
              {p.description}
            </p>

            <WhatsAppInquiry p={p} />

            <div className="accordion-list">
              <details className="accordion-item" open>
                <summary>{t('aromaFlavourProfile')}</summary>
                <div className="accordion-body">{p.flavorNote}</div>
              </details>

              <details className="accordion-item" open>
                <summary>{t('bestUsedIn')}</summary>
                <div className="accordion-body">
                  <div className="use-tags">
                    {p.uses.map((u) => (
                      <span key={u} className="use-tag">
                        {u}
                      </span>
                    ))}
                  </div>
                </div>
              </details>

              <details className="accordion-item">
                <summary>{t('originBatchPurity')}</summary>
                <div className="accordion-body">
                  {t('harvestedIn')} <strong>{p.origin}, {t('sriLanka')}</strong> ({t('batch')}{' '}
                  <span className="tabular">{p.batch}</span>). {t('sriLankaText')}
                </div>
              </details>

              <details className="accordion-item">
                <summary>{t('storageFreshness')}</summary>
                <div className="accordion-body">{p.storage}</div>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="section-mahogany">
        <div className="container">
          <div className="row" style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}>
              {t('pairsWellWith')} <span className="accent-gold">{t('with')}</span>
            </h2>
            <Link
              href="/shop"
              style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}
            >
              {t('browseAllSpices')}
            </Link>
          </div>
          <div className="grid-4">
            {related.map((x) => (
              <ProductCard key={x.id} p={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
