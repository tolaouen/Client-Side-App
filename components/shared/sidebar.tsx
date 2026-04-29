"use client";
import {
	Sidebar,
	SidebarContent,
	SidebarMenu,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarTriggerClose,
	SidebarHeader,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import {
	ChevronDown,
	LayoutDashboard,
	Settings,
	User,
	TrafficCone,
} from "lucide-react";
import {
	Collapsible,
	CollapsibleTrigger,
	CollapsibleContent,
} from "@/components/ui/collapsible";
import { usePathname } from "next/navigation";

export default function AppSidebar() {
	const pathname = usePathname();

	const items = [
		{
			id: 1,
			title: "Dashboard",
			href: "/admin/dashboard",
			icon: <LayoutDashboard />,
			child: [],
		},
		{
			id: 2,
			title: "Management",
			href: "#",
			icon: <TrafficCone />,
			child: [
				{
					id: 1,
					title: "User",
					href: "/admin/user",
					icon: <User />,
				},
			],
		},
		{
			id: 3,
			title: "Settings",
			href: "/admin/settings",
			icon: <Settings />,
			child: [],
		},
	];

	return (
		<Sidebar collapsible="icon">
			<SidebarTriggerClose className="absolute left-70 top-5 flex sm:hidden text-red-500" />
			<SidebarHeader className="px-2 py-4">
				<SidebarTrigger />
			</SidebarHeader>

			<SidebarContent className="px-2 py-4 my-10">
				<SidebarMenu className="space-y-1">
					{items.map((item) => {
						const hasChild = item.child && item.child.length > 0;

						const isParentActive = item.child?.some(
							(child) => pathname === child.href,
						);

						return (
							<SidebarMenuItem key={item.id}>
								{hasChild ? (
									<Collapsible defaultOpen={isParentActive}>
										<CollapsibleTrigger asChild>
											<SidebarMenuButton
												className={`group w-full rounded-md px-3 py-2 flex items-center justify-between ${
													isParentActive
														? "bg-blue-600 text-white"
														: "hover:bg-blue-600 hover:text-white"
												}`}>
												<div className="flex items-center gap-2">
													{item.icon}
													<span className="text-sm font-medium">
														{item.title}
													</span>
												</div>

												<ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
											</SidebarMenuButton>
										</CollapsibleTrigger>

										<CollapsibleContent className="mt-1 space-y-1">
											{item.child?.map((child) => {
												const isChildActive = pathname === child.href;

												return (
													<SidebarMenuButton
														key={child.id}
														asChild
														className="w-full rounded-md py-2 pl-8 pr-3">
														<a
															href={child.href}
															className="flex items-center gap-2">
															{child.icon}
															<span className="text-sm">{child.title}</span>
														</a>
													</SidebarMenuButton>
												);
											})}
										</CollapsibleContent>
									</Collapsible>
								) : (
									<SidebarMenuButton
										asChild
										className={`w-full rounded-md px-3 py-2 ${
											pathname === item.href
												? "bg-blue-600 text-white"
												: "hover:bg-blue-600 hover:text-white"
										}`}>
										<a href={item.href} className="flex items-center gap-2">
											{item.icon}
											<span className="text-sm font-medium">{item.title}</span>
										</a>
									</SidebarMenuButton>
								)}
							</SidebarMenuItem>
						);
					})}
				</SidebarMenu>
			</SidebarContent>
		</Sidebar>
	);
}
