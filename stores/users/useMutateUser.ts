import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { get, post, postForm, del } from "@/utils/request";
import { tokenStore } from "@/stores/token";
import { UserType } from "@/lib/validate/user/user_schema";
import { LoginRequest, LoginResponse } from "@/types/auth";
import {user_query_key, current_user_query_key} from "@/constants/query-key";



// LOGIN mutation
export const useLogin = () => {
    return useMutation({
        mutationFn: async (credentials: { email: string; password: string }) => {
            console.log("[useLogin] Logging in with email:", credentials.email);
            const loginData: LoginRequest = {
                username: credentials.email, // Map email to username for backend
                password: credentials.password,
            };
            const response = (await postForm(
                "/api/v1/auth/login",
                loginData,
            )) as LoginResponse;
            return response;
        },
        onSuccess: (data) => {
            const token = data.access_token || data.token;
            if (data.success && token) {
                console.log("[useLogin] Login successful, storing token");
                tokenStore.setAccessToken(token);
            } else {
                console.warn("[useLogin] Login response missing token:", data);
            }
        },
        onError: (error) => {
            console.error("[useLogin] Login failed:", error);
        },
    });
};

// GET current authenticated user
export const useGetCurrentUser = () => {
    return useQuery({
        queryKey: current_user_query_key,
        queryFn: async () => {
            const response = await get<UserType>("/api/v1/auth/user");
            return response;
        },
    });
};

// GET all users
export const useGetUsers = () => {
    return useQuery({
        queryKey: user_query_key,
        queryFn: async () => {
            const response = await get<UserType[]>("/api/v1/user");
            return response;
        },
    });
};

// MUTATE users (create / update / delete)
const useMutateUser = () => {
    const queryClient = useQueryClient();

    const createUser = useMutation({
        mutationFn: async (newUser: UserType) => {
            const response = await post<UserType>("/api/v1/user", newUser);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: user_query_key });
        },
    });

    const deleteUser = useMutation({
        mutationFn: async (userId: string) => {
            const response = await del<UserType>(`/api/v1/user/${userId}`);
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: user_query_key });
        },
    });

    return { createUser, deleteUser };
};

export default useMutateUser;
