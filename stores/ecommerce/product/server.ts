"use client";

import { get } from "@/utils/api/request";
import { useQuery } from "@tanstack/react-query";
import { product_query_key, product_query_search } from "@/constants/query-key";
import { ProductType } from "@/lib/validate/ecommerce/product/product";

// Get all resorts
export const getProduct = () => {
	return useQuery({
		queryKey: product_query_key,
		queryFn: async () => {
			const response = await get<ProductType[]>("/api/v1/product/");
			return response;
		},
	});
};

export const getProductById = (id: number) => {
	return useQuery({
		queryKey: [...product_query_key, id],
		queryFn: async () => {
			const response = await get<ProductType>(`/api/v1/product/${id}/`);
			return response;
		},
		enabled: !!id,
	});
};


export const getProductByCategory = (categoryId: number) => {
	return useQuery({
		queryKey: [...product_query_key, "category", categoryId],
		queryFn: async () => {
			const response = await get<ProductType[]>(
				`/api/v1/product/?category_id=${categoryId}`,
			);
			return response;
		},
	});
};

export const productSearchService = (keyword?: string) => {
	const cleanKeyword = keyword?.trim();

	return useQuery({
		queryKey: [...product_query_search, cleanKeyword],
		queryFn: () =>
			get<ProductType[]>(`/api/v1/product/search/?query=${cleanKeyword}`) 
				.catch((error) => {
					if (error?.response?.status === 404) {
						return [];
					}
					throw error;
				}),
		enabled: !!cleanKeyword,
	});
};
