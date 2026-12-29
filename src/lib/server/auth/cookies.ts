import type { Cookies } from '@sveltejs/kit';
import { config } from '../config.js';
import {
  ACCESS_COOKIE_MAX_AGE_SEC,
  ACCESS_TOKEN_COOKIE,
  REFRESH_COOKIE_MAX_AGE_SEC,
  REFRESH_TOKEN_COOKIE,
} from './auth.constants.js';

function cookieBaseOptions(maxAge: number) {
  return {
    path: '/',
    httpOnly: true,
    secure: config.appEnv !== 'local',
    sameSite: 'lax' as const,
    maxAge,
  };
}

export function setAuthCookies(
  cookies: Cookies,
  tokens: { accessToken: string; refreshToken?: string },
): void {
  cookies.set(
    ACCESS_TOKEN_COOKIE,
    tokens.accessToken,
    cookieBaseOptions(ACCESS_COOKIE_MAX_AGE_SEC),
  );

  if (tokens.refreshToken) {
    cookies.set(
      REFRESH_TOKEN_COOKIE,
      tokens.refreshToken,
      cookieBaseOptions(REFRESH_COOKIE_MAX_AGE_SEC),
    );
  }
}

export function clearAuthCookies(cookies: Cookies): void {
  cookies.delete(ACCESS_TOKEN_COOKIE, { path: '/' });
  cookies.delete(REFRESH_TOKEN_COOKIE, { path: '/' });
}
