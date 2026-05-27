import z from "zod";

const isFile = (val: unknown): val is File =>
	typeof window !== "undefined" && val instanceof File;

export const ResortSchema = z.object({
	name: z.string().min(1, "Name is required"),
	phone: z.string().min(1, "Phone is required"),
	full_price: z.number().min(1, "Price is required"),
	discount: z.number().optional(),
	wifi_status: z.boolean().optional(),
	parking: z.boolean().optional(),
	time_open: z.string().optional(),
	time_close: z.string().optional(),
	status: z.string().optional(),
	cover_image: z.array(z.custom<File>(isFile)).min(1, "Cover image is required"),
	location_id: z.number(),
});

export type ResortType = z.infer<typeof ResortSchema>;

export const ResortDefault: ResortType = {
	name: "",
	phone: "",
	full_price: 0,
	discount: 0,
	wifi_status: false,
	parking: false,
	time_open: "",
	time_close: "",
	status: "",
	cover_image: [],
	location_id: 1,
};
