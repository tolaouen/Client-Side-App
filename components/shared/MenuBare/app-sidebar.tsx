"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Bot, GalleryVerticalEnd, Gauge } from "lucide-react";

import { NavMain } from "@/components/shared/MenuBare/nav-main";
import { NavUser } from "@/components/shared/MenuBare/nav-user";
import { TeamSwitcher } from "@/components/shared/MenuBare/team-switcher";
import { tokenStore } from "@/stores/token";
import { useGetUserById } from "@/stores/Admin_portal/users/server";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarRail,
} from "@/components/ui/sidebar";

type Role = "admin" | "user" | "Guest";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	const token = tokenStore.getAccessToken();
	const userId = token ? JSON.parse(atob(token.split(".")[1])).sub : null;
	const { data: currentUser } = useGetUserById(Number(userId));

	const userData = {
		name: currentUser
			? `${currentUser.first_name} ${currentUser.last_name}`
			: "Guest",
		email: currentUser?.email ?? "",
		avatar: "https://github.com/shadcn.png",
	};

	const data = {
		teams: {
			name: "Portal Application",
			logo: "/main_logo.svg",
			plan: `Manage by ${currentUser?.first_name}`,
		},

		navMain: [
			{
				title: "Dashboards",
				url: "/dashboard",
				icon: Gauge,
				isActive: true,
				roles: ["admin", "user", "Guest"] as Role[],
				items: [],
			},
			{
				title: "Manages",
				url: "#",
				icon: Bot,
				roles: ["user", "admin", "Guest"] as Role[],
				items: [
					{ title: "Users", url: "/admin/user", roles: ["user"] as Role[] },
					{ title: "Roles", url: "/admin/role", roles: ["user"] as Role[] },
					{
						title: "Settings",
						url: "/admin/settings",
						roles: ["user", "admin", "Guest"] as Role[],
					},
				],
			},
			{
				title: "E-Commerce",
				url: "#",
				icon: BookOpen,
				roles: ["admin", "user", "Guest"] as Role[],
				items: [
					{
						title: "Products",
						url: "/ecommerce/product",
						roles: ["admin", "user", "Guest"] as Role[],
					},
					{
						title: "Manage Category",
						url: "/ecommerce/category",
						roles: ["admin", "user", "Guest"] as Role[],
					},
					{
						title: "Banner",
						url: "/ecommerce/banner",
						roles: ["admin", "user", "Guest"] as Role[],
					},
				],
			},
		],
	};

	const userRole: Role = currentUser?.role_id === 1 ? "admin" : "user";

	const filteredNav = data.navMain
		.filter((item) => item.roles.includes(userRole))
		.map((item) => ({
			...item,
			items: item.items.filter((child) => child.roles.includes(userRole)),
		}));

	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				<Link href="/dashboard">
					<TeamSwitcher teams={data.teams} />
				</Link>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={filteredNav} />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={userData} />
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
