"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postMultipart, patchMultipart, del } from "@/utils/api/request";
import { banner_query } from "@/constants/query-key";
import { BannerType } from "@/lib/validate/ecommerce/banner";

const BannerService = () => {
    const queryClient = useQueryClient();

    const BannerCreateService = useMutation({
        mutationFn: async (newBanner: BannerType) => {
            const payload = {
                ...newBanner,
                banner_image: newBanner.banner_image?.[0] || null,
            }as unknown as Record<
                string,
                string | number | boolean | File | Blob | null | undefined
            >;

            const response = await postMultipart<BannerType>(
                "/api/v1/banner/",
                payload,
            );
            return response;
        },
        onSuccess: () => {
            console.log("[CREATE BANNER] Success!");
            queryClient.invalidateQueries({ queryKey: banner_query });
        },
        onError: (error: any) => {
            console.error(
                "[CREATE BANNER] Error:",
                error.response?.data || error.message,
            );
        },
    });

    const BannerUpdateService = useMutation({
        mutationFn: async (banner: BannerType & { id: number }) => {
            const { id, ...rest } = banner;
            const payload = {
                ...rest,
                banner_image: banner.banner_image?.[0] || null,
            }as unknown as Record<
                string,
                string | number | boolean | File | Blob | null | undefined
            >;

            const response = await patchMultipart<BannerType>(
                `/api/v1/banner/${id}/`,
                payload,
            );
            return response;
        },
        onSuccess: () => {
            console.log("[UPDATE BANNER] Success!");
            queryClient.invalidateQueries({ queryKey: banner_query });
        },
        onError: (error: any) => {
            console.error(
                "[UPDATE BANNER] Error:",
                error.response?.data || error.message,
            );
        },
    });

    const BannerDeleteService = useMutation({
        mutationFn: async (id: number) => {
            return await del(`/api/v1/banner/${id}/`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: banner_query,
            });
        },
    });

    return { BannerCreateService, BannerUpdateService, BannerDeleteService };
};

export default BannerService;
