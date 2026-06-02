import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart, put } from "@/utils/api/request";
import { product_query_key } from "@/constants/query-key";
import { ProductType } from "@/lib/validate/ecommerce/product/product";

const useMutateProduct = () => {
	const queryClient = useQueryClient();

	const CreateProduct = useMutation({
		mutationFn: async (newProduct: ProductType) => {
			const payload = {
				...newProduct,
				image: newProduct.image?.[0] || null,
			} as Record<
				string,
				string | number | boolean | File | Blob | null | undefined 
			>;

			const response = await postMultipart<ProductType>("/api/v1/product/", payload);
			return response;
		},
		onSuccess: () => {
			console.log("[CREATE PRODUCT] Success!");
			queryClient.invalidateQueries({ queryKey: product_query_key });
		},
		onError: (error: any) => {
			console.error(
				"[CREATE PRODUCT] Error:",
				error.response?.data || error.message,
			);
		},
	});

	const updateProduct = useMutation({
		mutationFn: async (updatedProduct: ProductType & { id: number }) => {
			const payload = {
				...updatedProduct,
				image: updatedProduct.image?.[0] || null,
			} as Record<
				string,
				string | number | boolean | File | Blob | null | undefined
			>;

			const response = await put<ProductType>(
				`/api/v1/product/${updatedProduct.id}/`,
				payload,
			);
			return response;
		},
		onSuccess: () => {
			console.log("[UPDATE PRODUCT] Success!");
			queryClient.invalidateQueries({ queryKey: product_query_key });
		},
		onError: (error: any) => {
			console.error(
				"[UPDATE PRODUCT] Error:",
				error.response?.data || error.message,
			);
		},
	});

	return { CreateProduct, updateProduct };
};

export default useMutateProduct;
