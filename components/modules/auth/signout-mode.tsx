// components/modules/website/settings/signout-mode.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { tokenStore } from "@/stores/token";

export function LogoutButton() {
	const [loading, setLoading] = useState(false);
	const router = useRouter();

	const handleLogout = async () => {
		setLoading(true);
		tokenStore.clearAccessToken();
		router.push("/login");
	};

	return (
		<Button
			variant="ghost"
			size="sm"
			className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
			onClick={handleLogout}
			disabled={loading}>
			{loading ? "Logging out..." : "Logout"}
		</Button>
	);
}
