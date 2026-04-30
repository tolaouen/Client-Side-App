import { TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface TableProp {
	id: string;
	user_id: string;
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	date_of_birth: string;
	gender: string;
	phone: string;
	role: string;
	created_at: string;
	action: React.ReactNode;
}

export default function TableUserHeader({
	id,
	user_id,
	username,
	first_name,
	last_name,
	email,
	gender,
	phone,
	date_of_birth,
	role,
	created_at,
	action,
}: TableProp) {
	return (
		<>
			<TableHeader className="sticky top-0 z-10 bg-blue-500">
				<TableRow>
					<TableHead className="w-[50px] text-center border-r font-semibold">
						{id}
					</TableHead>
					<TableHead className="w-[70px] font-semibold text-center">
						{user_id}
					</TableHead>
					<TableHead className="font-semibold ">{username}</TableHead>
					<TableHead className="font-semibold ">
						{first_name}
					</TableHead>
					<TableHead className="font-semibold ">
						{last_name}
					</TableHead>
					<TableHead className="font-semibold ">{email}</TableHead>
					<TableHead className="font-semibold">{gender}</TableHead>
					<TableHead className="font-semibold">{phone}</TableHead>
					<TableHead className="font-semibold">
						{date_of_birth}
					</TableHead>
					<TableHead className="font-semibold">{role}</TableHead>
					<TableHead className="font-semibold">
						{created_at}
					</TableHead>
					<TableHead className="sticky right-0 z-30 w-[110px] text-center font-semibold">
						{action}
					</TableHead>
				</TableRow>
			</TableHeader>
		</>
	);
}
