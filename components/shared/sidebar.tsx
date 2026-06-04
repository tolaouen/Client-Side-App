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
	SidebarFooter,
} from "@/components/ui/sidebar";
import {
	ChevronDown,
	Settings,
	User,
	LayoutGrid,
	FolderDot,
	Gauge,
	Bolt,
	ChevronsUpDown,
	LogOutIcon,
	Sun,
	Cog,
	ShoppingBag,
	SquareCheckBig,
	ShoppingBasket,
} from "lucide-react";
import {
	Collapsible,
	CollapsibleTrigger,
	CollapsibleContent,
} from "@/components/ui/collapsible";
import { usePathname } from "next/navigation";
import { tokenStore } from "@/stores/token";
import { useGetUserById } from "@/stores/Admin_portal/users/server";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DropdownClient from "@/components/shared/reausable/DropdownClient";
import { ThemeSwitchMode } from "@/components/shared/reausable/ThemSwitchMode";
import { LogoutButton } from "@/components/modules/auth/signout-mode";

export default function AppSidebar() {
	const pathname = usePathname();

	const token = tokenStore.getAccessToken();
	const userId = token ? JSON.parse(atob(token.split(".")[1])).sub : null;
	const { data: currentUser } = useGetUserById(Number(userId));

	// adjust role_id based on your roles table
	const userRole = currentUser?.role_id === 1 ? "admin" : "user";

	const items = [
		{
			id: 1,
			title: "Dashboard",
			href: "/dashboard",
			icon: <Gauge />,
			roles: ["admin", "user"],
			child: [],
		},
		{
			id: 2,
			title: "Manages",
			href: "#",
			icon: <Cog />,
			roles: ["user"],
			child: [
				{
					id: 1,
					title: "Users",
					href: "/admin/user",
					icon: <User />,
					roles: ["user"],
				},
				{
					id: 2,
					title: "Roles",
					href: "/admin/role",
					icon: <Bolt />,
					roles: ["user"],
				},
			],
		},
		// {
		// 	id: 3,
		// 	title: "Applications",
		// 	href: "#",
		// 	icon: <LayoutGrid />,
		// 	roles: ["admin", "user"],
		// 	child: [
		// 		{
		// 			id: 1,
		// 			title: "Resort",
		// 			href: "/booking_admin/resorts",
		// 			icon: <FolderDot />,
		// 			roles: ["admin", "user"],
		// 		},

		// 	],
		// },
		{
			id: 4,
			title: "E-commerce",
			href: "#",
			icon: <ShoppingBag />,
			roles: ["admin", "user"],
			child: [
				{
					id: 1,
					title: "Products",
					href: "/ecommerce/product",
					icon: <ShoppingBasket />,
					roles: ["admin", "user"],
				},
				{
					id: 2,
					title: "Categories",
					href: "/ecommerce/category",
					icon: <SquareCheckBig />,
					roles: ["admin", "user"],
				},
			],
		},
		{
			id: 5,
			title: "Settings",
			href: "/admin/settings",
			icon: <Settings />,
			roles: ["admin", "user"],
			child: [],
		},
	];

	const action = [
		{
			key: "1",
			icon: <Sun />,
			title: <ThemeSwitchMode />,
		},
		{
			key: "2",
			icon: <LogOutIcon className="text-red-500" />,
			title: <LogoutButton />,
			className: "text-red-500",
		},
	];

	const filteredItems = items
		.filter((item) => item.roles.includes(userRole))
		.map((item) => ({
			...item,
			child: item.child.filter((child) => child.roles.includes(userRole)),
		}));

	return (
		<Sidebar collapsible="icon">
			<SidebarTriggerClose className="absolute left-70 top-5 flex sm:hidden text-red-500" />
			<SidebarHeader className="px-2 py-4">
				<SidebarTrigger />
			</SidebarHeader>

			<SidebarContent className="px-2 py-4 my-10">
				<SidebarMenu className="space-y-1">
					{filteredItems.map((item) => {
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
											{item.child?.map((child) => (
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
											))}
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
			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem>
						<Collapsible>
							<CollapsibleTrigger asChild>
								<SidebarMenuButton
									size="lg"
									className="gap-2 p-2 group-data-[collapsible=icon]:!size-12 group-data-[collapsible=icon]:!p-0 group-data-[collapsible=icon]:justify-start  ">
									<Avatar className="h-8 w-8 shrink-0 rounded-lg">
										<AvatarImage
											src="https://github.com/shadcn.png"
											alt="@shadcn"
										/>
										<AvatarFallback>OT</AvatarFallback>
									</Avatar>

									<div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
										<span className="truncate font-medium">
											{currentUser?.first_name} {currentUser?.last_name}
										</span>
										<span className="truncate text-xs text-muted-foreground">
											{currentUser?.email}
										</span>
									</div>

									<div>
										<DropdownClient
											actions={action}
											icon={<ChevronsUpDown />}
										/>
									</div>
								</SidebarMenuButton>
							</CollapsibleTrigger>
						</Collapsible>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
