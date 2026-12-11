'use client';
import Link from 'next/link';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { lookupOrder } from '@/lib/api';
import { fmt } from '@/lib/data';

function OrderLookupInner() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const [refInput, setRefInput] = useState(initialRef);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchOrder = async (refToFind) => {
    const clean = refToFind.trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const data = await lookupOrder(clean);
      setOrder(data.order);
    } catch (err) {
      setError(err.message || 'Order not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialRef) searchOrder(initialRef);
  }, [initialRef]);

  return (
    <div className="wrap">
      <div className="crumb">
        <Link href="/">Home</Link> / <span>Track Order</span>
      </div>
      <span className="eyebrow">KAILASH Orders</span>
      <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)' }}>Track your order</h1>
      <p className="sub">
        Enter the private order reference from your confirmation message to check packing and delivery status.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          searchOrder(refInput);
        }}
        style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 520, marginBottom: 28 }}
      >
        <input
          className="search-input"
          style={{ flex: 1, minWidth: 220, paddingLeft: 18 }}
          value={refInput}
          onChange={(e) => setRefInput(e.target.value)}
          placeholder="Order reference (e.g. KKH-...)"
          aria-label="Order reference"
          required
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Checking...' : 'Check Status'}
        </button>
      </form>

      {error && (
        <div className="card" style={{ padding: 20, maxWidth: 520, color: '#B3261E' }}>
          {error}
        </div>
      )}

      {order && (
        <div className="card" style={{ padding: 28, maxWidth: 640, gap: 14 }}>
          <div className="row">
            <div>
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                Order Reference
              </span>
              <h2 className="tabular" style={{ fontSize: 26 }}>
                {order.ref}
              </h2>
            </div>
            <span className="pill on" style={{ textTransform: 'capitalize' }}>
              {order.status}
            </span>
          </div>

          <div style={{ fontSize: 14, color: 'var(--muted)' }}>
            Delivery zone: <strong style={{ color: 'var(--ink)' }}>{order.zone}</strong>
          </div>

          <div
            style={{
              borderTop: '1px solid var(--line-light)',
              paddingTop: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {order.items?.map((item, idx) => (
              <div key={idx} className="row" style={{ fontSize: 14.5 }}>
                <span>
                  {item.name} ({item.size}) × {item.qty}
                </span>
                <strong className="tabular">{fmt(item.lineTotal)}</strong>
              </div>
            ))}
          </div>

          <div
            className="row"
            style={{
              borderTop: '1px solid var(--line-light)',
              paddingTop: 12,
              fontSize: 17,
            }}
          >
            <strong>Total</strong>
            <strong className="tabular">{fmt(order.total)}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="wrap">Loading order tracker...</div>}>
      <OrderLookupInner />
    </Suspense>
  );
}
