import { Button } from "@/components/ui/button";
import { Ellipsis } from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface ActionDropdownProps {
	actions: {
		title: string;
		icon: React.ReactNode;
		className?: string;
		onClick?: () => void;
	}[];
}

export default function ActionDropdown({ actions }: ActionDropdownProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant={"destructive"}
					className="rounded-full bg-destructive text-white">
					<Ellipsis />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{actions.map((item) => (
					<DropdownMenuItem key={item.title} onClick={item.onClick}>
						<span className="mr-2">{item.icon}</span>
						<span className={cn(item.className)}>{item.title}</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
