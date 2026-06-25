import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart, patchMultipart, del } from "@/utils/api/request";
import { product_query_key, image_query } from "@/constants/query-key";
import { ProductType } from "@/lib/validate/ecommerce/product";
import { ProductImageType } from "@/lib/validate/ecommerce/product_image";
import axiosInstance from "@/utils/api/interceptor";

const useMutateProduct = () => {
	const queryClient = useQueryClient();

	const CreateProduct = useMutation({
		mutationFn: async (newProduct: ProductType) => {
			const { category, ...rest } = newProduct;
			const payload = {
				...rest,
				image: newProduct.image?.[0] || null,
				is_popular:
					typeof newProduct.is_popular === "boolean"
						? newProduct.is_popular
							? 1
							: 0
						: Number(newProduct.is_popular ?? 0),
				is_rating: Number(newProduct.is_rating ?? 0),
			} as unknown as Record<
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
				error?.detail ?? error?.response?.data ?? error?.message ?? error,
			);
		},
	});

	const updateProduct = useMutation({
		mutationFn: async (updatedProduct: ProductType & { id: number }) => {
			const { id, category, ...rest } = updatedProduct;
			const payload = {
				...rest,
				image: updatedProduct.image?.[0] || null,
				is_popular:
					typeof updatedProduct.is_popular === "boolean"
						? updatedProduct.is_popular
							? 1
							: 0
						: Number(updatedProduct.is_popular ?? 0),
				is_rating: Number(updatedProduct.is_rating ?? 0),
			} as unknown as Record<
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
				error?.detail ?? error?.response?.data ?? error?.message ?? error,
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

// Product image
const ProductImageService = () => {
	const queryClient = useQueryClient();

	const CreateProductImage = useMutation({
		mutationFn: async (newProduct: ProductImageType) => {
			const base = process.env.NEXT_PUBLIC_API_URL;
			const formData = new FormData();

			// Append product_id
			if (newProduct.product_id) {
				formData.append("product_id", String(newProduct.product_id));
			}

			// Append each sub_image file individually
			if (newProduct.sub_image && newProduct.sub_image.length > 0) {
				newProduct.sub_image.forEach((file) => {
					formData.append("sub_image", file);
				});
			}

			const response = await axiosInstance.post<ProductImageType>(
				`${base}/api/v1/product-image/`,
				formData,
			);
			return response.data;
		},
		onSuccess: () => {
			console.log("[CREATE PRODUCT IMAGE] Success!");
			queryClient.invalidateQueries({ queryKey: image_query });
		},
		onError: (error: any) => {
			console.error(
				"[CREATE PRODUCT IMAGE] Error:",
				error?.detail ?? error?.response?.data ?? error?.message ?? error,
			);
		},
	});
	return { CreateProductImage };
};

export default { useMutateProduct, ProductImageService };
