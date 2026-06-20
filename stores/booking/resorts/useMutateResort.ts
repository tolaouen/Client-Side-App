import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart } from "@/utils/api/request";
import { resort_query_key } from "@/constants/query-key";
import { ResortType } from "@/lib/validate/booking/resort_validate";

const useMutateResort = () => {
	const queryClient = useQueryClient();

	const CreateResort = useMutation({
		mutationFn: async (newResort: ResortType) => {
			const payload = {
				...newResort,
				cover_image: newResort.cover_image?.[0] || null,
			} as Record<
				string,
				string | number | boolean | File | Blob | null | undefined
			>;

			const response = await postMultipart<ResortType>(
				"/api/v1/resort/",
				payload,
			);
			return response;
		},
		onSuccess: () => {
			console.log("[CREATE RESORT] Success!");
			queryClient.invalidateQueries({ queryKey: resort_query_key });
		},
		onError: (error: any) => {
			console.error(
				"[CREATE RESORT] Error:",
				error.response?.data || error.message,
			);
		},
	});

	return { CreateResort };
};

export default useMutateResort;
