"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function ThemeSwitchMode() {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);
	if (!mounted) return null;

	const isDark = theme === "dark";

	return (
		<div className="flex items-center gap-2">
			<Label>Themes</Label>
			<Switch
				id="theme_mode"
				checked={isDark}
				onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
				aria-label={isDark ? "Dark Mode" : "Light Mode"}
			/>
			{isDark ? (
				<Moon size={14} className="text-muted-foreground" />
			) : (
				<Sun size={14} className="text-muted-foreground" />
			)}
		</div>
	);
}
