'use client';

import { useQuery } from "@tanstack/react-query";
import { get } from "@/utils/api/request";
import { RoleType } from "@/lib/validate/roles/RoleValidation";
import { role_query } from "@/constants/query-key";

// GET all roles
export const getRole = () => {
	return useQuery({
		queryKey: ['role'],
		queryFn: async () => {
			const response = await get<RoleType[]>("/api/v1/role");
			return response;
		},
	});
};
// GET single user
export const getRoleById = (id: number) => {
    return useQuery({
        queryKey: [...role_query, id],
        queryFn: async () => {
            const response = await get<RoleType>(`/api/v1/role/${id}`);
            return response;
        },
        enabled: !!id,
    });
};
