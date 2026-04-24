"use client";
import * as React from "react";
import { TableCell, TableBody, TableRow } from "@/components/ui/table";
interface Props {
	id: string;
	username: string;
	full_name: string;
	email: string;
	phone: string;
	created_at: string;
	role: React.ReactNode;
	action: React.ReactNode;
}

export default function TableUserContent({
	id,
	username,
	full_name,
	email,
	phone,
	role,
	created_at,
	action,
}: Props) {
	const cells = [id, username, full_name, email, phone, role, created_at];

	return (
		<TableBody>
			<TableRow>
				{cells.map((cell, i) => (
					<TableCell key={i}>{cell}</TableCell>
				))}
				{/* Action cell — no highlight */}
				<TableCell className="sticky right-0 z-10">{action}</TableCell>
			</TableRow>
		</TableBody>
	);
}
