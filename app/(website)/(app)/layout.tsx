import NavbarContent from "@/components/shared/navbar-content";
import SideBarShare from "@/components/shared/sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/providers/query-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<QueryProvider>
				<TooltipProvider>
					<SidebarProvider>
						<SideBarShare />
						<SidebarInset>
							<NavbarContent />
							<main className="mx-5 my-20">{children}</main>
						</SidebarInset>
					</SidebarProvider>
				</TooltipProvider>
			</QueryProvider>
		</div>
	);
}
