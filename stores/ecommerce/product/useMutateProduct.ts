import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart, patchMultipart, del } from "@/utils/api/request";
import { product_query_key } from "@/constants/query-key";
import { ProductType } from "@/lib/validate/ecommerce/product/product";

const useMutateProduct = () => {
	const queryClient = useQueryClient();

	const CreateProduct = useMutation({
		mutationFn: async (newProduct: ProductType) => {
			const payload = {
				...newProduct,
				image: newProduct.image?.[0] || null,
			}as unknown as Record<
				string,
				string | number | boolean | File | Blob | null | undefined
			>;

			const response = await postMultipart<ProductType>(
				"/api/v1/product/",
				payload,
			);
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
			const { id, ...rest } = updatedProduct;
			const payload = {
				...rest,
				image: updatedProduct.image?.[0] || null,
			}as unknown as Record<
				string,
				string | number | boolean | File | Blob | null | undefined
			>;

			const response = await patchMultipart<ProductType>(
				`/api/v1/product/${id}/`,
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

	const deleteProduct = useMutation({
		mutationFn: async (id: number) => {
			return await del(`/api/v1/product/${id}/`);
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: product_query_key,
			});
		},
	});

	return { CreateProduct, updateProduct, deleteProduct };
};

export default useMutateProduct;
