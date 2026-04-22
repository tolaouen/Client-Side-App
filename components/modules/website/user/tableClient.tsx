"use client";
import * as React from "react";
import TableUserContent from "@/components/modules/website/user/TableUserContent";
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

export default function TableClient() {
	const [keyword, setKeyword] = React.useState("");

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
			<div>
				<HeaderUser onSearch={setKeyword} />
			</div>
			<div className="border rounded-sm">
				<Table>
					<TableHeader className="bg-blue-600">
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

					{isLoadingData ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={6}>Loading...</TableCell>
							</TableRow>
						</TableBody>
					) : isErrorData ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={6}>User Not Found.</TableCell>
							</TableRow>
						</TableBody>
					) : displayUsers?.length === 0 ? (
						<TableBody>
							<TableRow>
								<TableCell colSpan={6}>No users found</TableCell>
							</TableRow>
						</TableBody>
					) : (
						displayUsers?.map((user) => (
							<TableUserContent
								key={user?.id}
								id={user?.id as any}
								username={user?.username}
								email={user?.email}
								phone={user?.phone}
								role={user?.role_id === 1 ? "User" : "Admin"}
								action={<ColumnClient />}
							/>
						))
					)}
				</Table>
			</div>
		</main>
	);
}
