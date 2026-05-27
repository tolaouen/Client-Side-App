import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface buttonProps {
	title: string;
}

export default function ButtonCreate({ title }: buttonProps) {
	return (
		<div>
			<Button className="rounded-sm py-4" variant={"secondary"}>
				<Plus />
				{title}
			</Button>
		</div>
	);
}
