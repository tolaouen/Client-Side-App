"use client";
import * as React from "react";
import TableUserContent from "@/components/modules/website/user/TableUserContent";
import TableUserHeader from "@/components/modules/website/user/TableUserHeader";
import DialogForm from "@/components/shared/reausable/DialogShare";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye, Trash2 } from "lucide-react";
import { Table, TableCell, TableRow, TableBody } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import HeaderUser from "./Header";
import {
	useGetUserById,
	useGetUserSearch,
	useGetUsers,
} from "@/stores/users/server";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import ActionDropdown from "@/components/modules/website/user/column";
import UserForm from "@/components/modules/website/user/form/UserForm";
import ButtonCreate from "./buttonCreate";
import { formatDateFromServer } from "@/utils/format/FormatDate";
import UserViewDetail from "@/components/modules/website/user/form/UserView";
import { UserRequest } from "@/types/detail/usertype";

export default function TableClient() {
	const [keyword, setKeyword] = React.useState("");
	const [open, setOpen] = React.useState(false);
	const [selectedEditId, setSelectedEditId] = React.useState<number>(0);
	const [viewDetail, setViewDetail] = React.useState<UserRequest>();
	const [openView, setOpenView] = React.useState(false);
	const [openEdit, setOpenEdit] = React.useState(false);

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

	if (isLoading)
		return (
			<div>
				<LoadingContent />
			</div>
		);
	if (isError) return <p>Failed to load users.</p>;
	if (!users) return <p>No users found.</p>;

	const actions = (id: number, view_detail: any) => [
		{
			icon: <Eye />,
			title: "View",
			onClick: () => {
				setViewDetail(view_detail);
				setOpenView(true); // ← separate state
			},
		},
		{
			icon: <Edit />,
			title: "Edit",
			onClick: () => {
				setSelectedEditId(id);
				setOpenEdit(true);
			},
		},
		{
			icon: <Trash2 className="text-red-500" />,
			title: "Delete",
			onClick: () => {
				console.log("Delete");
			},
			className: "text-red-500",
		},
	];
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
							triggers={<></>}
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
							triggers={<></>}
							content={<UserViewDetail data={viewDetail} />}
						/>
						<HeaderUser onSearch={setKeyword} />
					</div>
				</div>
				<div className="w-full min-w-0 rounded-xl border bg-background shadow-sm">
					<div className="h-[600px] overflow-y-auto overflow-x-auto relative">
						<Table className="min-w-max">
							<TableUserHeader
								id="ID"
								user_id="User ID"
								username="Username"
								first_name="First Name"
								last_name="Last Name"
								email="Email"
								gender="Gender"
								phone="Phone"
								date_of_birth="Date of Birth"
								role="Role"
								created_at="Created At"
								action="Action"
							/>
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
														user?.gender === "m"
															? "bg-green-500"
															: user?.gender === "f"
															? "bg-pink-500"
															: "bg-red-400"
													}>
													{user?.gender === "m"
														? "Male"
														: user?.gender === "f"
														? "Female"
														: "N/A"}
												</Badge>
											}
											phone={user?.phone || "N/A"}
											date_of_birth={
												user?.date_of_birth ? (
													new Date(user.date_of_birth)
														.toISOString()
														.split("T")[0]
												) : (
													<div className="text-muted-foreground">N/A</div>
												)
											}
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
											created_at={formatDateFromServer(user?.created_at)}
											action={
												<ActionDropdown actions={actions(user.id, user)} />
											}
										/>
									))
								)}
							</TableBody>
						</Table>
					</div>
				</div>
			</main>
		</Card>
	);
}
