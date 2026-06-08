import { useMutation, useQueryClient } from "@tanstack/react-query";
import { post, patch, del } from "@/utils/api/request";
import {
	CategoryType,
	CategoryCreateType,
} from "@/lib/validate/ecommerce/category/category";
import { category_query } from "@/constants/query-key";

const useMutateCategory = () => {
	const queryClient = useQueryClient();

	const CreateCategory = useMutation({
		mutationFn: async (newCategory: CategoryCreateType) => {
			const payload = {
				name: newCategory.name,
				description: newCategory.description,
			};

			const response = await post<CategoryType>(
				"/api/v1/category/",
				payload,
			);
			return response;
		},
		onSuccess: () => {
			console.log("[CREATE CATEGORY] Success!");
			queryClient.invalidateQueries({ queryKey: category_query });
		},
		onError: (error: any) => {
			console.error(
				"[CREATE CATEGORY] Error:",
				error.response?.data || error.message,
			);
		},
	});

	const updateCategory = useMutation({
		mutationFn: async (updateCategory: CategoryType & { id: number }) => {
			const { id, ...rest } = updateCategory;
			const payload = {
				...rest,
			};

			const response = await patch<CategoryType>(
				`/api/v1/category/${id}/`,
				payload,
			);
			return response;
		},
		onSuccess: () => {
			console.log("[UPDATE CATEGORY] Success!");
			queryClient.invalidateQueries({ queryKey: category_query });
		},
		onError: (error: any) => {
			console.error(
				"[UPDATE CATEGORY] Error:",
				error.response?.data || error.message,
			);
		},
	});

	const deleteCategory = useMutation({
		mutationFn: async (id: number) => {
			return await del(`/api/v1/category/${id}/`);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: category_query,
			});
		},
	});

	return { CreateCategory, updateCategory, deleteCategory };
};

export default useMutateCategory;
