import Link from 'next/link';

export const metadata = {
  title: 'Our Story – KAILASH – Homemade Foods & Powders',
  description: 'How KAILASH prepares and packs homemade foods and powders in small batches.',
};

const STEPS = [
  [
    '01',
    'Farm sourced',
    'We buy directly from smallholder spice gardens across Matale, Kandy, Galle, and Jaffna—paying fair farm-gate prices without middlemen.',
  ],
  [
    '02',
    'Naturally sun-dried',
    'Roots, pods, and chilies are slow-cured on raised mats under tropical sun and milled in small cool batches to protect volatile oils.',
  ],
  [
    '03',
    'Lab tested',
    'Every harvest batch is screened for moisture levels, essential oil strength, and zero artificial dyes or adulterants.',
  ],
  [
    '04',
    'Packed fresh',
    'Sealed in UV-safe, airtight pouches and jars within days of grinding so the aroma hits you the moment you open the lid.',
  ],
];

export default function About() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Our Story</span>
      </div>

      <div className="story-grid" style={{ marginBottom: 56 }}>
        <div>
          <span className="eyebrow">Our Story · Homemade in Small Batches</span>
          <h1 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', lineHeight: 1.08, marginBottom: 16 }}>
            Homemade in our kitchen, for yours.
          </h1>
          <p className="story-copy">
            KAILASH began with a simple promise: every homemade product is
            ground and packed in small batches at home, never left sitting on
            warehouse shelves. Using trusted whole ingredients, we preserve the
            natural aroma, colour, and freshness in every jar.
          </p>
          <Link className="btn-crimson" href="/shop">
            Explore the Spice Shelf →
          </Link>
        </div>

        <div className="story-photo-wrap">
          <img
            src="/images/farm-harvest.jpg"
            alt="Lush Sri Lankan spice garden in Matale with harvested cinnamon and reed baskets"
          />
        </div>
      </div>

      <section id="process" style={{ marginTop: 48 }}>
        <span className="eyebrow">How We Work</span>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 24 }}>
          From farm to your kitchen
        </h2>
        <div className="grid-4">
          {STEPS.map(([num, title, desc]) => (
            <div key={title} className="card" style={{ padding: 20, gap: 10 }}>
              <span
                className="tabular"
                style={{
                  fontFamily: 'var(--f-display), Georgia, serif',
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'var(--crimson)',
                }}
              >
                {num}
              </span>
              <h3 style={{ fontSize: 19 }}>{title}</h3>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6, fontSize: 14 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
