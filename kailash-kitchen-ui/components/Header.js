'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCart } from './CartProvider';
import BasketDrawer from './BasketDrawer';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/categories', label: 'Categories', chevron: true },
  { href: '/recipes', label: 'Recipes' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const { count, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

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
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#B3261E"
                aria-hidden="true"
              >
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66l.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
              </svg>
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
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'active' : ''}
                >
                  <span>{item.label}</span>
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
            <Link
              href="/shop"
              className="nav-icon-btn"
              aria-label="Search spices"
              title="Search spices"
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
              aria-label="About KAILASH"
              title="Our Story"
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

            <button
              type="button"
              className="nav-icon-btn"
              aria-label={`Open basket with ${count} items`}
              onClick={openDrawer}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span className="cart-count-pill" aria-live="polite">
                {count}
              </span>
            </button>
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
              <span className="logo" style={{ fontSize: 17 }}>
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
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/cart"
                className="btn-gold"
                style={{ marginTop: 12, width: '100%' }}
              >
                View Basket ({count})
              </Link>
            </nav>
          </div>
        </div>
      )}

      <BasketDrawer />
    </>
  );
}
