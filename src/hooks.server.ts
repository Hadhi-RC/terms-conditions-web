import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import './lib/server/config.js';
import {
  CHANGE_PASSWORD_PATH,
  LOGIN_PATH,
  PUBLIC_ROUTE_PREFIXES,
} from './lib/server/auth/auth.constants.js';
import { resolveSession } from './lib/server/auth/session.js';

function isPublicPath(pathname: string): boolean {
  if (pathname === '/') return true;
  return PUBLIC_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export const handle: Handle = async ({ event, resolve }) => {
  const { user, accessToken } = await resolveSession(event.cookies, event.fetch);
  event.locals.user = user;
  event.locals.accessToken = accessToken;

  const { pathname } = event.url;

  if (!isPublicPath(pathname) && !user) {
    redirect(303, LOGIN_PATH);
  }

  if (user?.mustChangePassword && pathname !== CHANGE_PASSWORD_PATH && pathname !== '/logout') {
    redirect(303, CHANGE_PASSWORD_PATH);
  }

  return resolve(event);
};
