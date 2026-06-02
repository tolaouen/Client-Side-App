"use client";

import { get } from "@/utils/api/request";
import { useQuery } from "@tanstack/react-query";
import { resort_query_key } from "@/constants/query-key";
import { ResortType } from "@/lib/validate/resorts/resort_validate";

// Get all resorts
export const getResort = () => {
	return useQuery({
		queryKey: resort_query_key,
		queryFn: async () => {
			const response = await get<ResortType[]>("/api/v1/resort/");
			return response;
		},
	});
};
