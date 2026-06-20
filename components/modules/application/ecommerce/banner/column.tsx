import { ColumnDef } from "@/components/shared/table/TableDataClient";
import { bannerProp } from "./BannerClient";

// Column config — edit freely
export const BANNER_COLUMN: ColumnDef<bannerProp>[] = [
	{
		key: "id",
		label: "id",
		width: "50px",
		align: "center",
		sortable: true,
	},
	{
		key: "banner_image",
		label: "Image",
		width: "90px",
		type: "image",
		sortable: false,
	},

	{
		key: "title",
		label: "Title",
		width: "50px",
		sortable: true,
	},
	{
		key: "description",
		label: "Description",
		width: "100px",
		sortable: true,
	},
];
