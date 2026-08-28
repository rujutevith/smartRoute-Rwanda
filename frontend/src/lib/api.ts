// Central API configuration for SmartRoute frontend
export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
export const WS_BASE = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000';

// Auth helpers
export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('smartroute_token');
}

export function getUser(): { id: string; name: string; email: string; role: string } | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem('smartroute_user');
  return raw ? JSON.parse(raw) : null;
}

export function setAuth(token: string, user: object) {
  localStorage.setItem('smartroute_token', token);
  localStorage.setItem('smartroute_user', JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem('smartroute_token');
  localStorage.removeItem('smartroute_user');
}

// Generic API fetch with auth header
export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'API error');
  return data;
}
