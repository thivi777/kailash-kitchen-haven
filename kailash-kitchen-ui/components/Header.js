'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import WhatsAppLink from './WhatsAppLink';
import { useLanguage, translations } from '@/context/LanguageContext';

const NAV_LINKS = [
  { href: '/', label: 'home' },
  { href: '/shop', label: 'shop' },
  { href: '/categories', label: 'categories', chevron: true },
  { href: '/recipes', label: 'recipes' },
  { href: '/about', label: 'about' },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const { language, switchLanguage, mounted } = useLanguage();
  const t = (key) => translations[language][key] || translations.en[key];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link className="logo" href="/">
              <img
                className="brand-logo-mark"
                src="/images/Gemini_Generated_Image_f9cf28f9cf28f9cf.png"
                alt=""
              />
              <span className="logo-text">
                <span>
                  <span className="logo-title">KAILASH - HOMEMADE PRODUCTS</span>
                </span>
                <span className="logo-tagline">Pure Taste... Healthy Life!</span>
              </span>
            </Link>
          </div>

          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              
              // Special handling for categories dropdown
              if (item.label === 'categories') {
                return (
                  <div key={item.href} style={{ position: 'relative' }}>
                    <button
                      onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: isActive ? 'var(--gold)' : 'var(--text-light)',
                        cursor: 'pointer',
                        fontSize: 15,
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 0',
                      }}
                    >
                      <span>{t(item.label)}</span>
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        aria-hidden="true"
                        style={{ transform: catDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    
                    {catDropdownOpen && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: 0,
                          marginTop: 8,
                          background: 'var(--mahogany)',
                          borderRadius: 8,
                          padding: '8px 0',
                          minWidth: '240px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                          zIndex: 1000,
                        }}
                      >
                        <Link
                          href="/categories"
                          onClick={() => setCatDropdownOpen(false)}
                          style={{
                            display: 'block',
                            padding: '10px 16px',
                            color: 'var(--text-light)',
                            textDecoration: 'none',
                            borderBottom: '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          View All Categories
                        </Link>
                        <div style={{ padding: '8px 16px', fontSize: 12, color: 'var(--text-light-muted)' }}>
                          Language:
                        </div>
                        <button
                          onClick={() => switchLanguage('en')}
                          style={{
                            width: '100%',
                            background: language === 'en' ? 'rgba(255,215,0,0.2)' : 'transparent',
                            border: 'none',
                            padding: '8px 16px',
                            color: 'var(--text-light)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: 13,
                            fontWeight: language === 'en' ? 600 : 400,
                          }}
                        >
                          🇬🇧 English
                        </button>
                        <button
                          onClick={() => switchLanguage('ta')}
                          style={{
                            width: '100%',
                            background: language === 'ta' ? 'rgba(255,215,0,0.2)' : 'transparent',
                            border: 'none',
                            padding: '8px 16px',
                            color: 'var(--text-light)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: 13,
                            fontWeight: language === 'ta' ? 600 : 400,
                          }}
                        >
                          🇱🇰 Tamil
                        </button>
                      </div>
                    )}
                  </div>
                );
              }
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                >
                  <span>{t(item.label)}</span>
                  {item.chevron && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="nav-icons">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                borderRight: '1px solid var(--line)',
                paddingRight: 12,
              }}
            >
              <button
                onClick={() => switchLanguage('en')}
                style={{
                  background: language === 'en' ? 'var(--gold)' : 'transparent',
                  color: language === 'en' ? 'var(--mahogany)' : 'var(--text-light)',
                  border: 'none',
                  padding: '6px 10px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => switchLanguage('ta')}
                style={{
                  background: language === 'ta' ? 'var(--gold)' : 'transparent',
                  color: language === 'ta' ? 'var(--mahogany)' : 'var(--text-light)',
                  border: 'none',
                  padding: '6px 10px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
                title="Tamil"
              >
                TA
              </button>
            </div>

            <Link
              href="/shop"
              className="nav-icon-btn"
              aria-label={t('search')}
              title={t('search')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>

            <Link
              href="/about"
              className="nav-icon-btn"
              aria-label={t('ourStory')}
              title={t('ourStory')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </Link>

            <WhatsAppLink
              className="btn-gold"
              style={{ padding: '9px 16px', fontSize: 13 }}
              message="Hi KAILASH! Please share your current product prices and ordering details."
            >
              {t('whatsapp')}
            </WhatsAppLink>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="backdrop"
          style={{ justifyContent: 'flex-start' }}
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="drawer drawer-left"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="drawer-head"
              style={{ background: 'var(--mahogany)', borderBottomColor: 'var(--line-dark)' }}
            >
              <span className="logo logo-drawer" style={{ fontSize: 17 }}>
                <img
                  className="brand-logo-mark"
                  src="/images/Gemini_Generated_Image_f9cf28f9cf28f9cf.png"
                  alt=""
                />
                <span className="logo-text">
                  <span>
                    <span className="logo-title">KAILASH - HOMEMADE PRODUCTS</span>
                  </span>
                    <span className="logo-tagline">Pure Taste... Healthy Life!</span>
                </span>
              </span>
              <button
                type="button"
                className="nav-icon-btn"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                ×
              </button>
            </div>
            <nav
              className="drawer-body"
              style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              aria-label="Mobile"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      textDecoration: 'none',
                      fontSize: 17,
                      fontWeight: isActive ? 700 : 500,
                      padding: '10px 14px',
                      borderRadius: 8,
                      color: isActive ? 'var(--gold)' : 'var(--text-light)',
                      background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                    }}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
              <div style={{ display: 'flex', gap: 8, margin: '12px 14px 0 14px' }}>
                <button
                  onClick={() => switchLanguage('en')}
                  style={{
                    background: language === 'en' ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                    color: language === 'en' ? 'var(--mahogany)' : 'var(--text-light)',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 600,
                    flex: 1,
                  }}
                >
                  English (EN)
                </button>
                <button
                  onClick={() => switchLanguage('ta')}
                  style={{
                    background: language === 'ta' ? 'var(--gold)' : 'rgba(255,255,255,0.1)',
                    color: language === 'ta' ? 'var(--mahogany)' : 'var(--text-light)',
                    border: 'none',
                    padding: '8px 12px',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 600,
                    flex: 1,
                  }}
                >
                  Tamil (TA)
                </button>
              </div>
              <WhatsAppLink
                className="btn-gold"
                style={{ marginTop: 12, width: '100%' }}
                message="Hi KAILASH! Please share your current product prices and ordering details."
              >
                {t('contact')}
              </WhatsAppLink>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
