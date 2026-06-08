import { ColumnDef } from "@/components/shared/table/TableDataClient";
import { CategoryProps } from "./CategoryClient";

// Column config — edit freely
export const CATEGORY_COLUMN: ColumnDef<CategoryProps>[] = [
	{
		key: "id",
		label: "#Cate Id",
		width: "50px",
		align: "center",
		sortable: true,
	},

	{
		key: "name",
		label: "Name",
		width: "50px",
		sortable: true,
	},
	{
		key: "description",
		label: "Description",
		width: "100px",
		sortable: true,
	},
	{ key: "created_at", label: "Created At", width: "160px", sortable: true },
];
