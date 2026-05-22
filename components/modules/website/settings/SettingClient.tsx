"use client";

import {
	ColumnDef,
	TableDataClient,
} from "@/components/shared/table/TableDataClient";
import { Eye, Pencil, Trash2 } from "lucide-react";

interface Space {
	id: number;
	location_id: number;
	name: string;
	full_price: number;
	discount: number;
	wifi_status: string;
	parking: string;
	phone: string;
	time_open: string;
	time_close: string;
	cover_image: string;
}

const SAMPLE_DATA: Space[] = Array.from({ length: 30 }, (_, i) => ({
	id: i + 1,
	location_id: 100 + i,
	name:
		[
			"The Brew Lab",
			"Nomad Desk",
			"Cloud Nine Café",
			"Pixel Hub",
			"The Loft",
			"Base Camp",
		][i % 6] + (i > 5 ? ` ${i + 1}` : ""),
	full_price: [9, 12, 18, 25, 15, 20][i % 6],
	discount: [0, 10, 20, 5, 0, 15][i % 6],
	wifi_status: i % 4 === 3 ? "Unavailable" : "Available",
	parking: ["Free", "Paid", "None"][i % 3],
	phone: `+855 ${10 + i} 345 ${600 + i}`,
	time_open: ["06:30", "07:00", "08:00", "09:00"][i % 4],
	time_close: ["20:00", "21:00", "22:00", "23:00"][i % 4],
	cover_image: `https://images.unsplash.com/photo-155411881${
		i % 9
	}-1e0d58224f24?w=80&h=60&fit=crop`,
}));

// Column config — edit freely
const SPACE_COLUMNS: ColumnDef<Space>[] = [
	{ key: "id", label: "#ID", width: "50px", align: "center", sortable: true },
	{
		key: "location_id",
		label: "Loc ID",
		width: "50px",
		align: "center",
		sortable: true,
	},
	{ key: "name", label: "Name", width: "160px", sortable: true },
	{
		key: "cover_image",
		label: "Cover",
		width: "90px",
		type: "image",
		sortable: false,
	},
	{
		key: "full_price",
		label: "Price",
		width: "80px",
		type: "currency",
		sortable: true,
	},
	{
		key: "discount",
		label: "Discount",
		width: "70px",
		type: "percent",
		sortable: true,
	},
	{ key: "phone", label: "Phone", width: "145px" },
	{ key: "time_open", label: "Opens", width: "80px", type: "time" },
	{ key: "time_close", label: "Closes", width: "80px", type: "time" },
	{
		key: "wifi_status",
		label: "WiFi",
		width: "110px",
		type: "badge",
		badgeVariants: { Available: "default", Unavailable: "destructive" },
		badgeClasses: {
			Available:
				"bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
			Unavailable: "",
		},
	},
	{
		key: "parking",
		label: "Parking",
		width: "90px",
		type: "badge",
		badgeVariants: { Free: "secondary", Paid: "outline", None: "outline" },
		badgeClasses: {
			Free: "bg-sky-100 text-sky-700 border-sky-200",
			Paid: "text-amber-600 border-amber-300",
		},
	},
];

export default function SettingClient() {
	const handleView = (row: Space) => alert(`View: ${row.name}`);
	const handleEdit = (row: Space) => alert(`Edit: ${row.name}`);
	const handleDelete = (row: Space) => alert(`Delete: ${row.name}`);

	return (
		<div className="w-full">
			<TableDataClient<Space>
				data={SAMPLE_DATA}
				columns={SPACE_COLUMNS}
				displayLimit={20}
				searchFields={["name", "phone", "parking", "wifi_status"]}
				actions={[
					{
						label: "View",
						icon: <Eye className="h-4 w-4" />,
						onClick: handleView,
					},
					{
						label: "Edit",
						icon: <Pencil className="h-4 w-4" />,
						onClick: handleEdit,
					},
					{
						label: "Delete",
						icon: <Trash2 className="h-4 w-4" />,
						onClick: handleDelete,
						variant: "destructive",
					},
				]}
			/>
		</div>
	);
}
