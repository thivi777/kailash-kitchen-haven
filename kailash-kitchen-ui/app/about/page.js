'use client';
import Link from 'next/link';
import { useLanguage, translations } from '@/context/LanguageContext';

export default function About() {
  const { language, mounted } = useLanguage();
  const t = (key) => {
    if (!mounted) return translations.en[key] || '';
    return translations[language]?.[key] || translations.en[key] || '';
  };

  if (!mounted) {
    return <div className="wrap"><p>Loading...</p></div>;
  }

  const PROMISES = [
    [t('homemadeWithCare'), t('homemadeWithCareDesc')],
    [t('traditionalTaste'), t('traditionalTasteDesc')],
    [t('qualityFreshness'), t('qualityFreshnessDesc')],
    [t('madeWithLove'), t('madeWithLoveDesc')],
  ];

  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>{t('ourStory')}</span>
      </div>

      {/* Story Section - Content on Left, Image on Right */}
      <section style={{ marginBottom: 56 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 5vw, 56px)', alignItems: 'center' }}>
          {/* Left: Text Content */}
          <div>
            <span className="eyebrow">{t('ourStoryEyebrow')}</span>
            <h1 style={{ fontSize: 'clamp(32px, 4.2vw, 48px)', lineHeight: 1.08, marginBottom: 24 }}>
              {t('ourStoryTitle')}
            </h1>
            
            <div>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                {t('storyIntro')}
              </p>
              
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                {t('storyP1')}
              </p>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 20 }}>
                {t('storyP2')}
              </p>

              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ink)', marginBottom: 32, fontWeight: 600 }}>
                {t('storyP3')}
              </p>

              <Link className="btn-crimson" href="/shop">
                {t('exploreProducts')}
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 18px 36px rgba(36, 8, 8, 0.12)' }}>
            <img
              src="/images/kailash-homemade-flavours.png"
              alt="KAILASH Homemade Sri Lankan Flavours"
              style={{ width: '100%', height: 'auto', display: 'block' }}
              onError={(e) => {
                e.target.src = '/images/Gemini_Generated_Image_f9cf28f9cf28f9cf.png';
              }}
            />
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section id="promise" style={{ marginTop: 56, marginBottom: 56 }}>
        <span className="eyebrow">{t('ourCommitment')}</span>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 32 }}>
          {t('ourPromise')}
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
          {t('productCollection')}
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>{t('coffeeCollection')}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• {t('normalCoffeePowder')}</li>
              <li>• {t('sukkuCoffeePowder')}</li>
              <li>• {t('masalaCoffeePowder')}</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>{t('spiceCollection')}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• {t('chilliPowder')}</li>
              <li>• {t('turmericPowder')}</li>
              <li>• {t('curryMasalaPowder')}</li>
              <li>• {t('jaffnaTasteCurryPowder')}</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>{t('traditionalProducts')}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• {t('thiriposa')}</li>
              <li>• {t('riceFlour')}</li>
              <li>• {t('vadagam')}</li>
            </ul>
          </div>

          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--crimson)', marginBottom: 12 }}>{t('homemadeSpecialities')}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 14, color: 'var(--muted)', lineHeight: 1.8 }}>
              <li>• {t('homemadePickles')}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ textAlign: 'center', padding: '32px', background: 'var(--mahogany)', color: 'var(--text-light)', borderRadius: 16 }}>
        <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 34px)', marginBottom: 16, color: 'var(--gold)' }}>
          {t('bringingGoodness')}
        </h2>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: '600px', margin: '0 auto 24px', color: 'var(--text-light-muted)' }}>
          {t('ctaP1')}
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, maxWidth: '600px', margin: '0 auto 24px', color: 'var(--text-light-muted)' }}>
          {t('ctaP2')}
        </p>
        <Link className="btn-cream" href="/shop">
          {t('shopNow')}
        </Link>
      </section>
    </div>
  );
}
