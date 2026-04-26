import SideBarShare from "@/components/shared/sidebar";
import { SidebarProvider} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/providers/query-provider";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<QueryProvider>
				<TooltipProvider>	
					<SidebarProvider>
						<SideBarShare />
						<main className="w-full mx-5 my-10">{children}</main>
					</SidebarProvider>
				</TooltipProvider>
			</QueryProvider>
		</div>
	);
}
