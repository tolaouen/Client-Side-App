import { Avatar, AvatarImage, AvatarBadge } from "@/components/ui/avatar";

export default function ProfileShare() {
	return (
		<div>
			<Avatar>
				<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" className="w-none" />
                <AvatarBadge className="bg-green-600 dark:bg-green-800" />
			</Avatar>
		</div>
	);
}
