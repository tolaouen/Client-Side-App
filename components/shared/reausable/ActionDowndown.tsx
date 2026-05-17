import { Button } from "@/components/ui/button";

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
	icon: React.ReactNode;
	className?: string;
}

export default function ActionDropdown({
	actions,
	icon,
	className,
}: ActionDropdownProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button className={cn(className)} size={"icon"}>{icon}</Button>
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
