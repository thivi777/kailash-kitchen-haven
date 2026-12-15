'use client';
import Link from 'next/link';
import { useState } from 'react';
import WhatsAppLink from './WhatsAppLink';
import SpiceArt from './SpiceArt';
import { SIZES } from '@/lib/data';

export default function ProductCard({ p }) {
  const [size, setSize] = useState('250g');

  return (
    <article className="spice-card">
      <Link className="spice-card-img" href={`/product/${p.id}`} aria-label={p.name}>
        <SpiceArt p={p} variant="dark" />
      </Link>

      <div>
        <Link className="spice-card-title" href={`/product/${p.id}`}>
          {p.name}
        </Link>
        <div className="spice-card-rating">
          <span className="star" aria-hidden="true">★</span>
          <span className="tabular">
            {p.rating} ({p.reviews})
          </span>
        </div>
      </div>

      <div className="spice-card-foot">
        <select
          className="weight-select"
          value={size}
          aria-label={`Select pack weight for ${p.name}`}
          onChange={(e) => setSize(e.target.value)}
        >
          {Object.keys(SIZES).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <WhatsAppLink
          className="spice-contact-btn"
          message={`Hi KAILASH! Please share the current price for ${p.name} (${size}).`}
          aria-label={`Ask for ${p.name} ${size} price on WhatsApp`}
        >
          Ask price on WhatsApp
        </WhatsAppLink>
      </div>
    </article>
  );
}
