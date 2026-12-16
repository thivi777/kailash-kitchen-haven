 'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import BestSellersGrid from '@/components/BestSellersGrid';
import Newsletter from '@/components/Newsletter';
import SpiceArt from '@/components/SpiceArt';
import { CATS, PRODUCTS } from '@/lib/data';

const TRUST_STRIP = [
  [
    <svg key="leaf" width="24" height="24" viewBox="0 0 24 24" fill="none"     stroke="#781A18" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>,
    'Farm Sourced',
    'Directly from trusted farms',
  ],
  [
    <svg key="lab" width="24" height="24" viewBox="0 0 24 24" fill="none"     stroke="#781A18" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>,
    'Lab Tested',
    'For purity & safety',
  ],
  [
    <svg key="aroma" width="24" height="24" viewBox="0 0 24 24" fill="none"     stroke="#781A18" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11h16a1 1 0 0 1 1 1 8 8 0 0 1-8 8h-2a8 8 0 0 1-8-8 1 1 0 0 1 1-1Z" /><path d="m14 11 4-6" /></svg>,
    'Rich in Aroma',
    'Natural oils & bold flavor',
  ],
  [
    <svg key="fast" width="24" height="24" viewBox="0 0 24 24" fill="none"     stroke="#781A18" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>,
    'Fast Delivery',
    'Fresh spices at your door',
  ],
];

