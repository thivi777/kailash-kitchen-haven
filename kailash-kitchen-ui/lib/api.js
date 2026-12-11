export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function fetchProducts(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  });
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return request(`/api/products${suffix}`, { cache: 'no-store' });
}

export function fetchProduct(id) {
  return request(`/api/products/${encodeURIComponent(id)}`, { cache: 'no-store' });
}

export function fetchRecipes(spice = '') {
  const suffix = spice && spice !== 'all' ? `?spice=${encodeURIComponent(spice)}` : '';
  return request(`/api/recipes${suffix}`, { cache: 'no-store' });
}

export function submitOrder(payload) {
  return request('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function lookupOrder(ref) {
  return request(`/api/orders/${encodeURIComponent(ref)}`, { cache: 'no-store' });
}

export function subscribeNewsletter(email) {
  return request('/api/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function fetchDiagnostics() {
  return request('/api/diagnostics', { cache: 'no-store' });
}

export function fetchOrdersList() {
  return request('/api/orders', { cache: 'no-store' });
}

// ── Payment (Razorpay) ──────────────────────────────────────────────────────

export function fetchPaymentConfig() {
  return request('/api/payment/config', { cache: 'no-store' });
}

export function createRazorpayOrder(kkhOrderRef) {
  return request('/api/payment/create-order', {
    method: 'POST',
    body: JSON.stringify({ kkhOrderRef }),
  });
}

export function verifyRazorpayPayment(payload) {
  return request('/api/payment/verify', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
