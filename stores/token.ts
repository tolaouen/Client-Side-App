// stores/token.ts

const ACCESS_TOKEN_KEY = "access_token";

const decodeExpiry = (token: string): number | null => {
	try {
		const payload = JSON.parse(atob(token.split(".")[1]));
		return payload.exp ?? null;
	} catch {
		return null;
	}
};

const decodePayload = (token: string): Record<string, unknown> | null => {
	try {
		return JSON.parse(atob(token.split(".")[1]));
	} catch {
		return null;
	}
};

export const tokenStore = {
	getAccessToken: (): string | null => {
		if (typeof window === "undefined") return null;
		return localStorage.getItem(ACCESS_TOKEN_KEY);
	},

	setAccessToken: (token: string): void => {
		if (typeof window === "undefined") return;
		localStorage.setItem(ACCESS_TOKEN_KEY, token);
		console.log("[TokenStore] Access token stored");
	},

	clearAccessToken: (): void => {
		if (typeof window === "undefined") return;
		localStorage.removeItem(ACCESS_TOKEN_KEY);
		console.log("[TokenStore] Access token cleared");
	},

	hasAccessToken: (): boolean => {
		if (typeof window === "undefined") return false;
		return !!localStorage.getItem(ACCESS_TOKEN_KEY);
	},

	isTokenExpired: (): boolean => {
		if (typeof window === "undefined") return true;
		const token = localStorage.getItem(ACCESS_TOKEN_KEY);
		if (!token) return true;
		const exp = decodeExpiry(token);
		if (exp === null) return true;
		return Date.now() / 1000 >= exp;
	},

	getTokenExpiry: (): Date | null => {
		const token = localStorage.getItem(ACCESS_TOKEN_KEY);
		if (!token) return null;
		const exp = decodeExpiry(token);
		return exp ? new Date(exp * 1000) : null;
	},
	// Role Access
	getRole: (): string | null => {
		const token = tokenStore.getAccessToken();
		if (!token) return null;

		const payload = decodePayload(token);
		console.log("payload:", payload);
		if (payload?.role_id === 2) return "admin";
		if (payload?.role_id === 1) return "user";
		return null;
	},
};
