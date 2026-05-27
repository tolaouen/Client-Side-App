import axios from "axios";
import { tokenStore } from "@/stores/token";

const axiosInstance = axios.create();

const baseUrl = (path: string) => {
	const base = process.env.NEXT_PUBLIC_API_URL;

	if (!base) {
		throw new Error("NEXT_PUBLIC_API_URL is not defined");
	}
	return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};
// Axios interceptor to add headers to all requests
axiosInstance.interceptors.request.use((config) => {
	const accessToken = tokenStore.getAccessToken();
	const clientId = process.env.NEXT_PUBLIC_API_URL;

	// Let axios set multipart boundary; postForm sets urlencoded explicitly
	if (!(config.data instanceof FormData)) {
		config.headers["Content-Type"] ??= "application/json";
	} else {
		delete config.headers["Content-Type"];
	}
	config.headers["client-id"] = clientId;

	// Add Authorization header if token exists
	if (accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`;
		console.log("[API] Token added to request:", config.url);
	} else {
		console.warn("[API] No token available for request:", config.url);
	}

	return config;
});

// Response interceptor to handle errors
axiosInstance.interceptors.response.use(
	(response) => response,
	async (error) => {
		if (error.response?.status === 401) {
			console.warn("[API] 401 Unauthorized - Token may be invalid or expired");
			tokenStore.clearAccessToken();
		}
		return Promise.reject(error);
	},
);

export const get = async <O>(
	urlPath: string,
	params?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] GET ${baseUrl(urlPath)}`);
		const response = await axiosInstance.get<O>(baseUrl(urlPath), {
			params,
		});
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			console.error(`[API] Status:`, error.response?.status);
			console.error(`[API] Message:`, error.response?.data);
			console.error(`[API] URL:`, error.config?.url);
		}
		return Promise.reject(error);
	}
};

export const post = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] POST ${baseUrl(urlPath)}`);
		const response = await axiosInstance.post<O>(baseUrl(urlPath), data);
		console.log(`[API] Response 201/200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};

export const postMultipart = async <O>(
	urlPath: string,
	data?: Record<string, string | number | boolean | File | Blob | null | undefined>,
): Promise<O> => {
	try {
		console.log(`[API] POST MULTIPART ${baseUrl(urlPath)}`);
		const formData = new FormData();
		if (data) {
			Object.entries(data).forEach(([key, value]) => {
				if (value === undefined || value === null || value === "") return;
				if (value instanceof File || value instanceof Blob) {
					formData.append(key, value);
				} else {
					formData.append(key, String(value));
				}
			});
		}
		const response = await axiosInstance.post<O>(baseUrl(urlPath), formData);
		console.log(`[API] Response 201/200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};

export const postForm = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] POST FORM ${baseUrl(urlPath)}`);
		const formData = new URLSearchParams();
		if (data) {
			Object.entries(data).forEach(([key, value]) => {
				formData.append(key, String(value));
			});
		}
		const response = await axiosInstance.post<O>(baseUrl(urlPath), formData, {
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
			},
		});
		console.log(`[API] Response 201/200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};

export const put = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] PUT ${baseUrl(urlPath)}`);
		const response = await axiosInstance.put<O>(baseUrl(urlPath), data);
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};

export const patch = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] PATCH ${baseUrl(urlPath)}`);
		const response = await axiosInstance.patch<O>(baseUrl(urlPath), data);
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};

export const del = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] DELETE ${baseUrl(urlPath)}`);
		const response = await axiosInstance.delete<O>(baseUrl(urlPath), {
			data,
		});
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		console.error(`[API] Error:`, error);
		return Promise.reject(error);
	}
};
