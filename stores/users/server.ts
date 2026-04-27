import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { get, post, del } from "@/utils/request";
import { UserType } from "@/lib/validate/user/user_schema";
import { UserType as CreateUserType } from "@/lib/validate/user/create_user";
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
// Search by Key word
export const useGetUserSearch = (keyword?: string) => {
	const cleanKeyword = keyword?.trim();

	return useQuery({
		queryKey: [...user_search_query_key, cleanKeyword],
		queryFn: () =>
			get<UserType[]>(`/user/search/`, { query: cleanKeyword }).catch(
				(error) => {
					if (error?.response?.status === 404) {
						return []; 
					}
					throw error; 
				},
			),
		enabled: !!cleanKeyword,
	});
};

// MUTATE users (create / update / delete)
const useMutateUser = () => {
	const queryClient = useQueryClient();

	const createUser = useMutation({
		mutationFn: async (newUser: CreateUserType) => {
			console.log("[CREATE USER] payload:", newUser)
			const response = await post<CreateUserType>("/user", newUser);
			return response;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: user_query_key });
		},
	});

	const deleteUser = useMutation({
		mutationFn: async (userId: string) => {
			const response = await del<UserType>(`/user/${userId}`);
			return response;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: user_query_key });
		},
	});

	return { createUser, deleteUser };
};

export default useMutateUser;
