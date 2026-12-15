import Link from 'next/link';
import { notFound } from 'next/navigation';
import WhatsAppInquiry from '@/components/WhatsAppInquiry';
import ProductCard from '@/components/ProductCard';
import Heat from '@/components/Heat';
import SpiceArt from '@/components/SpiceArt';
import { fetchProduct, fetchProducts } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  try {
    const { product } = await fetchProduct(params.id);
    return { title: `${product.name} – KAILASH` };
  } catch (error) {
    if (error.status === 404)     return { title: 'Product not found – KAILASH' };
    throw error;
  }
}

export default async function Product({ params }) {
  const { products } = await fetchProducts();
  const p = products.find((product) => product.id === params.id);
  if (!p) notFound();

  const related = products.filter((x) => x.id !== p.id && x.inStock !== false).slice(0, 4);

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
            <span className="tag">{p.origin} Origin</span>
            <span className="rating-pill">Batch {p.batch}</span>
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
                  <strong style={{ color: 'var(--ink)' }}>{p.rating}</strong> ({p.reviews} reviews)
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
                <summary>Aroma &amp; Flavour Profile</summary>
                <div className="accordion-body">{p.flavorNote}</div>
              </details>

              <details className="accordion-item" open>
                <summary>Best Used In</summary>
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
                <summary>Origin, Batch &amp; Purity</summary>
                <div className="accordion-body">
                  Harvested in <strong>{p.origin}, Sri Lanka</strong> (Batch{' '}
                  <span className="tabular">{p.batch}</span>). Sun-dried and packed with zero added fillers, artificial colours, or preservatives.
                </div>
              </details>

              <details className="accordion-item">
                <summary>Storage &amp; Freshness</summary>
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
              Pairs Well <span className="accent-gold">With</span>
            </h2>
            <Link
              href="/shop"
              style={{ color: 'var(--text-light)', textDecoration: 'none', fontSize: 14, fontWeight: 600 }}
            >
              Browse all spices →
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
