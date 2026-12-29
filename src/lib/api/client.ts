import { config } from '../server/config.js';
import { DEFAULT_API_ERROR_MESSAGE } from './api.constants.js';

export interface ApiEnvelope<T> {
	success: boolean;
	message?: string;
	data?: T;
	errors?: string[];
	timestamp?: string;
	path?: string;
}

export type ApiResult<T> =
	| { ok: true; status: number; data: T; message?: string }
	| { ok: false; status: number; message: string; errors?: string[] };

export interface ApiRequestOptions {
	method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
	body?: unknown;
	accessToken?: string | null;
	fetchFn?: typeof fetch;
}

function isEnvelope<T>(value: unknown): value is ApiEnvelope<T> {
	return (
		typeof value === 'object' &&
		value !== null &&
		'success' in value &&
		typeof value.success === 'boolean'
	);
}

function extractErrorMessage(payload: unknown): { message: string; errors?: string[] } {
	if (typeof payload === 'object' && payload !== null) {
		const record = payload as { message?: unknown; errors?: unknown };
		const errors = Array.isArray(record.errors)
			? record.errors.filter((e): e is string => typeof e === 'string')
			: undefined;

		if (typeof record.message === 'string' && record.message.trim() !== '') {
			return { message: record.message, errors };
		}
		if (Array.isArray(record.message)) {
			const list = record.message.filter((e): e is string => typeof e === 'string');
			if (list.length > 0) {
				return { message: list[0], errors: list };
			}
		}
	}
	return { message: DEFAULT_API_ERROR_MESSAGE };
}

export async function apiRequest<T>(
	path: string,
	options: ApiRequestOptions = {}
): Promise<ApiResult<T>> {
	const fetchFn = options.fetchFn ?? fetch;
	const headers: Record<string, string> = {};

	if (options.body !== undefined) {
		headers['Content-Type'] = 'application/json';
	}
	if (options.accessToken) {
		headers.Authorization = `Bearer ${options.accessToken}`;
	}

	let res: Response;
	const baseUrl = config.api.baseUrl.replace(/\/+$/, '');
	try {
		res = await fetchFn(`${baseUrl}${path}`, {
			method: options.method ?? 'GET',
			headers,
			body: options.body !== undefined ? JSON.stringify(options.body) : undefined
		});
	} catch {
		return {
			ok: false,
			status: 0,
			message: 'Unable to reach the API service. Please try again.'
		};
	}

	if (res.status === 204) {
		return { ok: true, status: 204, data: undefined as T };
	}

	let payload: unknown = null;
	const text = await res.text();
	if (text) {
		try {
			payload = JSON.parse(text) as unknown;
		} catch {
			payload = null;
		}
	}

	if (!res.ok) {
		const { message, errors } = extractErrorMessage(payload);
		return { ok: false, status: res.status, message, errors };
	}

	if (isEnvelope<T>(payload)) {
		return {
			ok: true,
			status: res.status,
			data: payload.data as T,
			message: payload.message
		};
	}

	return { ok: true, status: res.status, data: payload as T };
}
