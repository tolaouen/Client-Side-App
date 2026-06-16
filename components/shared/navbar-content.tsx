"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "../ui/separator";
import { SidebarTrigger } from "../ui/sidebar";
export default function NavbarContent() {
	return (
		<header className="flex justify-between h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) bg-gradient-to-r from-[#1dd6d085] to-[#00ff0087] py-4 mx-4 rounded-sm sticky">
			<div className="flex items-center gap-1 px-4 lg:gap-2 lg:px-6 ">
				<SidebarTrigger className="-ml-1" />
				<Separator
					orientation="vertical"
					className="mx-2 data-[orientation=vertical]:h-6"
				/>
				<h1 className="text-base font-medium">Admin Portal</h1>
			</div>
			<div className="px-10">
				<div className="flex items-center gap-2">
					<a
						href="https://github.com/tolaouen"
						rel="noopener noreferrer"
						target="_blank"
						className="dark:text-foreground flex items-center gap-2">
						<Avatar>
							<AvatarImage
								src="/profile/github.png"
								alt="@shadcn"
								className="grayscale"
							/>
							<AvatarFallback>CN</AvatarFallback>
						</Avatar>
						GitHub
					</a>
				</div>
			</div>
		</header>
	);
}
