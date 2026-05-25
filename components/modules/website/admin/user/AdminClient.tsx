"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DialogForm from "@/components/shared/reausable/DialogShare";
import { Edit, Eye, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import HeaderUser from "./Header";
import {
	useGetUserById,
	useGetUserSearch,
	useGetUsers,
} from "@/stores/Admin_portal/users/server";
import { Loadings } from "@/components/contents/loading/loading-dots";
import UserForm from "@/components/modules/website/admin/user/form/UserForm";
import ButtonCreate from "./buttonCreate";
import { formatDateFromServer } from "@/utils/format/FormatDate";
import UserViewDetail from "@/components/modules/website/admin/user/form/UserView";
import { UserRequest } from "@/types/detail/usertype";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import { UserColumn } from "@/components/modules/website/admin/user/Columns";
import UserDelete from "@/components/modules/website/admin/user/form/UserDelete";

export interface UserProps {
	id: number;
	user_id: number;
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	gender: string;
	phone: string;
	date_of_birth: string;
	role: string;
	created_at: string;
}

export default function AdminClient() {
	const [open, setOpen] = React.useState(false);
	const [selectedEditId, setSelectedEditId] = React.useState<number>(0);
	const [viewDetail, setViewDetail] = React.useState<UserRequest>();
	const [openView, setOpenView] = React.useState(false);
	const [openEdit, setOpenEdit] = React.useState(false);
	const [openDel, setOpenDel] = React.useState(false);
	const [selectedDelData, setSelectedDelData] = React.useState<UserRequest>();

	const router = useRouter();
	const searchParams = useSearchParams();

	const keyword = searchParams.get("query") ?? "";

	const handleSearch = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value.trim()) {
			params.set("query", value.trim());
		} else {
			params.delete("query");
		}
		router.replace(`?${params.toString()}`); // replace to avoid polluting history
	};
	// Reset function
	const handleReset = () => {
		router.replace("?");
	};

	// API Call
	const { data: users, isLoading, isError } = useGetUsers();
	const { data: user_id } = useGetUserById(selectedEditId);
	const {
		data: searchedUsers,
		isLoading: isSearchLoading,
		isError: isSearchError,
	} = useGetUserSearch(keyword);
	const isSearching = !!keyword?.trim();
	const displayUsers = isSearching ? searchedUsers ?? [] : users ?? [];
	const isLoadingData = isSearching ? isSearchLoading : isLoading;
	const isErrorData = isSearching ? isSearchError : isError;

	if (isLoadingData) return <Loadings />;
	if (isErrorData) return <p>Failed to load users.</p>;

	const actions = [
		{
			icon: <Eye className="h-4 w-4" />,
			label: "View",
			onClick: (row: UserProps) => {
				setViewDetail(row as any);
				setOpenView(true);
			},
		},
		{
			icon: <Edit className="h-4 w-4" />,
			label: "Edit",
			onClick: (row: UserProps) => {
				setSelectedEditId(row.user_id);
				setOpenEdit(true);
			},
		},
		{
			icon: <Trash2 className="h-4 w-4" />,
			label: "Delete",
			onClick: (row: UserProps) => {
				// find the original backend user object by backend id
				const backendUser = displayUsers.find(
					(u: any) => (u as any).id === row.user_id,
				);
				setSelectedDelData((backendUser as any) ?? (row as any));
				setOpenDel(true);
			},
			variant: "destructive" as const,
		},
	];
	const USER_DATA: UserProps[] =
		displayUsers?.map((item, index) => ({
			id: index + 1,
			user_id: (item as any).id ?? 0,
			username: item.username ?? "N/A",
			first_name: item.first_name,
			last_name: item.last_name,
			email: item.email ?? "N/A",
			gender: item.gender === "m" ? "Male" : "Female",
			phone: item.phone ?? "N/A",
			date_of_birth: formatDateFromServer(item.date_of_birth),
			role: item.role_id === 1 ? "User" : "Admin",
			created_at: formatDateFromServer(item.created_at),
		})) ?? [];

	return (
		<Card className="rounded-sm px-5">
			<main>
				<div className="mb-4 flex flex-row justify-between gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div className="text-lg font-semibold">User List</div>

					<div className="flex flex-row gap-2 sm:flex-row sm:items-center">
						{/* Create Form */}
						<DialogForm
							title="Create User Management"
							width={1000}
							height={400}
							open={open}
							onOpenChange={setOpen}
							triggers={<ButtonCreate title="Create" />}
							content={<UserForm onClose={() => setOpen(false)} data={users} />}
						/>
						{/* Update Form */}
						<DialogForm
							title="Update User Management"
							width={1000}
							height={400}
							open={openEdit}
							onOpenChange={setOpenEdit}
							content={
								<UserForm onClose={() => setOpenEdit(false)} data={user_id} />
							}
						/>
						{/* View Detail */}
						<DialogForm
							title="View User Profile"
							width={1200}
							height={400}
							open={openView}
							onOpenChange={setOpenView}
							content={<UserViewDetail data={viewDetail} />}
						/>
						{/* Delete */}
						<DialogForm
							title="Delete User Profile"
							width={800}
							height={400}
							open={openDel}
							onOpenChange={setOpenDel}
							content={
								<UserDelete
									onClose={() => setOpenDel(false)}
									data={selectedDelData}
								/>
							}
						/>

						<HeaderUser onSearch={handleSearch} onReset={handleReset} />
					</div>
				</div>
				<div className="w-full min-w-0 rounded-xl border bg-background shadow-sm">
					<div className="h-auto overflow-y-auto overflow-x-auto relative">
						<TableDataClient<UserProps>
							data={USER_DATA}
							columns={UserColumn}
							displayLimit={20}
							searchFields={[
								"first_name",
								"last_name",
								"email",
								"id",
								"user_id",
							]}
							actions={actions}
						/>
					</div>
				</div>
			</main>
		</Card>
	);
}
