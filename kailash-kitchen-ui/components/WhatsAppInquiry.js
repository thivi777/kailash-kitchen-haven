'use client';
import { useState } from 'react';
import WhatsAppLink from './WhatsAppLink';
import { SIZES } from '@/lib/data';

export default function WhatsAppInquiry({ p }) {
  const [size, setSize] = useState('250g');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
          Select pack size
        </div>
        <div className="size-grid">
          {Object.keys(SIZES).map((s) => (
            <button
              key={s}
              type="button"
              className={'size-btn' + (s === size ? ' on' : '')}
              onClick={() => setSize(s)}
            >
              <strong className="tabular">{s}</strong>
              <small>{s === '250g' ? 'Popular' : 'Ask for price'}</small>
            </button>
          ))}
        </div>
      </div>

      <WhatsAppLink
        className="btn"
        style={{ background: '#1F6E43', width: '100%' }}
        message={`Hi KAILASH! Please share the current price for ${p.name} (${size}).`}
        aria-label={`Ask for ${p.name} ${size} price on WhatsApp`}
      >
        Ask price on WhatsApp
      </WhatsAppLink>
    </div>
  );
}
