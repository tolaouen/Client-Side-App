"use client";
import * as React from "react";
import TableUserContent from "@/components/modules/website/user/TableUserContent";
import DialogForm from "@/components/shared/reausable/DialogShare";
import { Badge } from "@/components/ui/badge";
import {
	Table,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
	TableBody,
} from "@/components/ui/table";
import HeaderUser from "../user/Header";
import { useGetUserSearch, useGetUsers } from "@/stores/users/server";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import ColumnClient from "@/components/modules/website/user/column";
import CreateUserForm from "@/components/modules/website/user/form/CreateUser";
import ButtonCreate from "./buttonCreate";

export default function TableClient() {
	const [keyword, setKeyword] = React.useState("");
	const [open, setOpen] = React.useState(false);

	const { data: users, isLoading, isError } = useGetUsers();
	const {
		data: searchedUsers,
		isLoading: isSearchLoading,
		isError: isSearchError,
	} = useGetUserSearch(keyword);

	const isSearching = !!keyword?.trim();
	const displayUsers = isSearching ? (searchedUsers ?? []) : (users ?? []);
	const isLoadingData = isSearching ? isSearchLoading : isLoading;
	const isErrorData = isSearching ? isSearchError : isError;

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
			<div className="flex justify-between items-center mb-2">
				<div>User List</div>
				<div className="flex gap-2">
					<div>
						<DialogForm
							title="Create User Management"
							width={1000}
							height={400}
							open={open}
							onOpenChange={setOpen}
							triggers={<ButtonCreate title="Create" />}
							content={<CreateUserForm onClose={() => setOpen(false)} />}
						/>
					</div>
					<div>
						<HeaderUser onSearch={setKeyword} />
					</div>
				</div>
			</div>
			<div className="w-full overflow-x-auto rounded-md border h-auto">
				<Table className="border-collapse min-w-max">
					<TableHeader className="bg-blue-600">
						<TableRow>
							<TableHead className="font-bold text-center border-r">
								ID
							</TableHead>
							<TableHead className="font-bold">User ID</TableHead>
							<TableHead className="font-bold">Username</TableHead>
							<TableHead className="font-bold">First Name</TableHead>
							<TableHead className="font-bold">Last Name</TableHead>
							<TableHead className="font-bold">Email</TableHead>
							<TableHead className="font-bold">Gender</TableHead>
							<TableHead className="font-bold">Phone</TableHead>
							<TableHead className="font-bold">Role</TableHead>
							<TableHead className="font-bold">Created At</TableHead>
							<TableHead className="font-bold sticky right-0 z-10 bg-blue-600">
								Action
							</TableHead>
						</TableRow>
					</TableHeader>

					{isLoadingData ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={10}>Loading...</TableCell>
							</TableRow>
						</TableBody>
					) : isErrorData ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={10}>User Not Found.</TableCell>
							</TableRow>
						</TableBody>
					) : displayUsers?.length === 0 ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={10}>No users found</TableCell>
							</TableRow>
						</TableBody>
					) : (
						displayUsers?.map((user, index) => (
							<TableUserContent
								key={user?.id}
								id={user? index + 1 : 0}
								user_id={user?.id}
								username={user?.username}
								first_name={user?.first_name}
								last_name={user?.last_name}
								email={user?.email}
								gender={
									user?.gender == "m" ? (
										<Badge className="bg-green-500">Male</Badge>
									) : (
										<Badge className="bg-pink-500">Female</Badge>
									)
								}
								phone={user?.phone}
								role={
									user?.role_id === 1 ? (
										<Badge className="bg-blue-400">User</Badge>
									) : (
										<Badge className="bg-yellow-400">Admin</Badge>
									)
								}
								created_at={
									user?.date_of_birth
										? new Date(user.date_of_birth).toISOString().split("T")[0]
										: "—"
								}
								action={<ColumnClient />}
							/>
						))
					)}
				</Table>
			</div>
		</main>
	);
}
