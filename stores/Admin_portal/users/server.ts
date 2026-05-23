import { useQuery } from "@tanstack/react-query";
import { get } from "@/utils/api/request";
import { UserType } from "@/lib/validate/user/user_schema";
import {
	user_query_key,
	current_user_query_key,
	user_search_query_key,
} from "@/constants/query-key";

// GET current authenticated user
export const useGetCurrentUser = () => {
	return useQuery({
		queryKey: current_user_query_key,
		queryFn: async () => {
			const response = await get<UserType>("/auth/user");
			return response;
		},
	});
};

// GET all users
export const useGetUsers = () => {
	return useQuery({
		queryKey: user_query_key,
		queryFn: async () => {
			const response = await get<UserType[]>("/user");
			return response;
		},
	});
};

// GET single user
export const useGetUserById = (id: number) => {
	return useQuery({
		queryKey: [...user_query_key, id],
		queryFn: async () => {
			const response = await get<UserType>(`/user/${id}`);
			return response;
		},
		enabled: !!id,
	});
};

// Search by Key word
export const useGetUserSearch = (keyword?: string) => {
    const cleanKeyword = keyword?.trim();

    return useQuery({
        queryKey: [...user_search_query_key, cleanKeyword],
        queryFn: () =>
            get<UserType[]>(`/user/search/?query=${cleanKeyword}`)  // ✅ only in URL
                .catch((error) => {
                    if (error?.response?.status === 404) {
                        return [];
                    }
                    throw error;
                }),
        enabled: !!cleanKeyword,
    });
};