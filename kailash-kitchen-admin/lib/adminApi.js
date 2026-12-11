export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';

const TOKEN_KEY = 'kkh-admin-token';

export function getToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {}
}

async function request(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    cache: 'no-store',
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/api/admin/login') {
    setToken('');
    const err = new Error(data.error || 'Session expired. Please sign in again.');
    err.status = 401;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const loginAdmin = async (username, password) => {
  const data = await request('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
  setToken(data.token);
  return data.user;
};

export const getMe = () => request('/api/admin/me');
export const changePassword = (currentPassword, newPassword) =>
  request('/api/admin/change-password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  });

export const getUsers = () => request('/api/admin/users');
export const addStaffUser = (payload) =>
  request('/api/admin/users', { method: 'POST', body: JSON.stringify(payload) });
export const removeStaffUser = (username) =>
  request(`/api/admin/users/${encodeURIComponent(username)}`, { method: 'DELETE' });

export const getOverview = () => request('/api/admin/overview');
export const getAlerts = () => request('/api/admin/alerts');
export const markAlertRead = (id) =>
  request(`/api/admin/alerts/${encodeURIComponent(id)}/read`, { method: 'POST' });
export const markAllAlertsRead = () =>
  request('/api/admin/alerts/read-all', { method: 'POST' });

export const getOrders = () => request('/api/orders');
export const updateOrderStatus = (ref, status) =>
  request(`/api/orders/${encodeURIComponent(ref)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });

export const getProducts = () => request('/api/products');
export const createProduct = (payload) =>
  request('/api/products', { method: 'POST', body: JSON.stringify(payload) });
export const updateProduct = (id, payload) =>
  request(`/api/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
export const deleteProduct = (id) =>
  request(`/api/products/${encodeURIComponent(id)}`, { method: 'DELETE' });

export const saveSettings = (payload) =>
  request('/api/admin/settings', { method: 'PUT', body: JSON.stringify(payload) });

export const getSubscribers = () => request('/api/newsletter');
export const getDiagnostics = () => request('/api/diagnostics');
export const fmt = (n) => 'Rs. ' + Math.round(Number(n) || 0).toLocaleString('en-LK');
