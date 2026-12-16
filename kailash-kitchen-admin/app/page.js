'use client';
import { useCallback, useEffect, useState } from 'react';
import {
  API_BASE,
  addStaffUser,
  changePassword,
  createProduct,
  deleteProduct,
  fmt,
  getAlerts,
  getDiagnostics,
  getMe,
  getOrders,
  getOverview,
  getProducts,
  getSubscribers,
  getToken,
  getUsers,
  loginAdmin,
  markAlertRead,
  markAllAlertsRead,
  removeStaffUser,
  saveSettings,
  setToken,
  updateOrderStatus,
  updateProduct,
} from '@/lib/adminApi';

const STATUS_OPTIONS = ['pending', 'packing', 'dispatched', 'delivered', 'cancelled'];
const STOREFRONT_URL =
  process.env.NEXT_PUBLIC_STOREFRONT_URL || 'http://localhost:3000';
const CATS = [
  'Coffee Powder Collection',
  'Spice Collection',
  'Traditional Powder Collection',
  'Traditional Homemade Specialities',
  'Pickle Collection',
];

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {}
}

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginNotice, setLoginNotice] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState('orders');
  const [stats, setStats] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [teamUsers, setTeamUsers] = useState([]);
  const [diag, setDiag] = useState(null);
  const [orderFilter, setOrderFilter] = useState('all');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  // Settings form
  const [waNumber, setWaNumber] = useState('');
  const [waCloudReady, setWaCloudReady] = useState(false);
  const [freeThreshold, setFreeThreshold] = useState('3500');

  // Team & Password forms
  const [staffForm, setStaffForm] = useState({ name: '', username: '', password: '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  // New Product form
  const [newProd, setNewProd] = useState({
    name: '',
    cat: 'Spice Collection',
    origin: 'Home Kitchen',
    price: '',
    heat: 2,
    batch: '',
    flavorNote: '',
    description: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({});

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setCheckingSession(false);
      return;
    }
    getMe()
      .then((res) => setUser(res.user))
      .catch(() => setToken(''))
      .finally(() => setCheckingSession(false));
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const loadAll = useCallback(async () => {
    if (!user) return;
    try {
      setError('');
      const requests = [
        getOverview(),
        getOrders(),
        getProducts(),
        getSubscribers(),
        getDiagnostics(),
      ];
      if (user.role === 'owner') requests.push(getUsers());

      const [ov, ord, prod, sub, dg, usr] = await Promise.all(requests);
      setStats(ov.stats);
      setAlerts(ov.alerts || []);
      setWaNumber(ov.settings?.whatsappNumber || '');
      setWaCloudReady(Boolean(ov.settings?.whatsappCloudConfigured));
      setFreeThreshold(String(ov.settings?.freeDeliveryThreshold ?? 3500));
      setOrders(ord.orders || []);
      setProducts(prod.products || []);
      setSubscribers(sub.subscribers || []);
      setDiag(dg);
      if (usr?.users) setTeamUsers(usr.users);
    } catch (err) {
      if (err.status === 401) {
        setUser(null);
      } else {
        setError(err.message || `Cannot connect to backend (${API_BASE})`);
      }
    }
  }, [user]);

  useEffect(() => {
    if (user) loadAll();
  }, [user, loadAll]);

  // Poll every 5 seconds for live new order alerts
  useEffect(() => {
    if (!user) return;
    const timer = setInterval(async () => {
      try {
        const res = await getAlerts();
        setAlerts((prev) => {
          const prevUnread = prev.filter((a) => !a.read).length;
          if ((res.unreadCount || 0) > prevUnread) {
            playBeep();
            loadAll();
          }
          return res.alerts || prev;
        });
      } catch (err) {
        if (err.status === 401) setUser(null);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [user, loadAll]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loggingIn) return;
    setLoggingIn(true);
    setLoginError('');
    setLoginNotice('');
    try {
      const signedInUser = await loginAdmin(usernameInput, passwordInput);
      setUser(signedInUser);
      setPasswordInput('');
    } catch (err) {
      setLoginError(err.message || 'Invalid username or password.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await createProduct({
        ...newProd,
        price: Number(newProd.price),
        heat: Number(newProd.heat),
      });
      setNewProd({
        name: '',
        cat: 'Spice Collection',
        origin: 'Home Kitchen',
        price: '',
        heat: 2,
        batch: '',
        flavorNote: '',
        description: '',
      });
      showToast('New product added to store!');
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveEdit = async (id) => {
    try {
      await updateProduct(id, {
        name: editDraft.name,
        price: Number(editDraft.price),
        origin: editDraft.origin,
        batch: editDraft.batch,
        heat: Number(editDraft.heat),
        flavorNote: editDraft.flavorNote,
      });
      setEditingId(null);
      showToast('Product updated!');
      loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  if (checkingSession) {
    return (
      <div className="wrap" style={{ maxWidth: 440, paddingTop: 80, textAlign: 'center' }}>
        Verifying admin session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="wrap" style={{ maxWidth: 440, paddingTop: 72 }}>
        <div className="card" style={{ padding: 28 }}>
          <div className="logo-pill" style={{ border: '1px solid var(--line)', marginBottom: 16 }}>
            <span>
              KAILASH - HOMEMADE PRODUCTS
              <small>Pure Taste... Healthy Life!</small>
            </span>
            <small>Private Owner &amp; Staff Portal</small>
          </div>
          <h1 style={{ fontSize: 26, marginBottom: 8 }}>Admin Sign In</h1>
          <p style={{ margin: '0 0 18px', color: 'var(--muted)' }}>
            Restricted to the website owner and authorized staff added by the owner.
          </p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="text"
              className="input"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Username (e.g. owner)"
              aria-label="Username"
              required
            />
            <input
              type="password"
              className="input"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Password"
              aria-label="Password"
              required
            />
            {loginNotice && (
              <span style={{ color: '#2F6B3B', fontSize: 13 }}>{loginNotice}</span>
            )}
            {loginError && <span style={{ color: '#B3261E', fontSize: 13 }}>{loginError}</span>}
            <button type="submit" className="btn" style={{ justifyContent: 'center' }} disabled={loggingIn}>
              {loggingIn ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const unreadAlerts = alerts.filter((a) => !a.read);
  const filteredOrders =
    orderFilter === 'all'
      ? orders
      : orders.filter((o) => o.status === orderFilter);

  return (
    <>
      <header className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="logo-pill">
            <span>
              KAILASH - HOMEMADE PRODUCTS
              <small>Pure Taste... Healthy Life!</small>
            </span>
            <small>Admin Portal</small>
          </div>
          <span style={{ fontSize: 13, opacity: 0.9 }}>
            Signed in as <strong>{user.name}</strong> ({user.role}) ·{' '}
            <span>{diag?.database?.mode || 'connected'}</span>
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a
            href={STOREFRONT_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold"
            style={{ padding: '8px 14px', fontSize: 13 }}
          >
            View Storefront ↗
          </a>
          <button
            type="button"
            className="btn btn-outline"
            style={{ padding: '8px 14px', fontSize: 13 }}
            onClick={() => {
              setToken('');
              setUser(null);
            }}
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="wrap">
        {toast && (
          <div
            className="card"
            style={{
              background: '#EEF8F0',
              borderColor: '#2F6B3B',
              color: '#1D4D27',
              marginBottom: 16,
              padding: '10px 16px',
              fontWeight: 600,
            }}
          >
            ✓ {toast}
          </div>
        )}

        {error && (
          <div
            className="card"
            style={{
              background: '#FFF4F3',
              borderColor: '#B3261E',
              color: '#B3261E',
              marginBottom: 16,
            }}
          >
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Live Unread Order Alerts */}
        {unreadAlerts.length > 0 && (
          <div className="alert-banner">
            <div className="row" style={{ marginBottom: 10 }}>
              <strong style={{ fontSize: 16 }}>
                🔔 {unreadAlerts.length} New Order Alert{unreadAlerts.length > 1 ? 's' : ''}
              </strong>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '6px 12px', fontSize: 12.5 }}
                onClick={async () => {
                  await markAllAlertsRead();
                  loadAll();
                }}
              >
                Mark All Read
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {unreadAlerts.slice(0, 5).map((a) => (
                <div
                  key={a.id}
                  className="row"
                  style={{
                    background: '#fff',
                    padding: '10px 12px',
                    borderRadius: 8,
                    border: '1px solid #F0D48A',
                  }}
                >
                  <div>
                    <strong>{a.title}</strong>
                    <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{a.message}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline"
                    style={{ padding: '6px 12px', fontSize: 12.5 }}
                    onClick={async () => {
                      await markAlertRead(a.id);
                      loadAll();
                    }}
                  >
                    Dismiss
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Overview KPIs */}
        {stats && (
          <div className="grid-4">
            <div className="card">
              <small style={{ color: 'var(--muted)' }}>Total Revenue</small>
              <h2 className="tabular" style={{ marginTop: 6 }}>{fmt(stats.totalRevenue)}</h2>
            </div>
            <div className="card">
              <small style={{ color: 'var(--muted)' }}>Orders</small>
              <h2 className="tabular" style={{ marginTop: 6 }}>
                {stats.ordersCount}{' '}
                <small style={{ fontSize: 13, color: '#B3261E' }}>
                  ({stats.pendingOrders} pending)
                </small>
              </h2>
            </div>
            <div className="card">
              <small style={{ color: 'var(--muted)' }}>Catalog Products</small>
              <h2 className="tabular" style={{ marginTop: 6 }}>
                {stats.productsCount}{' '}
                <small style={{ fontSize: 13, color: 'var(--muted)' }}>
                  ({stats.outOfStockCount} out of stock)
                </small>
              </h2>
            </div>
            <div className="card">
              <small style={{ color: 'var(--muted)' }}>Newsletter Subscribers</small>
              <h2 className="tabular" style={{ marginTop: 6 }}>{stats.subscribersCount}</h2>
            </div>
          </div>
        )}

        <div className="tabs">
          <button
            type="button"
            className={'tab' + (tab === 'orders' ? ' on' : '')}
            onClick={() => setTab('orders')}
          >
            Orders ({orders.length})
          </button>
          <button
            type="button"
            className={'tab' + (tab === 'products' ? ' on' : '')}
            onClick={() => setTab('products')}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            className={'tab' + (tab === 'settings' ? ' on' : '')}
            onClick={() => setTab('settings')}
          >
            WhatsApp &amp; Store Settings
          </button>
          <button
            type="button"
            className={'tab' + (tab === 'team' ? ' on' : '')}
            onClick={() => setTab('team')}
          >
            Team &amp; Security
          </button>
          <button
            type="button"
            className={'tab' + (tab === 'diagnostics' ? ' on' : '')}
            onClick={() => setTab('diagnostics')}
          >
            System Health &amp; Logs
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {tab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="row">
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['all', ...STATUS_OPTIONS].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={'tab' + (orderFilter === st ? ' on' : '')}
                    style={{ padding: '6px 14px', fontSize: 13, textTransform: 'capitalize' }}
                    onClick={() => setOrderFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <button type="button" className="btn btn-outline" onClick={loadAll}>
                Refresh
              </button>
            </div>

            {!filteredOrders.length ? (
              <div className="card">No orders in this filter yet.</div>
            ) : (
              filteredOrders.map((ord) => (
                <div key={ord.ref} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="row">
                    <div>
                      <strong className="tabular" style={{ fontSize: 18 }}>
                        {ord.ref}
                      </strong>{' '}
                      <span className="badge" style={{ background: '#F4EBDD', marginLeft: 8 }}>
                        {ord.paymentMethod}
                      </span>
                      <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>
                        {ord.customer?.name} · {ord.customer?.phone} · {ord.customer?.address} ({ord.zone})
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong className="tabular" style={{ fontSize: 17 }}>
                        {fmt(ord.total)}
                      </strong>
                      <select
                        className="select"
                        style={{ width: 140 }}
                        value={ord.status}
                        aria-label={`Status for ${ord.ref}`}
                        onChange={async (e) => {
                          await updateOrderStatus(ord.ref, e.target.value);
                          showToast(`Order ${ord.ref} marked ${e.target.value}`);
                          loadAll();
                        }}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {ord.customerWhatsappUrl && (
                        <a
                          href={ord.customerWhatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-wa"
                          style={{ padding: '8px 14px', fontSize: 13 }}
                        >
                          WhatsApp Customer →
                        </a>
                      )}
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid var(--line)', paddingTop: 10, fontSize: 13.5 }}>
                    {ord.items?.map((it, idx) => (
                      <div key={idx} className="row">
                        <span>
                          {it.name} ({it.size}) × {it.qty}
                        </span>
                        <span className="tabular">{fmt(it.lineTotal)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {tab === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <form className="card" onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: 20 }}>+ Add New Homemade Masala / Product</h2>
              <div className="grid-4">
                <input
                  className="input"
                  required
                  placeholder="Product name (e.g. Roasted Curry Powder)"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                />
                <select
                  className="select"
                  value={newProd.cat}
                  onChange={(e) => setNewProd({ ...newProd, cat: e.target.value })}
                >
                  {CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  className="input"
                  required
                  type="number"
                  min="1"
                  placeholder="250g Price (Rs.)"
                  value={newProd.price}
                  onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Origin / Batch (e.g. Home Kitchen)"
                  value={newProd.origin}
                  onChange={(e) => setNewProd({ ...newProd, origin: e.target.value })}
                />
              </div>
              <div className="grid-4">
                <input
                  className="input"
                  placeholder="Short flavor note"
                  value={newProd.flavorNote}
                  onChange={(e) => setNewProd({ ...newProd, flavorNote: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Batch code (e.g. KKH-26-01)"
                  value={newProd.batch}
                  onChange={(e) => setNewProd({ ...newProd, batch: e.target.value })}
                />
                <select
                  className="select"
                  value={newProd.heat}
                  onChange={(e) => setNewProd({ ...newProd, heat: Number(e.target.value) })}
                >
                  <option value={1}>Heat 1 (Mild)</option>
                  <option value={2}>Heat 2 (Gentle)</option>
                  <option value={3}>Heat 3 (Medium)</option>
                  <option value={4}>Heat 4 (Hot)</option>
                  <option value={5}>Heat 5 (Fiery)</option>
                </select>
                <button type="submit" className="btn" style={{ justifyContent: 'center' }}>
                  Add Product
                </button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {products.map((p) => {
                const isEditing = editingId === p.id;
                return (
                  <div key={p.id} className="card">
                    {isEditing ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div className="grid-4">
                          <input
                            className="input"
                            value={editDraft.name}
                            onChange={(e) => setEditDraft({ ...editDraft, name: e.target.value })}
                          />
                          <input
                            className="input"
                            type="number"
                            value={editDraft.price}
                            onChange={(e) => setEditDraft({ ...editDraft, price: e.target.value })}
                          />
                          <input
                            className="input"
                            value={editDraft.origin}
                            onChange={(e) => setEditDraft({ ...editDraft, origin: e.target.value })}
                          />
                          <input
                            className="input"
                            value={editDraft.batch}
                            onChange={(e) => setEditDraft({ ...editDraft, batch: e.target.value })}
                          />
                        </div>
                        <input
                          className="input"
                          value={editDraft.flavorNote}
                          onChange={(e) => setEditDraft({ ...editDraft, flavorNote: e.target.value })}
                        />
                        <div style={{ display: 'flex', gap: 8 }}>
                          <button type="button" className="btn" onClick={() => handleSaveEdit(p.id)}>
                            Save Changes
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="row">
                        <div>
                          <strong style={{ fontSize: 16.5 }}>{p.name}</strong>{' '}
                          <span
                            className="badge"
                            style={{
                              background: p.inStock === false ? '#FDECEC' : '#EBF7EE',
                              color: p.inStock === false ? '#B3261E' : '#2F6B3B',
                              marginLeft: 6,
                            }}
                          >
                            {p.inStock === false ? 'Out of Stock' : 'In Stock'}
                          </span>
                          <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>
                            {p.cat} · {p.origin} · Batch {p.batch} · Heat {p.heat}/5
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                          <strong className="tabular" style={{ fontSize: 16 }}>
                            {fmt(p.price)} / 250g
                          </strong>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '7px 12px', fontSize: 13 }}
                            onClick={() => {
                              setEditingId(p.id);
                              setEditDraft({
                                name: p.name,
                                price: p.price,
                                origin: p.origin,
                                batch: p.batch,
                                heat: p.heat,
                                flavorNote: p.flavorNote,
                              });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '7px 12px', fontSize: 13 }}
                            onClick={async () => {
                              await updateProduct(p.id, { inStock: p.inStock === false });
                              showToast(`${p.name} stock updated`);
                              loadAll();
                            }}
                          >
                            {p.inStock === false ? 'Mark In Stock' : 'Mark Out of Stock'}
                          </button>
                          <button
                            type="button"
                            className="btn"
                            style={{ padding: '7px 12px', fontSize: 13, background: '#B3261E' }}
                            onClick={async () => {
                              await deleteProduct(p.id);
                              showToast(`Deleted ${p.name}`);
                              loadAll();
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: WHATSAPP & STORE SETTINGS */}
        {tab === 'settings' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            <form
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await saveSettings({
                    whatsappNumber: waNumber,
                    freeDeliveryThreshold: Number(freeThreshold),
                  });
                  showToast('WhatsApp & delivery settings saved!');
                  loadAll();
                } catch (err) {
                  setError(err.message);
                }
              }}
            >
              <h2 style={{ fontSize: 20 }}>WhatsApp Order Alerts &amp; Delivery</h2>
              <div
                style={{
                  padding: '8px 12px',
                  borderRadius: 8,
                  fontSize: 12.5,
                  background: waCloudReady ? '#EBF7EE' : '#FFF6DC',
                  color: waCloudReady ? '#2F6B3B' : '#7A5400',
                }}
              >
                {waCloudReady
                  ? '● Automatic WhatsApp Cloud API is configured on the backend.'
                  : 'Manual wa.me link mode — to send automatic confirmations, add WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, and WHATSAPP_TEMPLATE_NAME in kailash-kitchen-backend/.env.'}
              </div>
              <label>
                <small style={{ fontWeight: 600 }}>Store WhatsApp Number (with country code, e.g. 94771234567)</small>
                <input
                  className="input"
                  style={{ marginTop: 6 }}
                  value={waNumber}
                  onChange={(e) => setWaNumber(e.target.value)}
                  disabled={user.role !== 'owner'}
                  required
                />
              </label>
              <label>
                <small style={{ fontWeight: 600 }}>Free Delivery Threshold (Rs.)</small>
                <input
                  className="input"
                  type="number"
                  style={{ marginTop: 6 }}
                  value={freeThreshold}
                  onChange={(e) => setFreeThreshold(e.target.value)}
                  disabled={user.role !== 'owner'}
                  required
                />
              </label>
              {user.role === 'owner' ? (
                <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
                  Save Settings
                </button>
              ) : (
                <small style={{ color: 'var(--muted)' }}>
                  Only the Store Owner can modify store-wide WhatsApp &amp; delivery settings.
                </small>
              )}
            </form>

            <div className="card">
              <h2 style={{ fontSize: 20, marginBottom: 12 }}>
                Newsletter Subscribers ({subscribers.length})
              </h2>
              {!subscribers.length ? (
                <p style={{ color: 'var(--muted)', margin: 0 }}>No newsletter subscribers yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {subscribers.map((s) => (
                    <div key={s.email} className="row" style={{ fontSize: 13.5 }}>
                      <span>{s.email}</span>
                      <small style={{ color: 'var(--muted)' }}>
                        {new Date(s.subscribedAt).toLocaleDateString()}
                      </small>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: TEAM & SECURITY */}
        {tab === 'team' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
            {user.role === 'owner' && (
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <h2 style={{ fontSize: 20 }}>Authorized Staff Access (Owner Only)</h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)' }}>
                  Add a trusted person to help manage orders and products. They can sign in with their own username &amp; password.
                </p>

                <form
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                  onSubmit={async (e) => {
                    e.preventDefault();
                    try {
                      await addStaffUser(staffForm);
                      setStaffForm({ name: '', username: '', password: '' });
                      showToast('Staff access added!');
                      loadAll();
                    } catch (err) {
                      setError(err.message);
                    }
                  }}
                >
                  <input
                    className="input"
                    required
                    placeholder="Person's name (e.g. Kavindi)"
                    value={staffForm.name}
                    onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  />
                  <input
                    className="input"
                    required
                    placeholder="Username (lowercase, e.g. kavindi)"
                    value={staffForm.username}
                    onChange={(e) => setStaffForm({ ...staffForm, username: e.target.value })}
                  />
                  <input
                    className="input"
                    type="password"
                    required
                    minLength={12}
                    placeholder="Password (min 12 characters)"
                    value={staffForm.password}
                    onChange={(e) => setStaffForm({ ...staffForm, password: e.target.value })}
                  />
                  <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
                    + Add Authorized Person
                  </button>
                </form>

                <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {teamUsers.map((u) => (
                    <div key={u.username} className="row" style={{ fontSize: 13.5 }}>
                      <div>
                        <strong>{u.name}</strong> (<code>{u.username}</code>){' '}
                        <span className="badge" style={{ background: '#F4EBDD', marginLeft: 6 }}>
                          {u.role}
                        </span>
                      </div>
                      {u.role !== 'owner' && (
                        <button
                          type="button"
                          className="btn btn-outline"
                          style={{ padding: '5px 10px', fontSize: 12, color: '#B3261E' }}
                          onClick={async () => {
                            await removeStaffUser(u.username);
                            showToast(`Removed ${u.username}`);
                            loadAll();
                          }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form
              className="card"
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  await changePassword(pwForm.currentPassword, pwForm.newPassword);
                  setPwForm({ currentPassword: '', newPassword: '' });
                  setToken('');
                  setUser(null);
                  setLoginNotice('Password updated. Please sign in again.');
                } catch (err) {
                  setError(err.message);
                }
              }}
            >
              <h2 style={{ fontSize: 20 }}>Change Your Password</h2>
              <input
                className="input"
                type="password"
                required
                placeholder="Current password"
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              />
              <input
                className="input"
                type="password"
                required
                minLength={12}
                placeholder="New password (min 12 characters)"
                value={pwForm.newPassword}
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              />
              <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
                Update Password
              </button>
            </form>
          </div>
        )}

        {/* TAB 5: DIAGNOSTICS */}
        {tab === 'diagnostics' && diag && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="row">
              <h2 style={{ fontSize: 20 }}>Backend &amp; Database Health</h2>
              <span className="badge" style={{ background: '#EBF7EE', color: '#2F6B3B' }}>
                {diag.status} · {diag.database?.mode}
              </span>
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              MongoDB connected: <strong>{diag.database?.connected ? 'Yes' : 'No (using JSON fallback)'}</strong> ·
              Store writable: <strong>{diag.store?.writable ? 'Yes' : 'No'}</strong> ·
              Errors logged: <strong>{diag.recentErrors?.length ?? 0}</strong>
            </div>
            {diag.recentErrors?.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {diag.recentErrors.map((er, i) => (
                  <div key={i} style={{ padding: 10, background: '#FFF4F3', borderRadius: 8, fontSize: 13 }}>
                    <strong>{er.method} {er.path} → {er.status}</strong>: {er.error}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}
