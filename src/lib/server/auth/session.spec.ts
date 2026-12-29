import type { Cookies } from '@sveltejs/kit';
import { describe, expect, it, vi } from 'vitest';

vi.mock('../config.js', () => ({
  config: {
    appEnv: 'local',
    api: { baseUrl: 'http://localhost:3000' },
  },
}));

import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from './auth.constants.js';
import { resolveSession } from './session.js';

function createCookiesMock(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  const cookies = {
    get: vi.fn((name: string) => store.get(name)),
    set: vi.fn((name: string, value: string) => {
      store.set(name, value);
    }),
    delete: vi.fn((name: string) => {
      store.delete(name);
    }),
  };
  return { cookies: cookies as unknown as Cookies, mocks: cookies, store };
}

describe('resolveSession', () => {
  it('returns user when access token is valid', async () => {
    const { cookies } = createCookiesMock({ [ACCESS_TOKEN_COOKIE]: 'valid-access' });
    const fetchMock = vi.fn().mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          id: 1,
          name: 'Admin',
          email: 'admin@example.com',
          role: 'Super Admin',
          mustChangePassword: false,
          tenants: [],
        }),
        { status: 200 },
      ),
    );

    const session = await resolveSession(cookies, fetchMock as unknown as typeof fetch);

    expect(session.user?.id).toBe(1);
    expect(session.accessToken).toBe('valid-access');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('refreshes and rotates cookies when access token is expired', async () => {
    const { cookies, mocks } = createCookiesMock({
      [ACCESS_TOKEN_COOKIE]: 'expired-access',
      [REFRESH_TOKEN_COOKIE]: 'valid-refresh',
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ accessToken: 'new-access', refreshToken: 'new-refresh' }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 1,
            name: 'Admin',
            email: 'admin@example.com',
            role: 'Super Admin',
            mustChangePassword: false,
            tenants: [],
          }),
          { status: 200 },
        ),
      );

    const session = await resolveSession(cookies, fetchMock as unknown as typeof fetch);

    expect(session.user?.id).toBe(1);
    expect(session.accessToken).toBe('new-access');
    expect(mocks.set).toHaveBeenCalledWith(ACCESS_TOKEN_COOKIE, 'new-access', expect.any(Object));
    expect(mocks.set).toHaveBeenCalledWith(REFRESH_TOKEN_COOKIE, 'new-refresh', expect.any(Object));
  });

  it('clears cookies and returns null when refresh fails', async () => {
    const { cookies, mocks } = createCookiesMock({
      [ACCESS_TOKEN_COOKIE]: 'expired-access',
      [REFRESH_TOKEN_COOKIE]: 'revoked-refresh',
    });

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 401 }))
      .mockResolvedValueOnce(new Response(null, { status: 401 }));

    const session = await resolveSession(cookies, fetchMock as unknown as typeof fetch);

    expect(session.user).toBeNull();
    expect(session.accessToken).toBeNull();
    expect(mocks.delete).toHaveBeenCalledWith(ACCESS_TOKEN_COOKIE, { path: '/' });
    expect(mocks.delete).toHaveBeenCalledWith(REFRESH_TOKEN_COOKIE, { path: '/' });
  });
});
