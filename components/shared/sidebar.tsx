"use client";
import {
	Sidebar,
	SidebarContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Home } from "lucide-react";
import Link from "next/link";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "@/components/ui/collapsible";

export default function SideBarShare() {
	const contents = [
		{
      id: 1,
			title: "Your Account",
			href: "/account",
			icon: <Home size={18} />,
		},
		{
      id:2,
			title: "Your Account",
			href: "/account",
			icon: <Home size={18} />,
		},
		
	];
	return (
		<main>
			<section>
				<Sidebar>
					<SidebarHeader>
						<SidebarContent>Your Name</SidebarContent>
					</SidebarHeader>
					<SidebarContent>
						<SidebarMenu>
							{contents.map((content) => (
								<SidebarMenuItem key={content.id}>
									<Link
										href={content.href}
										title={content.title}
										className="flex items-center gap-2">
										<span>{content.icon}</span>
										<span>{content.title}</span>
									</Link>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarContent>
				</Sidebar>
			</section>
		</main>
	);
}
