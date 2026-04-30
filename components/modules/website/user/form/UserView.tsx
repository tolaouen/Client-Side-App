import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { useGetUserById } from "@/stores/users/server";
import { UserRequest } from "@/types/detail/usertype";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import {
	User,
	Mail,
	CalendarClock,
	PhoneCall,
	UserKey,
	MarsStroke,
	CalendarPlus,
} from "lucide-react";
import TableRow from "@/components/shared/view/TableRow";

type viewProps = {
	data: UserRequest | undefined;
};
export default function UserViewDetail({ data }: viewProps) {
	const { data: user_id, isLoading } = useGetUserById(data?.id as number);
	if (isLoading) return <LoadingContent />;
	return (
		<div className="flex flex-col gap-6">
			<Card className="rounded-sm border-none p-4">
				<div className="flex flex-row justify-between items-center">
					<div className="flex flex-row gap-4 items-center">
						<div>
							<Avatar size="lg">
								<AvatarImage src={"/profile/avatar.jpeg"} alt="Image" />
							</Avatar>
						</div>
						<div>
							<h1 className="text-xl">
								{user_id?.first_name} {user_id?.last_name}
							</h1>
							<small className="text-blue-400 hover:underline text-lg">
								&#x40;{user_id?.username}
							</small>
						</div>
					</div>
					<div>
						{user_id?.is_active === true ? (
							<Badge className="bg-green-500 text-md">Active</Badge>
						) : (
							<Badge className="bg-red-500 text-md">Inactive</Badge>
						)}
					</div>
				</div>
			</Card>
			<div className="flex flex-row gap-2 items-center">
				<User size="32" className="text-green-500 border rounded-full p-1" />
				<h1 className="text-green-400 text-2xl font-bold">Profile Info</h1>
				<h1 className="text-2xl font-bold"># {user_id?.id}</h1>
			</div>
			<Card className="rounded-sm border-none px-4 py-6">
				<div className="lg:grid-cols-3 md:grid-cols-cols-3 sm:grid-cols-2 grid-cols-1 grid gap-10 items-center">
					<TableRow
						label="Email"
						value={user_id?.email}
						icon={<Mail className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Phone Number"
						value={
							user_id?.phone || <p className="text-muted-foreground">N/A</p>
						}
						icon={<PhoneCall className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Data Of Birth"
						value={
							user_id?.date_of_birth ? (
								new Date(user_id?.date_of_birth).toISOString().split("T")[0]
							) : (
								<div className="text-muted-foreground">N/A</div>
							)
						}
						icon={<CalendarPlus className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Gender"
						value={
							<Badge
								className={
									user_id?.gender === "m"
										? "bg-green-500 text-md"
										: user_id?.gender === "f"
										? "bg-pink-500 text-md"
										: "bg-red-400 text-md"
								}>
								{user_id?.gender === "m"
									? "Male"
									: user_id?.gender === "f"
									? "Female"
									: "N/A"}
							</Badge>
						}
						icon={<MarsStroke className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Role Permission"
						value={
							user_id?.role_id === 1 ? (
								<Badge className="bg-blue-400 text-md">User</Badge>
							) : (
								<Badge className="bg-yellow-400 text-md">Admin</Badge>
							)
						}
						icon={<UserKey className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Created At"
						value={
							user_id?.created_at ? (
								new Date(user_id?.created_at).toISOString().split("T")[0]
							) : (
								<div className="text-muted-foreground">N/A</div>
							)
						}
						icon={<CalendarClock className="text-[#0074ff]" />}
					/>
					<TableRow
						label="Updated At"
						value={
							user_id?.updated_at ? (
								new Date(user_id?.updated_at).toISOString().split("T")[0]
							) : (
								<div className="text-muted-foreground">N/A</div>
							)
						}
						icon={<CalendarClock className="text-[#0074ff]" />}
					/>
				</div>
			</Card>
		</div>
	);
}
