"use client";

import { TableDataClient } from "@/components/shared/table/TableDataClient";
import { getRole } from "@/stores/Admin_portal/roles/server";
import { formatDateFromServer } from "@/utils/format/FormatDate";
import { ROLE_COLUMN } from "./column";
import { Loadings } from "@/components/contents/loading/loading-dots";
import { Card } from "@/components/ui/card";

export interface RoleProps {
	id: number;
	name: string;
	description: string;
	created_at: string;
}

export default function RoleClient() {
	const { data: roles, isLoading, isError } = getRole();

	// Show loading state
	if (isLoading) return <Loadings />;
	if (isError)
		return <div className="p-4 text-red-500">Error loading roles</div>;

	const ROLE_DATA: RoleProps[] =
		roles?.map((item) => ({
			id: item.id ?? 0,
			name: item.name ?? "N/A",
			description: item.description ?? "N/A",
			created_at: formatDateFromServer(item.created_at ?? ""),
		})) ?? [];

	const actions = [{}];

	return (
		<Card className="rounded-sm p-4">
			<div>
				<TableDataClient<RoleProps> data={ROLE_DATA} columns={ROLE_COLUMN} />
			</div>
		</Card>
	);
}
