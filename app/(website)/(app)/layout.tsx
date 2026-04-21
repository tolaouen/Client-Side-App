import SideBarShare from "@/components/shared/sidebar";
import { SidebarProvider,SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/providers/query-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<QueryProvider>
				<TooltipProvider>	
					<SidebarProvider>
						<SideBarShare />
						<SidebarTrigger/>
						<main className="w-full my-10 mx-4">{children}</main>
					</SidebarProvider>
				</TooltipProvider>
			</QueryProvider>
		</div>
	);
}
