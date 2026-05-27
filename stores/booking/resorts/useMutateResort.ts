import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart } from "@/utils/api/request";
import { resort_query_key } from "@/constants/query-key";
import { ResortType } from "@/lib/validate/resorts/resort_validate";

const useMutateResort = () => {
	const queryClient = useQueryClient();

	const CreateResort = useMutation({
		mutationFn: async (newResort: ResortType) => {
			const response = await postMultipart<ResortType>("/resort/", {
				name: newResort.name,
				phone: newResort.phone,
				full_price: newResort.full_price,
				discount: newResort.discount ?? 0,
				wifi_status: newResort.wifi_status ?? false,
				parking: newResort.parking ?? false,
				time_open: newResort.time_open ?? "",
				time_close: newResort.time_close ?? "",
				status: newResort.status ?? "Available",
				location_id: newResort.location_id,
			});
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
