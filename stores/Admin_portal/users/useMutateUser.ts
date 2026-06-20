import { UserType } from "@/lib/validate/admin/create_user";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { post, del, patch } from "@/utils/api/request";
import { user_query_key } from "@/constants/query-key";

// MUTATE users (create / update / delete)
const useMutateUser = () => {
	const queryClient = useQueryClient();

	const createUser = useMutation({
		mutationFn: async (newUser: UserType) => {
			console.log("[CREATE USER] payload:", newUser);
			const response = await post<UserType>("/api/v1/user", newUser);
			return response;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: user_query_key });
		},
	});

	const updateUser = useMutation({
		mutationFn: async (newUser: UserType & { id: number }) => {
			console.log("[UPDATE USER] payload:", newUser);
			const { id, ...body } = newUser;
			const response = await patch<UserType>(`/api/v1/user/${id}`, body);
			return response;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: user_query_key });
		},
	});

	const deleteUser = useMutation({
		mutationFn: async (userId: number) => {
			const response = await del<UserType>(`/api/v1/user/${userId}`);
			return response;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: user_query_key });
		},
	});

	return { createUser, deleteUser, updateUser };
};

export default useMutateUser;
