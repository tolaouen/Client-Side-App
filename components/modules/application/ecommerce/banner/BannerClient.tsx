"use client";

import * as React from "react";
import { getBanner, getBannerById } from "@/stores/ecommerce/banner/server";
import { Loadings } from "@/components/contents/loading/loading-dots";
import { Card } from "@/components/ui/card";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import { BANNER_COLUMN } from "./column";
import { Edit, Trash2 } from "lucide-react";
import ButtonCreate from "@/components/shared/button/buttonCreate";
import DialogForm from "@/components/shared/reausable/DialogShare";
import BannerForm from "./form/BannerForm";

export interface bannerProp {
	id: number;
	title: string;
	description: string;
	banner_image: string;
}

export default function BannerClient() {
	const [openForm, setOpenForm] = React.useState(false);
	const [updateBanner, setUpdateBanner] = React.useState<number>(0);
	const [editBanner, setEditBanner] = React.useState(false);
	const { data: banner, isError, isLoading } = getBanner();

	const { data: banner_id } = getBannerById(updateBanner);

	console.log("data", banner);

	if (isLoading) return <Loadings />;
	if (isError) return "Not Found";

	const BANNER_DATA: bannerProp[] =
		banner?.map((item) => ({
			id: (item as any).id ?? 0,
			title: (item as any).title ?? "",
			description: (item as any).description ?? "",
			banner_image: (item as any).banner_image ?? "",
		})) ?? [];

	return (
		<div>
			<Card className="rounded-sm p-4">
				<div className="flex items-center justify-end mb-2">
					<ButtonCreate onClick={() => setOpenForm(true)} />
				</div>

				<TableDataClient
					columns={BANNER_COLUMN}
					data={BANNER_DATA}
					actions={[
						{
							icon: <Edit />,
							label: "Edit",
							onClick: (row: bannerProp) => {
								setUpdateBanner(row.id);
								setEditBanner(true);
							},
						},
						{
							icon: <Trash2 className="h-4 w-4" />,
							label: "Delete",
							variant: "destructive",
							onClick: () => {},
						},
					]}
				/>
				<DialogForm
					title="Create Banner"
					size="2xl"
					open={openForm}
					onOpenChange={setOpenForm}
					content={
						<BannerForm
							onClose={() => setOpenForm(false)}
							data={undefined}
							isOpen={openForm}
						/>
					}
				/>
				<DialogForm
					title="Create Banner"
					size="2xl"
					open={openForm}
					onOpenChange={setOpenForm}
					content={
						<BannerForm
							onClose={() => setOpenForm(false)}
							data={undefined}
							isOpen={openForm}
						/>
					}
				/>
				<DialogForm
					title="Edit Banner"
					size="2xl"
					open={editBanner}
					onOpenChange={setEditBanner}
					content={
						<BannerForm
							onClose={() => setEditBanner(false)}
							data={banner_id}
							isOpen={openForm}
						/>
					}
				/>
			</Card>
		</div>
	);
}
