import { Button } from "@/components/ui/button";
import { CirclePlus, User } from "lucide-react";

interface buttonProps {
	title: string;
}

export default function ButtonCreate({ title }: buttonProps) {
	return (
		<div>
			<Button className="rounded-sm" variant={"secondary"}>
				<User />
				{title}
				<CirclePlus />
			</Button>
		</div>
	);
}
