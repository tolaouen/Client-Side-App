import { useState, useCallback } from "react";
import { tokenStore } from "@/stores/token";

/**
 * Hook for managing access token from server
 */
export const useToken = () => {
	const [accessToken, setAccessTokenState] = useState<string | null>(() =>
		tokenStore.getAccessToken(),
	);

	const setAccessToken = useCallback((token: string) => {
		tokenStore.setAccessToken(token);
		setAccessTokenState(token);
	}, []);

	const clearAccessToken = useCallback(() => {
		tokenStore.clearAccessToken();
		setAccessTokenState(null);
	}, []);

	const getAccessToken = useCallback(() => {
		return tokenStore.getAccessToken();
	}, []);

	const hasAccessToken = useCallback(() => {
		return tokenStore.hasAccessToken();
	}, []);

	return {
		accessToken,
		setAccessToken,
		clearAccessToken,
		getAccessToken,
		hasAccessToken,
	};
};
