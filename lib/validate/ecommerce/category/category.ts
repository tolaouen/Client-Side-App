import { z } from "zod";

export const CategorySchemas = z.object({
	id: z.number().optional(),
	name: z.string().min(1, "Name is required"),
	description: z.string().min(1, "Description is required."),
});

export const CategoryCreate = z.object({
	name: z.string().min(1, "Name is required"),
	description: z.string().min(1, "Description is required."),
});

export const CategoryUpdate = CategorySchemas.extend({
	name: z.string().optional(),
	description: z.string().optional(),
});

export type CategoryType = z.infer<typeof CategorySchemas>;
export type CategoryCreateType = z.infer<typeof CategoryCreate>;

export const CategoryDefault: CategoryType = {
	id: 0,
	name: "",
	description: "",
};
