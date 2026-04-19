"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useTheme } from "next-themes";

export default function Page() {
	const { theme, setTheme } = useTheme();

	return (
		<div className="flex items-center gap-2">
			<Label htmlFor="theme_mode">Theme Mode</Label>
			<Switch
				id="theme_mode"
				checked={theme === "dark"}
				onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
			/>
		</div>
	);
}
