"use client";
import {
	Sidebar,
	SidebarContent,
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarTriggerClose,
	SidebarFooter,
	SidebarHeader,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { LayoutDashboard, Settings, User, LogOut } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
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
			title: "Management",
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
			<SidebarTriggerClose className="absolute left-70 top-5 flex sm:hidden text-red-500" />
			<SidebarHeader>
				<SidebarTrigger />
			</SidebarHeader>
			<SidebarContent className="my-30 px-2">
				<SidebarMenu>
					{items.map((item) => (
						<SidebarMenuItem key={item.id}>
							{/* tooltip shows the label when sidebar is icon-only */}
							<SidebarMenuButton
								asChild
								tooltip={item.title}
								className="my-1 hover:bg-blue-600 hover:text-white">
								<a href={item.href}>
									<span className="mr-2">{item.icon}</span>
									<span className="text-md font-semibold">{item.title}</span>
								</a>
							</SidebarMenuButton>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarContent>
			<SidebarFooter>
				<div className="flex items-center gap-4">
					<span>
						<Avatar>
							<AvatarImage
								src="https://github.com/shadcn.png"
								alt="@shadcn"
								className="w-none"
								title={"shadcn"}
							/>
						</Avatar>
					</span>
				</div>
			</SidebarFooter>
		</Sidebar>
	);
}
