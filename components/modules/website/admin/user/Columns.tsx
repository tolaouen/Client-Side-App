import { ColumnDef } from "@/components/shared/table/TableDataClient";
import {UserProps} from "@/components/modules/website/admin/user/AdminClient";

export const UserColumn: ColumnDef<UserProps>[] = [
    { key: "id", label: "#ID", width: "50px", align: "center", sortable: true },
    {
        key: "user_id",
        label: "USER ID",
        width: "50px",
        align: "center",
        sortable: true,
    },
    {
        key: "username",
        label: "USERNAME",
        width: "160px",
        align: "left",
        sortable: true,
    },
    {
        key: "first_name",
        label: "FIRST NAME",
        width: "160px",
        align: "left",
        sortable: true,
    },
    {
        key: "last_name",
        label: "LAST NAME",
        width: "160px",
        align: "left",
        sortable: true,
    },
    {
        key: "email",
        label: "EMAIL",
        width: "200px",
        align: "left",
        sortable: true,
    },
    {
        key: "gender",
        label: "GENDER",
        width: "160px",
        type: "badge",
        badgeVariants:{Male: "default", Female: "default"},
        badgeClasses: {
			Male: "bg-[#00ce63] border-[#00ce63] text-white",
			Female: "bg-[#ff00ab] border-[#ff00ab] text-white",
		},

    },
    {
        key: "phone",
        label: "phone",
        width: "160px",
        align: "center",
        sortable: true,
    },
    {
        key: "role",
        label: "role",
        width: "60px",
        type: "badge",
        badgeVariants:{User: "default", Admin: "default"},
        badgeClasses: {
		    User: "bg-[#13e72c] border-[#13e72c] text-white",
			Admin: "bg-[#00ddff] border-[#00ddff] text-white",
		},
    },
    {
        key: "created_at",
        label: "CREATE AT",
        width: "160px",
        align: "center",
        sortable: true,
    }

]