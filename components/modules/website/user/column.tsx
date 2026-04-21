import { Button } from "@/components/ui/button";
import { Edit, Eye, Ellipsis } from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ColumnClient() {
	const action = [
		{
            detail: {
				title: "View",
				icon: <Eye />,
			},
        },
		{
            detail: {
				title: "Edit",
				icon: <Edit />,
			},
        }
		
	];
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant={"destructive"}>
					<Ellipsis />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				{action.map((item) => (
					<DropdownMenuItem>
						<span>{item.detail.icon}</span>
						<span>{item.detail.title}</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
