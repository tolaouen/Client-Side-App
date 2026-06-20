"use client";

import { get } from "@/utils/api/request";
import { useQuery } from "@tanstack/react-query";
import {BannerRequest} from "@/types/detail/ecommerce/bannersType";
import { banner_query } from "@/constants/query-key";

// Get all resorts
export const getBanner = () => {
    return useQuery({
        queryKey: banner_query,
        queryFn: async () => {
            const response = await get<BannerRequest[]>("/api/v1/banner");
            return response;
        },
    });
};

export const getBannerById = (id: number) => {
    return useQuery({
        queryKey: [...banner_query, id],
        queryFn: async () => {
            const response = await get<BannerRequest>(`/api/v1/banner/${id}/`);
            return response;
        },
        enabled: !!id,
    });
};
