"use client";

import { get } from "@/utils/api/request";
import { useQuery } from "@tanstack/react-query";
import { CategoryType } from "@/lib/validate/ecommerce/category/category";
import { category_query } from "@/constants/query-key";

// Get all resorts
export const getCategory = () => {
	return useQuery({
		queryKey: category_query,
		queryFn: async () => {
			const response = await get<CategoryType[]>("/api/v1/category/");
			return response;
		},
	});
};

export const geCategoryById = (id: number) => {
    return useQuery({
        queryKey: [...category_query, id],
        queryFn: async () => {
            const response = await get<CategoryType>(`/api/v1/category/${id}/`);
            return response;
        },
        enabled: !!id,
    });
};