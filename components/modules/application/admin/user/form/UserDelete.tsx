"use client";

import React from "react";
import useMutateUser from "@/stores/Admin_portal/users/useMutateUser";
import { UserRequest } from "@/types/detail/admin/usertype";
import { Card } from "@/components/ui/card";
import { ActionButton } from "@/components/shared/reausable/ActionButton";

type DelProps = {
	data: UserRequest | undefined;
	onClose: () => void;
};

export default function UserDelete({ data, onClose }: DelProps) {
	const { deleteUser } = useMutateUser();

	const handleConfirm = async () => {
		if (!data?.id) return;
		try {
			await deleteUser.mutateAsync(data.id);
		} finally {
			onClose();
		}
	};

	// Confirm modal — shown when open
	return (
		<div className="flex flex-col gap-6 items-center">
			<Card className="rounded-sm w-full">
				<div className="flex flex-col items-center">
					<h1 className="text-4xl text-red-600">Confirm deletion</h1>
					<p className="text-lg">
						Are you sure you want to delete the user
						<strong className="mx-1 text-blue-600">{data?.username}</strong>(
						{data?.first_name} {data?.last_name})?
					</p>
				</div>
			</Card>
			<ActionButton
				title="Confirm Delete"
				cancel="Cancel"
				onCancel={() => onClose()}
				loading={deleteUser.isPending}
				disabled={deleteUser.isPending}
				onSubmit={handleConfirm}
			/>
		</div>
	);
}
