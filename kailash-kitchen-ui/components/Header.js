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
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { language, switchLanguage, mounted } = useLanguage();
  const t = (key) => {
    if (!mounted) return translations.en[key] || '';
    return translations[language]?.[key] || translations.en[key] || '';
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setCatDropdownOpen(false);
        setLangDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="nav-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="nav-icon-btn menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              ☰
            </button>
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
                          maxHeight: '400px',
                          overflow: 'auto',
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
                          }}
                        >
                          {t('categories-heading')}
                        </Link>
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

            {/* Language Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-light-muted)',
                  cursor: 'pointer',
                  fontSize: 15,
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 0',
                  transition: 'color 140ms ease',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--gold)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-light-muted)')}
              >
                <span>{t('language')}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden="true"
                  style={{ transform: langDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              
              {langDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: 8,
                    background: 'var(--mahogany)',
                    borderRadius: 8,
                    padding: '8px 0',
                    minWidth: '180px',
                    maxHeight: '300px',
                    overflow: 'auto',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    zIndex: 1000,
                  }}
                >
                  <button
                    onClick={() => {
                      switchLanguage('en');
                      setLangDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      color: 'var(--text-light)',
                      background: language === 'en' ? 'rgba(244, 190, 66, 0.15)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: 14,
                      fontWeight: language === 'en' ? 600 : 400,
                      transition: 'background 140ms ease',
                    }}
                    onMouseEnter={(e) => {
                      if (language !== 'en') e.target.style.background = 'rgba(255,255,255,0.08)';
                    }}
                    onMouseLeave={(e) => {
                      if (language !== 'en') e.target.style.background = 'transparent';
                    }}
                  >
                    <span>English</span>
                    {language === 'en' && <span style={{ color: 'var(--gold)', fontWeight: 700 }}>✓</span>}
                  </button>
                  <button
                    onClick={() => {
                      switchLanguage('ta');
                      setLangDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 16px',
                      color: 'var(--text-light)',
                      background: language === 'ta' ? 'rgba(244, 190, 66, 0.15)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: 14,
                      fontWeight: language === 'ta' ? 600 : 400,
                      transition: 'background 140ms ease',
                    }}
                    onMouseEnter={(e) => {
                      if (language !== 'ta') e.target.style.background = 'rgba(255,255,255,0.08)';
                    }}
                    onMouseLeave={(e) => {
                      if (language !== 'ta') e.target.style.background = 'transparent';
                    }}
                  >
                    <span>Tamil</span>
                    {language === 'ta' && <span style={{ color: 'var(--gold)', fontWeight: 700 }}>✓</span>}
                  </button>
                </div>
              )}
            </div>
          </nav>

          <div className="nav-icons">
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

              {/* Mobile Language Selector */}
              <div style={{ marginTop: 12, padding: '0 14px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-light-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Language
                </div>
                <button
                  onClick={() => {
                    switchLanguage('en');
                    setMobileOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    marginBottom: 6,
                    color: 'var(--text-light)',
                    background: language === 'en' ? 'rgba(244, 190, 66, 0.15)' : 'rgba(255,255,255,0.08)',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 15,
                    fontWeight: language === 'en' ? 600 : 400,
                  }}
                >
                  <span>English</span>
                  {language === 'en' && <span style={{ color: 'var(--gold)' }}>✓</span>}
                </button>
                <button
                  onClick={() => {
                    switchLanguage('ta');
                    setMobileOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    color: 'var(--text-light)',
                    background: language === 'ta' ? 'rgba(244, 190, 66, 0.15)' : 'rgba(255,255,255,0.08)',
                    border: 'none',
                    borderRadius: 6,
                    cursor: 'pointer',
                    fontSize: 15,
                    fontWeight: language === 'ta' ? 600 : 400,
                  }}
                >
                  <span>Tamil</span>
                  {language === 'ta' && <span style={{ color: 'var(--gold)' }}>✓</span>}
                </button>
              </div>

              <WhatsAppLink
                className="btn-gold"
                style={{ marginTop: 12, width: 'calc(100% - 28px)', margin: '12px 14px 0 14px' }}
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
