import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface buttonProps {
	title?: string;
	onClick?: () => void;
}

export default function ButtonCreate({ title, onClick }: buttonProps) {
	return (
		<div>
			<Button className="rounded-sm py-4" variant={"secondary"} onClick={onClick}>
				<Plus />
				{title}
			</Button>
		</div>
	);
}
