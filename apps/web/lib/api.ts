/**
 * Eagle Eye 2027 — Typed API client
 * All calls include the JWT from localStorage.
 */

// In production (Vercel), calls go to Next.js Route Handlers at /api/...
// In local dev with NestJS running, set NEXT_PUBLIC_API_URL=http://localhost:4000
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? '/api';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('eagle_token');
}

let isRefreshing = false;

async function apiFetch<T>(path: string, retry = true): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!res.ok) {
    if (res.status === 401) {
      // Attempt silent re-authentication with demo credentials if using the demo account
      if (retry && typeof window !== 'undefined' && !isRefreshing) {
        isRefreshing = true;
        try {
          const user = getUser();
          if (user?.email === 'director@demo.com') {
            const loginRes = await fetch(`${API_URL}/auth/login`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email: 'director@demo.com', password: 'Eagle2027!' }),
            });
            if (loginRes.ok) {
              const data = await loginRes.json();
              localStorage.setItem('eagle_token', data.access_token);
              localStorage.setItem('eagle_user', JSON.stringify(data.user));
              document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
              isRefreshing = false;
              return apiFetch<T>(path, false);
            }
          }
        } catch {
          // Fall through to logout if refresh fails
        } finally {
          isRefreshing = false;
        }
      }

      // If unauthenticated or token expired, wipe credentials cleanly before redirecting to break any loop
      if (typeof window !== 'undefined') {
        logout();
      }
    }
    throw new Error(`API error ${res.status}: ${path}`);
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function login(email: string, password: string) {
  const DEMO_EMAIL = 'director@demo.com';
  const DEMO_PASSWORD = 'Eagle2027!';

  // Attempt backend API if available
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('eagle_token', data.access_token);
      localStorage.setItem('eagle_user', JSON.stringify(data.user));
      document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
      return data;
    }
  } catch {
    // Backend API is offline or unreachable — fallback to demo auth
  }

  // Fallback demo authentication when backend server is not running
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail === DEMO_EMAIL.toLowerCase() && password === DEMO_PASSWORD) {
    const demoData = {
      access_token: 'demo-director-token-' + Date.now(),
      user: {
        email: DEMO_EMAIL,
        name: 'Chiadikaobi Victor',
        role: 'director',
      },
    };
    localStorage.setItem('eagle_token', demoData.access_token);
    localStorage.setItem('eagle_user', JSON.stringify(demoData.user));
    document.cookie = `eagle_auth=1; path=/; SameSite=Lax`;
    return demoData;
  }

  throw new Error('Invalid credentials');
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
  // Pass startedAt so the server can compute time-based simulation progress
  const startedAt =
    typeof window !== 'undefined' ? localStorage.getItem('eagle_demo_started') : null;
  if (startedAt) params.set('startedAt', startedAt);
  return apiFetch<any>(`/dashboard/summary?${params}`);
}

export function fetchWards(lgaId?: string) {
  const startedAt =
    typeof window !== 'undefined' ? localStorage.getItem('eagle_demo_started') : null;
  const params = new URLSearchParams();
  if (lgaId) params.set('lga_id', lgaId);
  if (startedAt) params.set('startedAt', startedAt);
  return apiFetch<any>(`/dashboard/wards${params.toString() ? '?' + params : ''}`);
}

export function fetchActivity(lgaId?: string) {
  const params = lgaId ? `?lga_id=${lgaId}` : '';
  return apiFetch<any>(`/dashboard/activity${params}`);
}

// ── Demo ──────────────────────────────────────────────────────────────────────

export async function resetDemo() {
  const token = getToken();
  try {
    const res = await fetch(`${API_URL}/demo/reset`, {
      method: 'POST',
      headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    });
    const data = await res.json();
    // Store the reset timestamp so all subsequent fetches can calculate progress
    const resetAt = data.resetAt ?? Date.now();
    if (typeof window !== 'undefined') {
      localStorage.setItem('eagle_demo_started', String(resetAt));
    }
    return data;
  } catch {
    // Offline fallback — still reset the local timer
    const resetAt = Date.now();
    if (typeof window !== 'undefined') {
      localStorage.setItem('eagle_demo_started', String(resetAt));
    }
    return { ok: true, resetAt, message: 'Demo reset locally' };
  }
}
