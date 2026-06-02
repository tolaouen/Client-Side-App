"use client";

import { LogoutRedirectTo } from "@/lib/handlers/LogoutHandlers";
import { tokenStore } from "@/stores/token";
import axios, { AxiosInstance, AxiosResponse } from "axios";

const globalHeaders = {
	accept: "application/json",
};

const axiosInstance: AxiosInstance = axios.create({
	timeout: 60000,
	withCredentials: true,
	transformRequest: [(data) => data],
});

axiosInstance.interceptors.request.use(
	(config) => {
		config.headers = Object.assign({}, config.headers, globalHeaders);

		// Add Authorization header with Bearer token if available
		try {
			const token = tokenStore.getAccessToken();
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
				console.log("[API] Authorization header added");
			} else {
				console.warn("[API] No access token available");
			}
		} catch (error) {
			console.error("[API] Error retrieving token:", error);
		}

		return config;
	},
	(error) => {
		return Promise.reject(error);
	},
);

axiosInstance.interceptors.response.use(
	(response: AxiosResponse) => {
		return response;
	},
	(error) => {
		if (error.response) {
			if (error.response.status === 401) {
				LogoutRedirectTo();
			}
			return Promise.reject(error.response.data);
		} else if (error.request) {
			return Promise.reject(new Error("Network Error"));
		} else {
			return Promise.reject(error);
		}
	},
);

export default axiosInstance;
