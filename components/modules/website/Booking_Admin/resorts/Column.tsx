import { ColumnDef } from "@/components/shared/table/TableDataClient";
import { ResortProps } from "./ResortClient";

// Column config — edit freely
export const RESORT_COLUMN: ColumnDef<ResortProps>[] = [
	{ key: "id", label: "#ID", width: "50px", align: "center", sortable: true },
	{
		key: "location_id",
		label: "Loc ID",
		width: "50px",
		align: "center",
		sortable: true,
	},

	{
		key: "cover_image",
		label: "Cover",
		width: "90px",
		type: "image",
		sortable: false,
	},
	{ key: "name", label: "Name", width: "160px", sortable: true },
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
		badgeVariants: { Free: "default", None: "destructive" },
		badgeClasses: {
			Free: "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
			None: "bg-red-600",
		},
	},
	{
		key: "parking",
		label: "Parking",
		width: "90px",
		type: "badge",
		badgeVariants: { Free: "secondary", Paid: "destructive", None: "outline" },
		badgeClasses: {
			Free: "bg-sky-100 text-sky-700 border-sky-200",
			Paid: "text-red-600 border-red-300",
		},
	},
	{
		key: "status",
		label: "STATUS",
		width: "110px",
		type: "badge",
		badgeVariants: { Available: "secondary", Unavailable: "destructive" },
		badgeClasses: {
			Available:
				"bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
			Unavailable: "",
		},
	},
];
