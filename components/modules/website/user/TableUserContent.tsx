"use client";
import * as React from "react";
import { TableCell, TableBody, TableRow } from "@/components/ui/table";
interface Props {
	id: number;
	user_id: number;
	username: string;
	first_name: string;
	last_name: string;
	email: string;
	gender: React.ReactNode;
	phone: string;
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
	phone,
	role,
	created_at,
	action,
}: Props) {
	const cells = [username, first_name, last_name, email, gender, phone, role, created_at];

	return (
		<TableBody className="border-b">
			<TableRow>
				<TableCell className="text-center border-r">{id}</TableCell>
				<TableCell className="text-center w-[40px]">{user_id}</TableCell>
				{cells.map((cell, i) => (
					<TableCell key={i}>{cell}</TableCell>
				))}
				{/* Action cell — no highlight */}
				<TableCell className="sticky right-0 z-10">{action}</TableCell>
			</TableRow>
		</TableBody>
	);
}
