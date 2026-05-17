import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface DropdownProps {
	actions: {
		key: string;
		title: any;
		icon: React.ReactNode;
		className?: string;
		onClick?: () => void;
	}[];
	icon: React.ReactNode;
	className?: string;
}

export default function DropdownClient({
	actions,
	icon,
	className,
}: DropdownProps) {
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<div className={cn(className)}>{icon}</div>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{actions.map((item) => (
					<DropdownMenuItem key={item.key} onClick={item.onClick}>
						<span className="mr-2">{item.icon}</span>
						<span className={cn(item.className)}>{item.title}</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
