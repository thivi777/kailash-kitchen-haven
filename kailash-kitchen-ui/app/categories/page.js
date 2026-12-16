import Link from 'next/link';
import SpiceArt from '@/components/SpiceArt';
import { CATS, CAT_NOTES, PRODUCTS } from '@/lib/data';

export const metadata = {
  title: 'Categories – KAILASH – Homemade Foods & Powders',
  description: 'Explore authentic powder products, chilies, turmeric, Ceylon cinnamon, cardamom, and blends.',
};

export default function Categories() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Categories</span>
      </div>
      <span className="eyebrow">Curated Families</span>
      <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>Browse by category</h1>
      <p className="sub">
        Pure whole spices, vibrant single-origin powders, and house-roasted blends for every kitchen.
      </p>
      <div className="grid-4">
        {CATS.map((c) => {
          const items = PRODUCTS.filter((p) => p.cat === c);
          const lead = items[0];
          return (
            <Link
              key={c}
              className="card"
              href={`/shop?cat=${encodeURIComponent(c)}`}
            >
              <div style={{ aspectRatio: '4 / 3', position: 'relative', overflow: 'hidden' }}>
                {lead && <span className="tag">{lead.origin}</span>}
                {lead?.image ? (
                  <img
                    src={lead.image}
                    alt={lead.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                ) : (
                  <SpiceArt p={lead} variant="light" />
                )}
              </div>
              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                <h3 style={{ fontSize: 19 }}>{c}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)' }}>{CAT_NOTES[c]}</p>
                <div className="row" style={{ marginTop: 'auto', paddingTop: 10, fontSize: 13.5, fontWeight: 600 }}>
                  <span style={{ color: 'var(--muted)' }}>
                    {items.length} product{items.length === 1 ? '' : 's'}
                  </span>
                  <span style={{ color: 'var(--crimson)' }}>Browse →</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
