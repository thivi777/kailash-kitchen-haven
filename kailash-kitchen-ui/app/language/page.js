'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function LanguagePage() {
  const { language, switchLanguage } = useLanguage();

  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Language Settings</span>
      </div>
      
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <span className="eyebrow">Settings</span>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: 24 }}>
          Select Your Language
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: 15.5, marginBottom: 32, lineHeight: 1.6 }}>
          Choose your preferred language to view the website content in your language.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* English Option */}
          <button
            onClick={() => switchLanguage('en')}
            style={{
              width: '100%',
              padding: '20px 24px',
              borderRadius: 12,
              border: language === 'en' ? '2px solid var(--gold)' : '1px solid var(--line-light)',
              background: language === 'en' ? 'rgba(244, 190, 66, 0.08)' : 'var(--ivory)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 240ms ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
                🇬🇧 English
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                English Language
              </div>
            </div>
            {language === 'en' && (
              <div style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: 'var(--gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--mahogany)',
                fontWeight: 700,
                fontSize: 14,
              }}>
                ✓
              </div>
            )}
          </button>

          {/* Tamil Option */}
          <button
            onClick={() => switchLanguage('ta')}
            style={{
              width: '100%',
              padding: '20px 24px',
              borderRadius: 12,
              border: language === 'ta' ? '2px solid var(--gold)' : '1px solid var(--line-light)',
              background: language === 'ta' ? 'rgba(244, 190, 66, 0.08)' : 'var(--ivory)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 240ms ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
                🇱🇰 தமிழ்
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                Tamil Language
              </div>
            </div>
            {language === 'ta' && (
              <div style={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                background: 'var(--gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--mahogany)',
                fontWeight: 700,
                fontSize: 14,
              }}>
                ✓
              </div>
            )}
          </button>
        </div>

        <div style={{ marginTop: 40, padding: '20px', background: 'var(--ivory)', borderRadius: 12, borderLeft: '4px solid var(--gold)' }}>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6 }}>
            Your language preference is saved automatically. The website will display in your selected language when you return.
          </p>
        </div>

        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            background: 'var(--crimson)',
            color: '#fff',
            border: 'none',
            borderRadius: 999,
            padding: '12px 26px',
            fontSize: 14.5,
            fontWeight: 600,
            textDecoration: 'none',
            cursor: 'pointer',
            marginTop: 32,
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
