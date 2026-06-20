import { z } from "zod";

export const BannerSchemas = z.object({
	id: z.number().optional(),
	title: z.string().min(1, "Title is required"),
	description: z.string().min(1, "Description is required."),
	banner_image: z
		.array(
			z.custom<File>(
				(val): val is File =>
					typeof window !== "undefined" && val instanceof File,
			),
		)
		.min(1, "At least one image is required"),
});

const BannerImageInput = z.union([
    z.array(
        z.custom<File>(
            (val): val is File =>
                typeof window !== "undefined" && val instanceof File,
        ),
    ),
    z.array(z.string()),
]);

export const BannerUpdate = BannerSchemas.extend({
	title: z.string().optional(),
	description: z.string().optional(),
	banner_image: BannerImageInput.optional(),
});

export type BannerType = z.infer<typeof BannerSchemas>;

export const BannerDefault: BannerType = {
	id: 0,
	title: "",
	description: "",
    banner_image: []
};
