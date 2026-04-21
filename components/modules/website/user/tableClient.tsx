"use client";
import TableUserContent from "@/components/modules/website/user/TableUserContent";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Eye, Edit } from "lucide-react";
import { useGetUsers } from "@/stores/users/useMutateUser";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import ColumnClient from "@/components/modules/website/user/column";

export default function TableClient() {
	const { data: users, isLoading, isError } = useGetUsers();

	if (isLoading)
		return (
			<div>
				<LoadingContent />
			</div>
		);
	if (isError) return <p>Failed to load users.</p>;
	if (!users) return <p>No users found.</p>;
	return (
		<main>
			<div className="flex flex-row justify-between mb-5">
				<div>
					<h1>User List</h1>
				</div>
				<div className="flex items-center">
					<Input
						placeholder="Search........"
						className="rounded-sm"
						type="search"
					/>
					<Button
						variant="secondary"
						className="ml-2 bg-blue-600 text-white rounded-sm">
						<Search />
					</Button>
				</div>
			</div>
			<div className="border rounded-sm">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead className="font-bold text-center border-r ">
								ID
							</TableHead>
							<TableHead className="font-bold">Username</TableHead>
							<TableHead className="font-bold">Email</TableHead>
							<TableHead className="font-bold">Phone</TableHead>
							<TableHead className="font-bold">Role</TableHead>
							<TableHead className="font-bold">Action</TableHead>
						</TableRow>
					</TableHeader>

					{users.map((user) => (
						<TableUserContent
							key={user?.id}
							id={user?.id as any}
							username={user?.username}
							email={user?.email}
							phone={user?.phone}
							role={user?.role_id === 1 ? "User" : "Admin"}
							action={<ColumnClient />}
						/>
					))}
				</Table>
			</div>
		</main>
	);
}
