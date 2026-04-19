import axios from "axios";

const authHeader = {}; // Replace with actual logic to retrieve auth tokens if available
const axiosInstance = axios.create();
const baseUrl = (path: string) => path; // Replace with actual base URL logic

export const getBaseHeaders = async () => {
	return {
		"client-id": process.env.NEXT_PUBLIC_API_URL,
		...authHeader,
	};
};

export const get = async <O>(
	urlPath: string,
	params?: Record<string, unknown>,
) => {
	try {
		const baseHeaders = await getBaseHeaders();
		const headers = {
			"Content-Type": "application/json",
			...baseHeaders,
		};
		const response = await axiosInstance.get<O>(baseUrl(urlPath), {
			headers,
			params,
		});
		return response.data;
	} catch (error) {
		return Promise.reject(error);
	}
};
