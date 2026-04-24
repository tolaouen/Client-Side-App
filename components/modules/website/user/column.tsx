import { Button } from "@/components/ui/button";
import { Edit, Eye, Ellipsis, Trash2 } from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function ColumnClient() {
	const action = [
		{
			id: 1,
			detail: {
				title: "View",
				icon: <Eye />,
			},
		},
		{
			id: 2,
			detail: {
				title: "Edit",
				icon: <Edit />,
			},
		},
		{
			id: 3,
			detail: {
				title: "Delete",
				className: "text-red-500",
				icon: <Trash2 className="text-red-500" />,
			},
		},
	];
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant={"destructive"} className="rounded-full bg-destructive text-white">
					<Ellipsis />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{action.map((item) => (
					<DropdownMenuItem key={item.id}>
						<span className="mr-2">{item.detail.icon}</span>
						<span className={cn(item.detail.className)}>
							{item.detail.title}
						</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
