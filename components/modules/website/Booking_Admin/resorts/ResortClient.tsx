"use client";
import * as React from "react";
import { getResort } from "@/stores/booking/resorts/server";
import { Edit, Eye, Trash2 } from "lucide-react";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import { RESORT_COLUMN } from "./Column";
import ResortForm from "@/components/modules/website/Booking_Admin/resorts/form/ResortForm";
import DialogForm from "@/components/shared/reausable/DialogShare";
import { Button } from "@/components/ui/button";
import ButtonCreate from "../../admin/user/buttonCreate";

export interface ResortProps {
	id: number;
	location_id: number;
	name: string;
	full_price: number;
	discount: number;
	wifi_status: string;
	parking: string;
	phone: string;
	status: string;
	time_open: string;
	time_close: string;
	cover_image: string;
}

export const bytesToImageSrc = (bytes: number[]): string => {
	const uint8 = new Uint8Array(bytes);
	const binary = uint8.reduce(
		(acc, byte) => acc + String.fromCharCode(byte),
		"",
	);
	const base64 = btoa(binary);

	// Detect image type from magic bytes
	let mimeType = "image/jpeg"; // default
	if (uint8[0] === 0x89 && uint8[1] === 0x50) mimeType = "image/png";
	else if (uint8[0] === 0x47 && uint8[1] === 0x49) mimeType = "image/gif";
	else if (uint8[0] === 0x52 && uint8[1] === 0x49) mimeType = "image/webp";

	return `data:${mimeType};base64,${base64}`;
};

export default function ResortClient() {
	const [openForm, setOpenForm] = React.useState(false);
	const { data: resortData, isLoading, isError } = getResort();

	if (isLoading) {
		return <LoadingContent />;
	}

	// ==================================
	// Mapping data from server display
	// ==================================
	const RESORT_DATA: ResortProps[] =
		resortData?.map((item) => ({
			id: (item as any).id ?? 0,
			location_id: (item as any).location_id ?? 0,
			name: item.name ?? "",
			full_price: item.full_price ?? 0,
			discount: item.discount ?? 0,
			wifi_status: item.wifi_status ? "Free" : "None",
			parking: item.parking ? "Free" : "Paid",
			phone: item.phone ?? "",
			time_open: item.time_open ?? "",
			status: item.status ? "Available" : "Unavailable",
			time_close: item.time_close ?? "",
			cover_image: Array.isArray(item.cover_image)
				? ""
				: item.cover_image ?? "",
		})) ?? [];

	return (
		<div>
			<div>
				<DialogForm
					title="Create Resort"
					width={1200}
					height={400}
					open={openForm}
					triggers={<ButtonCreate title="Create Resort Management" />}
					onOpenChange={setOpenForm}
					content={<ResortForm data={null} />}
				/>
			</div>
			<div>
				<TableDataClient<ResortProps>
					data={RESORT_DATA}
					columns={RESORT_COLUMN}
					displayLimit={20}
					searchFields={["name", "phone", "parking", "wifi_status"]}
					actions={[
						{
							label: "View",
							icon: <Eye className="h-4 w-4" />,
							onClick: () => {},
						},
						{
							label: "Edit",
							icon: <Edit className="h-4 w-4" />,
							onClick: () => {},
						},
						{
							label: "Delete",
							icon: <Trash2 className="h-4 w-4" />,
							onClick: () => {},
							variant: "destructive",
						},
					]}
				/>
			</div>
		</div>
	);
}
