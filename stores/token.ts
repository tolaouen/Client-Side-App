/**
 * Token Store
 * Manages access token storage and retrieval from server
 */

const ACCESS_TOKEN_KEY = "access_token";

export const tokenStore = {
	/**
	 * Get the stored access token
	 */
	getAccessToken: (): string | null => {
		if (typeof window === "undefined") return null;
		return localStorage.getItem(ACCESS_TOKEN_KEY);
	},

	/**
	 * Set the access token from server
	 */
	setAccessToken: (token: string): void => {
		if (typeof window === "undefined") return;
		localStorage.setItem(ACCESS_TOKEN_KEY, token);
		console.log("[TokenStore] Access token stored");
	},

	/**
	 * Clear the access token (logout)
	 */
	clearAccessToken: (): void => {
		if (typeof window === "undefined") return;
		localStorage.removeItem(ACCESS_TOKEN_KEY);
		console.log("[TokenStore] Access token cleared");
	},

	/**
	 * Check if token exists
	 */
	hasAccessToken: (): boolean => {
		if (typeof window === "undefined") return false;
		return !!localStorage.getItem(ACCESS_TOKEN_KEY);
	},
};