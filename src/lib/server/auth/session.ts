import type { Cookies } from '@sveltejs/kit';
import { config } from '../config.js';
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from './auth.constants.js';
import { clearAuthCookies, setAuthCookies } from './cookies.js';

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: string;
  mustChangePassword: boolean;
  tenants: Array<{ id: string; isDefault: boolean }>;
}

async function fetchMe(accessToken: string, fetchFn: typeof fetch): Promise<SessionUser | null> {
  const res = await fetchFn(`${config.api.baseUrl}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) return null;
  return (await res.json()) as SessionUser;
}

async function refreshTokens(
  refreshToken: string,
  fetchFn: typeof fetch,
): Promise<{ accessToken: string; refreshToken: string } | null> {
  const res = await fetchFn(`${config.api.baseUrl}/api/v1/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) return null;
  return (await res.json()) as { accessToken: string; refreshToken: string };
}

export async function resolveSession(
  cookies: Cookies,
  fetchFn: typeof fetch = fetch,
): Promise<{ user: SessionUser | null; accessToken: string | null }> {
  const accessToken = cookies.get(ACCESS_TOKEN_COOKIE);
  const refreshToken = cookies.get(REFRESH_TOKEN_COOKIE);

  if (accessToken) {
    const user = await fetchMe(accessToken, fetchFn);
    if (user) {
      return { user, accessToken };
    }
  }

  if (refreshToken) {
    const rotated = await refreshTokens(refreshToken, fetchFn);
    if (rotated) {
      setAuthCookies(cookies, rotated);
      const user = await fetchMe(rotated.accessToken, fetchFn);
      if (user) {
        return { user, accessToken: rotated.accessToken };
      }
    }
  }

  if (accessToken || refreshToken) {
    clearAuthCookies(cookies);
  }
  return { user: null, accessToken: null };
}
