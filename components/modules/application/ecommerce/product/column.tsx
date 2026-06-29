import { ColumnDef } from "@/components/shared/table/TableDataClient";
import { ProductProps } from "./ProductClient";

// Column config — edit freely
export const PRODUCT_COLUMN: ColumnDef<ProductProps>[] = [
	{ key: "no", label: "#No", width: "50px", align: "center", sortable: true },
	{ key: "id", label: "ID", width: "50px", align: "center", sortable: true },
	{
		key: "code",
		label: "Code",
		width: "50px",
		sortable: true,
	},
	{
		key: "image",
		label: "Image",
		width: "90px",
		type: "image",
		sortable: false,
	},
	{
		key: "category",
		label: "Category",
		width: "100px",
		sortable: true, 
	},

	{ key: "name", label: "Name", width: "160px", sortable: true },
	{
		key: "price",
		label: "Price",
		width: "100px",
		type: "currency",
		sortable: true,
	},
	{
		key: "stock",
		label: "Stock",
		width: "100px",
		type: "number",
		sortable: true,
	},
];
