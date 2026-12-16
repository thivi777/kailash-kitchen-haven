import './globals.css';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import Link from 'next/link';
import { LanguageProvider } from '@/context/LanguageContext';

const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--f-display',
});
const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--f-body',
});

export const metadata = {
  title: 'KAILASH - HOMEMADE PRODUCTS',
  description:
    'KAILASH - HOMEMADE PRODUCTS | Pure Taste... Healthy Life! Sweets, pickles, powders, coffee and spices.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <LanguageProvider>
          <CartProvider>
            <Header />
            <main>{children}</main>
          <footer className="site-footer">
            <div className="container">
              <div className="footer-grid">
                <div>
                  <Link href="/" className="logo" style={{ marginBottom: 12 }}>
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
                  <p
                    style={{
                      margin: '12px 0 0',
                      fontSize: 13.5,
                      color: 'var(--text-light-muted)',
                      maxWidth: '32ch',
                      lineHeight: 1.6,
                    }}
                  >
                    KAILASH - HOMEMADE PRODUCTS. Pure Taste... Healthy Life!
                    Sweets, pickles, powders, coffee and spices.
                  </p>
                </div>

                <div className="footer-col">
                  <h4>Quick Links</h4>
                  <div className="footer-links">
                    <Link href="/">Home</Link>
                    <Link href="/shop">Shop</Link>
                    <Link href="/categories">Categories</Link>
                    <Link href="/recipes">Recipes</Link>
                    <Link href="/about">About</Link>
                  </div>
                </div>

                <div className="footer-col">
                  <h4>Customer Support</h4>
                  <div className="footer-links">
                    <Link href="/orders">Track Order</Link>
                    <Link href="/about#process">FAQ</Link>
                    <Link href="/about#process">Shipping &amp; Delivery</Link>
                  </div>
                </div>

                <div className="footer-col">
                  <h4>Follow Us</h4>
                  <div className="social-row">
                    <a href="https://www.instagram.com/kailashkitchenauthenticpowder" className="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                      </svg>
                    </a>
                    <a href="https://www.facebook.com/profile.php?id=61597017256553" className="social-icon" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
                    <a href="#follow-yt" className="social-icon" aria-label="YouTube">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
                      </svg>
                    </a>
                    <a href="#follow-pi" className="social-icon" aria-label="Pinterest">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M8 20l4-9m-1 5c2.5 1 5.5-.5 5.5-4a4.5 4.5 0 1 0-9 0c0 1.5.7 2.8 1.8 3.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div
                style={{
                  marginTop: 32,
                  paddingTop: 18,
                  borderTop: '1px solid var(--line-dark)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                  fontSize: 12.5,
                  color: 'var(--text-light-muted)',
                }}
              >
                <span>© {new Date().getFullYear()} KAILASH - HOMEMADE PRODUCTS</span>
                <span>Pure Taste... Healthy Life!</span>
              </div>
            </div>
          </footer>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
