import axios from "axios";
import axiosInstance from "./interceptor";

// Removed unused imports: tokenStore (never read), bare `axios` kept only for isAxiosError

const baseUrl = (path: string): string => {
	const base = process.env.NEXT_PUBLIC_API_URL;

	if (!base) {
		throw new Error("NEXT_PUBLIC_API_URL is not defined");
	}

	return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

// ─── Shared error logger ─────────────────────────────────────────────────────
// Centralises the axios error logging that was copy-pasted across every method.
const logError = (method: string, error: unknown): void => {
	if (axios.isAxiosError(error)) {
		console.error(`[API] ${method} Status:`, error.response?.status);
		console.error(`[API] ${method} Message:`, error.response?.data);
		console.error(`[API] ${method} URL:`, error.config?.url);
	} else {
		console.error(`[API] ${method} Error:`, error);
	}
};

// ─── GET ─────────────────────────────────────────────────────────────────────
export const get = async <O>(
	urlPath: string,
	params?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] GET ${baseUrl(urlPath)}`);
		const response = await axiosInstance.get<O>(baseUrl(urlPath), { params });
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		logError("GET", error);
		return Promise.reject(error);
	}
};

// ─── POST (JSON) ──────────────────────────────────────────────────────────────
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
		logError("POST", error);
		return Promise.reject(error);
	}
};

// ─── POST (multipart/form-data) ───────────────────────────────────────────────
export const postMultipart = async <O>(
	urlPath: string,
	data?: Record<
		string,
		string | number | boolean | File | Blob | null | undefined
	>,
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

		// Axios detects FormData and sets Content-Type: multipart/form-data automatically.
		const response = await axiosInstance.post<O>(baseUrl(urlPath), formData);
		console.log(`[API] Response 201/200 OK`);
		return response.data;
	} catch (error) {
		logError("POST MULTIPART", error);
		return Promise.reject(error);
	}
};

// ─── POST (application/x-www-form-urlencoded) ────────────────────────────────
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

		// Axios detects URLSearchParams and sets Content-Type: application/x-www-form-urlencoded
		// automatically, so the explicit header override is no longer needed.
		const response = await axiosInstance.post<O>(baseUrl(urlPath), formData);
		console.log(`[API] Response 201/200 OK`);
		return response.data;
	} catch (error) {
		logError("POST FORM", error);
		return Promise.reject(error);
	}
};

// ─── PUT ──────────────────────────────────────────────────────────────────────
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
		logError("PUT", error);
		return Promise.reject(error);
	}
};

// ─── PATCH ────────────────────────────────────────────────────────────────────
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
		logError("PATCH", error);
		return Promise.reject(error);
	}
};

// ─── PATCH (multipart/form-data) ─────────────────────────────────────────────
export const patchMultipart = async <O>(
	urlPath: string,
	data?: Record<
		string,
		string | number | boolean | File | Blob | null | undefined
	>,
): Promise<O> => {
	try {
		console.log(`[API] PATCH MULTIPART ${baseUrl(urlPath)}`);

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

		const response = await axiosInstance.patch<O>(baseUrl(urlPath), formData);
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		logError("PATCH MULTIPART", error);
		return Promise.reject(error);
	}
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
export const del = async <O>(
	urlPath: string,
	data?: Record<string, unknown>,
): Promise<O> => {
	try {
		console.log(`[API] DELETE ${baseUrl(urlPath)}`);
		const response = await axiosInstance.delete<O>(baseUrl(urlPath), { data });
		console.log(`[API] Response 200 OK`);
		return response.data;
	} catch (error) {
		logError("DELETE", error);
		return Promise.reject(error);
	}
};