const HERO_SLIDES = [
  '/images/Coffee_powder_in_ceramic_bowl_7c9bd68a.jpg',
  '/images/Pickle_jar_with_spices_6b8e3ae6.jpg',
  '/images/Curry_powder_and_spices_2cbbe054.jpg',
  '/images/Turmeric_powder_in_ceramic_bowl_7d74480d.jpg',
  '/images/Chilli_powder_in_bowl_59384765.jpg',
  '/images/Sukku_coffee_powder_and_ingredients_d8481a07.jpg',
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const wheelLocked = useRef(false);
  const touchStartX = useRef(null);
  // Force rebuild

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const goToPreviousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? HERO_SLIDES.length - 1 : current - 1
    );
  };

  const goToNextSlide = () => {
    setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
  };

  const handleHeroWheel = (event) => {
    if (wheelLocked.current || Math.abs(event.deltaY) < 20) return;
    wheelLocked.current = true;
    if (event.deltaY > 0) goToNextSlide();
    else goToPreviousSlide();
    window.setTimeout(() => {
      wheelLocked.current = false;
    }, 900);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const distance = touchStartX.current - endX;
    if (Math.abs(distance) > 45) {
      if (distance > 0) goToNextSlide();
      else goToPreviousSlide();
    }
    touchStartX.current = null;
  };

  return (
    <>
      {/* 1. Dark Mahogany Hero */}
      <section
        className="hero-dark"
        onWheel={handleHeroWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-slides" aria-hidden="true">
          {HERO_SLIDES.map((image, index) => (
            <div
              key={image}
              className={`hero-bg${index === activeSlide ? ' active' : ''}`}
              style={{
                backgroundImage: `url(${image})`,
                transform: `translateX(${(index - activeSlide) * 100}%)`,
              }}
            />
          ))}
        </div>
        <div className="hero-scrim" aria-hidden="true" />
        <div
          key={activeSlide}
          className="hero-carousel-progress"
          aria-hidden="true"
        />
        <div className="hero-content">
          <img
            className="hero-brand-logo"
            src="/images/Gemini_Generated_Image_f9cf28f9cf28f9cf.png"
            alt="KAILASH - HOMEMADE PRODUCTS"
          />
          <span className="hero-eyebrow">SWEETS • PICKLES • POWDERS • COFFEE • SPICES</span>
          <h1 className="hero-title">
            Authentic Spices <br />
            for a <span className="gold">Richer,</span> <br />
            <span className="gold">Healthier Life</span>
          </h1>
          <p className="hero-sub">
            Sourced from the finest farms, naturally processed, and delivered
            fresh to your kitchen.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn-gold">
              Shop Spices →
            </Link>
            <Link href="/categories" className="btn-outline-light">
              Explore Categories
            </Link>
          </div>

          <div className="hero-badges">
            <div className="hero-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FBF7F0" strokeWidth="1.6"><path d="M12 22V10" /><path d="M12 14c-4 0-6-3-6-7 4 0 6 3 6 7Z" /><path d="M12 10c4 0 6-3 6-7-4 0-6 3-6 7Z" /></svg>
              <span>100%<br />Natural</span>
            </div>
            <div className="hero-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FBF7F0" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="m5 5 14 14" /></svg>
              <span>No<br />Preservatives</span>
            </div>
            <div className="hero-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FBF7F0" strokeWidth="1.6"><rect x="1" y="6" width="14" height="11" rx="2" /><path d="M15 10h4l3 3v4h-7" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="19" r="2" /></svg>
              <span>Fresh<br />&amp; Hygienic</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore Our Product Collection (Cream, All Products Grid) - MOVED TO FRONT */}
      <section className="section-cream">
        <div className="container">
          <div className="section-head-center">
            <h2>
              Explore Our <span className="accent-crimson">Product Collection</span>
            </h2>
            <p>A wide range of pure and aromatic powders, coffee, pickles & spices for every kitchen.</p>
          </div>

          <div className="collection-grid">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="collection-card"
              >
                <div className="collection-thumb">
                  <SpiceArt p={p} variant="light" />
                </div>
                <span className="collection-label">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* 3. Best Sellers (Dark Mahogany, 4 Cards) */}
      <section className="section-mahogany">
        <div className="container">
          <div className="row" style={{ marginBottom: 28, alignItems: 'flex-end' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 36px)' }}>
                Best <span className="accent-gold">Sellers</span>
              </h2>
              <p style={{ margin: '6px 0 0', color: 'var(--text-light-muted)', fontSize: 14.5 }}>
                Our most loved, kitchen-essential spices.
              </p>
            </div>
            <Link
              href="/shop"
              style={{
                color: 'var(--text-light)',
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              View All Products →
            </Link>
          </div>

          <BestSellersGrid initialProducts={PRODUCTS.slice(0, 4)} />
        </div>
      </section>

      {/* 4. Our Story — From Farm to Your Kitchen */}
      <section className="section-cream">
        <div className="container">
          <div className="story-grid">
            <div>
              <span className="story-eyebrow">OUR STORY</span>
              <h2 className="story-title">
                Homemade <span className="accent-crimson">in our</span> <br />
                kitchen, <span className="accent-crimson">for yours</span>
              </h2>
              <p className="story-copy">
                Every masala is ground and packed in small batches at home,
                keeping the natural aroma, vibrant colour, and authentic taste
                intact for your everyday cooking.
              </p>
              <Link href="/about" className="btn-crimson">
                Learn More →
              </Link>
            </div>

            <div className="story-photo-wrap">
              <img
                src="/images/farm-harvest.jpg"
                alt="Sri Lankan spice garden harvest in Matale"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-Column Trust Strip */}
      <section className="trust-strip" aria-label="KAILASH quality promises">
        <div className="container">
          <div className="trust-strip-grid">
            {TRUST_STRIP.map(([icon, title, desc]) => (
              <div key={title} className="trust-strip-item">
                <span aria-hidden="true">{icon}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Deep Forest Green Recipes & Cooking Ideas Banner */}
      <section className="recipes-banner">
        <div
          className="recipes-banner-bg"
          style={{ backgroundImage: 'url(/images/Masala_coffee_powder_in_bowl_28a00888.jpg)' }}
          aria-hidden="true"
        />
        <div className="recipes-banner-scrim" aria-hidden="true" />
        <div className="recipes-banner-content">
          <h2>
            Recipes &amp; <span className="accent-gold">Cooking Ideas</span>
          </h2>
          <p>
            Discover delicious recipes, kitchen tips, and new ways to use your
            favorite spices.
          </p>
          <Link href="/recipes" className="btn-cream">
            Explore Recipes →
          </Link>
        </div>
      </section>

      {/* 7. Newsletter Strip */}
      <Newsletter />
    </>
  );
}
