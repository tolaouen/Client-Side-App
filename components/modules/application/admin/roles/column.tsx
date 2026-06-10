import { ColumnDef } from "@/components/shared/table/TableDataClient";
import {RoleProps} from "@/components/modules/application/admin/roles/RoleClient";
// Column config — edit freely
export const CATEGORY_COLUMN: ColumnDef<RoleProps>[] = [
    {
        key: "id",
        label: "Role ID",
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
