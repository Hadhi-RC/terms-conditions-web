import type { SessionUser } from '$lib/server/auth/session.js';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: SessionUser | null;
			accessToken: string | null;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
