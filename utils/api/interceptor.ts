"use client";

import { tokenStore } from "@/stores/token";
import axios, { AxiosInstance, AxiosResponse } from "axios";

const globalHeaders = {
	accept: "application/json",
};

const axiosInstance: AxiosInstance = axios.create({
	timeout: 60000,
	withCredentials: true,
	// Provide a safe transformRequest: preserve FormData, allow strings, and
	// stringify plain objects to JSON. The previous identity transform caused
	// objects to be sent as "[object Object]".
	transformRequest: [
		(data, headers) => {
			// If it's FormData (multipart), return as-is so browser sets boundary.
			if (typeof FormData !== "undefined" && data instanceof FormData) {
				return data;
			}

			// If it's already a string (JSON string or other), send as-is.
			if (typeof data === "string") {
				return data;
			}

			// Default: stringify plain objects to JSON and ensure content-type.
			try {
				if (headers && !headers["Content-Type"] && !headers["content-type"]) {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-ignore - axios' headers typing is complex in transform
					headers["Content-Type"] = "application/json";
				}
				return data === undefined ? data : JSON.stringify(data);
			} catch (e) {
				return data;
			}
		},
	],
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
				tokenStore.clearAccessToken();
				if (typeof window !== "undefined") {
					window.location.replace("/login");
				}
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
