"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { tokenStore } from "@/stores/token"; 

const publicRoutes = ["/login", "/signup"];

export default function RouteGuard({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [authorized, setAuthorized] = useState<boolean | null>(null);

    useEffect(() => {
        const isPublic = publicRoutes.some((route) => pathname.startsWith(route));

        if (isPublic) {
            // Already logged in → redirect away from login/signup
            if (tokenStore.hasAccessToken() && !tokenStore.isTokenExpired()) {
                router.replace("/admin/dashboard");
            } else {
                setAuthorized(true);
            }
            return;
        }

        // Protected route → check token
        if (!tokenStore.hasAccessToken() || tokenStore.isTokenExpired()) {
            tokenStore.clearAccessToken();
            router.replace("/login");
        } else {
            setAuthorized(true);
        }
    }, [pathname]);

    if (authorized === null) return null;

    return <>{children}</>;
}