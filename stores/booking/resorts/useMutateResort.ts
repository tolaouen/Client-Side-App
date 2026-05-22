import { useMutation, useQueryClient } from "@tanstack/react-query";
import { post, del, put } from "@/utils/api/request";
import {resort_query_key} from "@/constants/query-key";
import {ResortType} from "@/lib/validate/resorts/resort_validate";

const useMutateResort = () => {
    const queryClient = useQueryClient();

    const CreateResort = useMutation({
        mutationFn: async (newResort: ResortType) => {
            console.log("[CREATE RESORT] payload:", newResort);
            const response = await post<ResortType>("/resort", newResort);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: resort_query_key });
        },
    });


    return {CreateResort}

}

export default useMutateResort;