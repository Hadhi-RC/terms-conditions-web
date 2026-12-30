export interface NavItem {
	label: string;
	href: string;
	route:
		| '/(admin)/dashboard'
		| '/(admin)/organizations'
		| '/(admin)/users'
		| '/(admin)/agreements'
		| '/(admin)/acceptances'
		| '/(admin)/audit';
	icon: string;
	permission?: NavPermission;
}

export type NavPermission =
	'tenant:read' | 'user:read' | 'agreement:read' | 'acceptance:read' | 'audit:read';

const ROLE_PERMISSIONS: Record<string, readonly NavPermission[]> = {
	'Super Admin': ['tenant:read', 'user:read', 'agreement:read', 'acceptance:read', 'audit:read'],
	'Legal Administrator': ['agreement:read', 'acceptance:read', 'audit:read'],
	'Support / Operations': ['agreement:read', 'acceptance:read', 'audit:read'],
	'Organization Admin': [
		'tenant:read',
		'user:read',
		'agreement:read',
		'acceptance:read',
		'audit:read'
	],
	'Read-only Auditor': ['agreement:read', 'acceptance:read', 'audit:read']
};

export function canAccessNav(role: string, item: NavItem): boolean {
	return !item.permission || ROLE_PERMISSIONS[role]?.includes(item.permission) === true;
}

export const PLATFORM_NAV_ITEMS: readonly NavItem[] = [
	{
		label: 'Dashboard',
		href: '/dashboard',
		route: '/(admin)/dashboard',
		icon: 'M3 3h7v8H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 15h7v6H3z'
	},
	{
		label: 'Organizations',
		href: '/organizations',
		route: '/(admin)/organizations',
		icon: 'M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M21 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
		permission: 'tenant:read'
	},
	{
		label: 'Admin Users',
		href: '/users',
		route: '/(admin)/users',
		icon: 'M12 2l8 4v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6z',
		permission: 'user:read'
	}
] as const;

export const LEGAL_NAV_ITEMS: readonly NavItem[] = [
	{
		label: 'Agreement Library',
		href: '/agreements',
		route: '/(admin)/agreements',
		icon: 'M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0zM8 21h8',
		permission: 'agreement:read'
	},
	{
		label: 'Acceptance Records',
		href: '/acceptances',
		route: '/(admin)/acceptances',
		icon: 'M4 6h16M4 12h10M4 18h7',
		permission: 'acceptance:read'
	},
	{
		label: 'Audit Logs',
		href: '/audit',
		route: '/(admin)/audit',
		icon: 'M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18',
		permission: 'audit:read'
	}
] as const;
