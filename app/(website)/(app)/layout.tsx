import NavbarContent from "@/components/shared/navbar-content";
import { AppSidebar } from "@/components/shared/MenuBare/app-sidebar";
// import SideBarShare from "@/components/shared/sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/providers/query-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<QueryProvider>
				<TooltipProvider>
					<SidebarProvider>
						{/* <SideBarShare /> */}
						<AppSidebar />
						<SidebarInset>
							<NavbarContent />
							<main className="mx-5 my-6">{children}</main>
						</SidebarInset>
					</SidebarProvider>
				</TooltipProvider>
			</QueryProvider>
		</div>
	);
}
