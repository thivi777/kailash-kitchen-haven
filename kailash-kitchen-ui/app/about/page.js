import Link from 'next/link';

export const metadata = {
  title: 'Our Story – KAILASH – Homemade Foods & Powders',
  description: 'Traditional flavours, made with love. Discover how KAILASH brings homemade goodness to your kitchen.',
  // Force rebuild v2
};

const PROMISES = [
  ['Homemade with Care', 'We give attention to every product we prepare.'],
  ['Traditional Taste', 'We celebrate the familiar flavours and food traditions we love.'],
  ['Quality and Freshness', 'We aim to deliver products with care, maintaining their quality and freshness.'],
  ['Made with Love', 'Every product reflects our passion for homemade goodness.'],
];

export default function About() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Our Story</span>
      </div>

      {/* Story Section - Content on Left, Image on Right */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 5vw, 56px)', alignItems: 'center' }}>
          {/* Left: Text Content */}
          <div>
            <span className="eyebrow">Our Story · Homemade with Love</span>
            <h1 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', lineHeight: 1.08, marginBottom: 24 }}>
              Traditional flavours, made with love for your home.
            </h1>
            
            <div>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                Welcome to <strong>KAILASH HOMEMADE PRODUCTS</strong>!
              </p>
              
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                We believe that every meal becomes special with the right taste and traditional flavours. KAILASH was created with a passion for bringing homemade goodness and familiar Sri Lankan flavours to your kitchen.
              </p>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                From aromatic coffee powders and traditional spice blends to nutritious powders, rice flour, vadagam and delicious homemade pickles, we offer a variety of products prepared with care.
              </p>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 32, fontWeight: 600 }}>
                Our aim is simple: to bring quality, freshness and authentic taste to every home.
              </p>

              <Link className="btn-crimson" href="/shop">
                Explore Our Products →
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 18px 36px rgba(36, 8, 8, 0.12)' }}>
            <img
              src="/images/Kailash Homemade Sri Lankan Flavours.png"
              alt="KAILASH Homemade Sri Lankan Flavours"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section id="promise" style={{ marginTop: 56, marginBottom: 56 }}>
        <span className="eyebrow">Our Commitment</span>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 32 }}>
          Our Promise
        </h2>
        <div className="grid-4">
          {PROMISES.map(([title, desc]) => (
            <div key={title} className="card" style={{ padding: 20, gap: 10 }}>
              <h3 style={{ fontSize: 18, marginBottom: 8 }}>{title}</h3>
              <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6, fontSize: 14 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Products Overview */}
      <section id="products" style={{ marginTop: 48, marginBottom: 56, background: 'var(--ivory)', padding: '32px', borderRadius: 16 }}>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 24, textAlign: 'center' }}>
          Our Product Collection
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>Coffee Collection</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• Normal Coffee Powder</li>
              <li>• Sukku Coffee Powder</li>
              <li>• Masala Coffee Powder</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>Spice Collection</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• Chilli Powder</li>
              <li>• Turmeric Powder</li>
              <li>• Curry Masala Powder</li>
              <li>• Jaffna Taste Curry Powder</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>Traditional Products</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• Thiriposa Powder</li>
              <li>• Rice Flour</li>
              <li>• Vadagam</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>Homemade Specialities</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• Homemade Pickles</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ textAlign: 'center', padding: '32px', background: 'var(--mahogany)', color: 'var(--text-light)', borderRadius: 16 }}>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 16, color: 'var(--gold)' }}>
          Bringing Homemade Goodness to Your Home
        </h2>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: '600px', margin: '0 auto 24px', color: 'var(--text-light-muted)' }}>
          Whether you enjoy a warm cup of coffee, prepare a traditional Sri Lankan meal or love homemade pickles, KAILASH has something special for your kitchen.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: '600px', margin: '0 auto 24px', color: 'var(--text-light-muted)' }}>
          Thank you for supporting our homemade business and being part of our journey.
        </p>
        <Link className="btn-cream" href="/shop">
          Shop Now →
        </Link>
      </section>
    </div>
  );
}
