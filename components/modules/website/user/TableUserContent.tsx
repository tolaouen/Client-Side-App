"use client";

import * as React from "react";
import { TableCell, TableRow } from "@/components/ui/table";

interface Props {
	id: number;
	user_id: number;
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	gender: React.ReactNode;
	phone: string;
	date_of_birth: React.ReactNode;
	created_at: string;
	role: React.ReactNode;
	action: React.ReactNode;
}

export default function TableUserContent({
	id,
	user_id,
	username,
	first_name,
	last_name,
	email,
	gender,
	date_of_birth,
	phone,
	role,
	created_at,
	action,
}: Props) {
	return (
		<TableRow className="h-14 border-b transition-colors hover:bg-muted/50">
			<TableCell className="w-[50px] text-center border-r font-medium">
				{id}
			</TableCell>

			<TableCell className="w-[50px] text-center">{user_id}</TableCell>

			<TableCell>{username}</TableCell>

			<TableCell>{first_name}</TableCell>

			<TableCell>{last_name}</TableCell>

			<TableCell>{email}</TableCell>

			<TableCell>{gender}</TableCell>

			<TableCell>{phone}</TableCell>
			<TableCell>{date_of_birth}</TableCell>

			<TableCell>{role}</TableCell>

			<TableCell>{created_at}</TableCell>

			<TableCell className="sticky right-0 z-10 w-[110px] bg-background text-center">
				{action}
			</TableCell>
		</TableRow>
	);
}
