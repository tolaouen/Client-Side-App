"use client";
import {
	Sidebar,
	SidebarContent,
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Settings, User } from "lucide-react";
// import ProfileShare from "@/components/shared/profileShare";

export default function AppSidebar() {
	const items = [
		{ id: "1", title: "Profile", href: "#", icon: <User /> },
		{
			id: "2",
			title: "Dashboard",
			href: "#",
			icon: <LayoutDashboard />,
		},
		{
			id: "3",
			title: "User",
			href: "/user",
			icon: <User />,
		},
		{
			id: "4",
			title: "Settings",
			href: "/settings",
			icon: <Settings />,
		},
	];
	return (
		<Sidebar collapsible="icon">
			<SidebarTrigger className="flex sm:hidden" />
			<SidebarContent className="my-30 ">
				<SidebarMenu>
					{items.map((item) => (
						<SidebarMenuItem key={item.id}>
							{/* tooltip shows the label when sidebar is icon-only */}
							<SidebarMenuButton asChild tooltip={item.title} className="my-1">
								<a href={item.href}>
									<span className="mr-3">{item.icon}</span>
									<span className="text-md font-semibold">{item.title}</span>
								</a>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarContent>
		</Sidebar>
	);
}
