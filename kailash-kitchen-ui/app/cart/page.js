'use client';
import Link from 'next/link';
import WhatsAppLink from '@/components/WhatsAppLink';

export default function Cart() {
  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Ordering</span>
      </div>
      <span className="eyebrow">Current prices by WhatsApp</span>
      <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>
        Contact us to order
      </h1>
      <div
        className="card"
        style={{ maxWidth: 680, marginTop: 20, padding: 28, gap: 16 }}
      >
        <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>
          We&apos;re updating our product prices. Message us on WhatsApp for
          today&apos;s prices and to place your order. We plan to publish the
          updated prices on the website in about a month.
        </p>
        <WhatsAppLink
          className="btn"
          style={{ background: '#1F6E43', alignSelf: 'flex-start' }}
          message="Hi KAILASH! Please share your current product prices and ordering details."
        >
          Ask for prices on WhatsApp
        </WhatsAppLink>
        <Link href="/shop" className="pill" style={{ alignSelf: 'flex-start' }}>
          Continue browsing spices
        </Link>
      </div>
    </div>
  );
}
