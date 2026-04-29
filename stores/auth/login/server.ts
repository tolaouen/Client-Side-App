import { LoginRequest, LoginResponse } from "@/types/auth";
import { tokenStore } from "@/stores/token";
import { postForm } from "@/utils/api/request";
import { useMutation } from "@tanstack/react-query";

// LOGIN mutation
export const useLogin = () => {
	return useMutation({
		mutationFn: async (credentials: { email: string; password: string }) => {
			console.log("[useLogin] Logging in with email:", credentials.email);
			const loginData: LoginRequest = {
				username: credentials.email, // Map email to username for backend
				password: credentials.password,
			};
			const response = (await postForm(
				"/api/v1/auth/login",
				loginData,
			)) as LoginResponse;
			return response;
		},
		onSuccess: (data) => {
			const token = data.access_token || data.token;
			if (data.success && token) {
				console.log("[useLogin] Login successful, storing token");
				tokenStore.setAccessToken(token);
			} else {
				console.warn("[useLogin] Login response missing token:", data);
			}
		},
		onError: (error) => {
			console.error("[useLogin] Login failed:", error);
		},
	});
};
