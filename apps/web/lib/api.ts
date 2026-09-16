/**
 * Eagle Eye 2027 — Typed API client
 * All calls include the JWT from localStorage.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('eagle_token');
}

async function apiFetch<T>(path: string): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  if (!res.ok) {
    if (res.status === 401) {
      if (typeof window !== 'undefined') window.location.href = '/login';
    }
    throw new Error(`API error ${res.status}: ${path}`);
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function login(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  const data = await res.json();
  localStorage.setItem('eagle_token', data.access_token);
  localStorage.setItem('eagle_user', JSON.stringify(data.user));
  // Set a session cookie so middleware can enforce server-side protection
  document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
  return data;
}

export function logout() {
  localStorage.removeItem('eagle_token');
  localStorage.removeItem('eagle_user');
  // Clear the auth cookie
  document.cookie = 'eagle_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
  window.location.href = '/login';
}

export function getUser() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('eagle_user');
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated(): boolean {
  return !!getToken();
}


// ── Dashboard ─────────────────────────────────────────────────────────────────

export type DashboardLevel = 'district' | 'lga' | 'ward';

export function fetchSummary(level: DashboardLevel = 'district', id?: string) {
  const params = new URLSearchParams({ level });
  if (id) params.set('id', id);
  return apiFetch<any>(`/dashboard/summary?${params}`);
}

export function fetchWards(lgaId?: string) {
  const params = lgaId ? `?lga_id=${lgaId}` : '';
  return apiFetch<any>(`/dashboard/wards${params}`);
}

export function fetchActivity(lgaId?: string) {
  const params = lgaId ? `?lga_id=${lgaId}` : '';
  return apiFetch<any>(`/dashboard/activity${params}`);
}

// ── Demo ──────────────────────────────────────────────────────────────────────

export async function resetDemo() {
  const token = getToken();
  const res = await fetch(`${API_URL}/demo/reset`, {
    method: 'POST',
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  return res.json();
}
