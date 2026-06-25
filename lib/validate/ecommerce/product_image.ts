import { z } from "zod";
export const ProductImageUploadSchema = z.object({
	id: z.number().optional(),
	product_id: z.number().optional(),
	sub_image: z
		.array(
			z.custom<File>(
				(val): val is File =>
					typeof window !== "undefined" && val instanceof File,
			),
		)
		.min(1, "At least one image is required"),
});

export type ProductImageType = z.infer<typeof ProductImageUploadSchema>;

export const ProductDefault: ProductImageType = {
    id: 0,
    product_id: 0,
    sub_image: [],
}