import { z } from "zod";

export const ProductSchema = z.object({
	id: z.number().optional(),
	name: z.string().min(1, "Name is required"),
	price: z.number().min(0, "Price must be a positive number"),
	is_popular: z.boolean().optional(),
	is_rating: z.coerce.number().min(0, "Rating is required"),
	image: z
		.array(
			z.custom<File>(
				(val): val is File =>
					typeof window !== "undefined" && val instanceof File,
			),
		)
		.min(1, "At least one image is required"),
	category_id: z.number(),
	stock: z.number(),
	category: z
		.object({
			id: z.number(),
			name: z.string(),
			description: z.string(),
			created_at: z.string(),
		})
		.optional(),

	code: z.string().min(1, "Code is required."),
	size: z.array(z.string().min(1, "Size is required.")),
	description: z.string().min(1, "Description is required."),
});

const ProductImageInput = z.union([
	z.array(
		z.custom<File>(
			(val): val is File =>
				typeof window !== "undefined" && val instanceof File,
		),
	),
	z.array(z.string()),
]);

export const ProductUpdate = ProductSchema.extend({
	name: z.string().optional(),
	price: z.number().optional(),
	category_id: z.number().optional(),
	stock: z.number().optional(),
	image: ProductImageInput.optional(),
	code: z.string().optional(),
	size: z.array(z.string().optional()),
	description: z.string().optional(),
	is_popular: z.boolean().optional(),
	is_rating: z.coerce.number().min(0).optional(),
});

export type ProductType = z.infer<typeof ProductSchema>;

export const ProductDefault: ProductType = {
	id: 0,
	name: "",
	price: 0,
	image: [],
	category_id: 0,
	stock: 0,
	code: "",
	size: [],
	description: "",
	category: undefined,
	is_popular: false,
	is_rating: 0,
};
