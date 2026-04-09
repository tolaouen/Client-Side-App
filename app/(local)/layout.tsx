import SideBarShare from "@/components/shared/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<div>
            <SidebarProvider defaultOpen={true}>
			<SideBarShare />
			<main>
				<SidebarTrigger />
				{children}
			</main>
		</SidebarProvider>
        </div>
	);
}
