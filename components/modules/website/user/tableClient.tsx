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
	const displayUsers = isSearching ? searchedUsers ?? [] : users ?? [];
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
			<div className="mb-4 flex flex-row justify-between gap-3 sm:flex-row sm:items-center sm:justify-between">
				<div className="text-lg font-semibold">User List</div>

				<div className="flex flex-row gap-2 sm:flex-row sm:items-center">
					<DialogForm
						title="Create User Management"
						width={1000}
						height={400}
						open={open}
						onOpenChange={setOpen}
						triggers={<ButtonCreate title="Create" />}
						content={<CreateUserForm onClose={() => setOpen(false)} />}
					/>

					<HeaderUser onSearch={setKeyword} />
				</div>
			</div>
			<div className="w-full min-w-0 rounded-xl border bg-background shadow-sm">
				<div className="w-full max-w-full overflow-x-auto overflow-y-auto">
					<Table>
						<TableHeader className="sticky top-0 z-20 bg-blue-600">
							<TableRow className="hover:bg-blue-600">
								<TableHead className="w-[50px] text-center border-r font-semibold text-white">
									ID
								</TableHead>
								<TableHead className="w-[70px] font-semibold text-center text-white">
									User ID
								</TableHead>
								<TableHead className="font-semibold text-white">
									Username
								</TableHead>
								<TableHead className="font-semibold text-white">
									First Name
								</TableHead>
								<TableHead className="font-semibold text-white">
									Last Name
								</TableHead>
								<TableHead className="font-semibold text-white">
									Email
								</TableHead>
								<TableHead className="font-semibold text-white">
									Gender
								</TableHead>
								<TableHead className="font-semibold text-white">
									Phone
								</TableHead>
								<TableHead className="font-semibold text-white">Role</TableHead>
								<TableHead className="font-semibold text-white">
									Created At
								</TableHead>
								<TableHead className="sticky right-0 z-30 w-[110px] bg-blue-600 text-center font-semibold text-white">
									Action
								</TableHead>
							</TableRow>
						</TableHeader>

						<TableBody>
							{isLoadingData ? (
								<TableRow>
									<TableCell
										colSpan={11}
										className="h-32 text-center text-muted-foreground">
										Loading users...
									</TableCell>
								</TableRow>
							) : isErrorData ? (
								<TableRow>
									<TableCell
										colSpan={11}
										className="h-32 text-center text-red-500">
										User not found.
									</TableCell>
								</TableRow>
							) : displayUsers?.length === 0 ? (
								<TableRow>
									<TableCell
										colSpan={11}
										className="h-32 text-center text-muted-foreground">
										No users found.
									</TableCell>
								</TableRow>
							) : (
								displayUsers?.map((user, index) => (
									<TableUserContent
										key={user?.id}
										id={index + 1}
										user_id={user?.id}
										username={user?.username}
										first_name={user?.first_name}
										last_name={user?.last_name}
										email={user?.email}
										gender={
											<Badge
												className={
													user?.gender === "m" ? "bg-green-500" : "bg-pink-500"
												}>
												{user?.gender === "m" ? "Male" : "Female"}
											</Badge>
										}
										phone={user?.phone || "—"}
										role={
											<Badge
												className={
													user?.role_id === 1
														? "bg-blue-500"
														: "bg-yellow-400 text-black"
												}>
												{user?.role_id === 1 ? "User" : "Admin"}
											</Badge>
										}
										created_at={
											user?.date_of_birth
												? new Date(user.date_of_birth)
														.toISOString()
														.split("T")[0]
												: "—"
										}
										action={<ColumnClient />}
									/>
								))
							)}
						</TableBody>
					</Table>
				</div>
			</div>
		</main>
	);
}
