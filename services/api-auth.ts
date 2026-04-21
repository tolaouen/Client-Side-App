// services/auth.service.ts
import { tokenStore } from "@/stores/token";
import { LoginParams, RegisterParams } from "@/types/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const toFormBody = (data: Record<string, string>): URLSearchParams => {
	const body = new URLSearchParams();
	Object.entries(data).forEach(([key, value]) => body.append(key, value));
	return body;
};

const formHeaders = { "Content-Type": "application/x-www-form-urlencoded" };

const extractToken = (result: Record<string, string>): string => {
	const token = result.access_token || result.token;
	if (!token) throw new Error("No token received from server.");
	return token;
};

export const authService = {
	login: async ({ email, password }: LoginParams): Promise<void> => {
		const response = await fetch(`${API_URL}/api/v1/auth/login`, {
			method: "POST",
			headers: formHeaders,
			body: toFormBody({ username: email, password }),
		});

		const result = await response.json();
		if (!response.ok)
			throw new Error(
				result.message || "Invalid User and Password. Please try again.",
			);

		tokenStore.setAccessToken(extractToken(result));
	},

	create: async (data: RegisterParams): Promise<void> => {
		const response = await fetch(`${API_URL}/api/v1/auth/register`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});

		const result = await response.json();
		if (!response.ok) {
			throw new Error(
				result.message ||
					result.detail ||
					result.error ||
					"Registration failed.",
			);
		}

		const token = result.access_token || result.token;
		if (token) tokenStore.setAccessToken(token);
	},
	logout: (): void => {
		tokenStore.clearAccessToken();
	},
};
