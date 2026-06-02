import { ColumnDef } from "@/components/shared/table/TableDataClient";
import { ProductProps } from "./ProductClient";


// Column config — edit freely
export const PRODUCT_COLUMN: ColumnDef<ProductProps>[] = [
    { key: "id", label: "#ID", width: "50px", align: "center", sortable: true },
    {
        key: "category_id",
        label: "CAT ID",
        width: "50px",
        align: "center",
        sortable: true,
    },
    {
        key: "image",
        label: "Image",
        width: "90px",
        type: "image",
        sortable: false,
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
