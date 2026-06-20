"use client";

import * as React from "react";
import {
	getCategory,
	geCategoryById,
} from "@/stores/ecommerce/category/server";
import { formatDateFromServer } from "@/utils/format/FormatDate";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import { CATEGORY_COLUMN } from "./column";
import { Edit } from "lucide-react";
import DialogForm from "@/components/shared/reausable/DialogShare";
import ButtonCreate from "@/components/shared/button/buttonCreate";
import CategoryForm from "./form/CategoryForm";
import { Loadings } from "@/components/contents/loading/loading-dots";
import { Card } from "@/components/ui/card";

export interface CategoryProps {
	id: number;
	name: string;
	description: string;
	created_at: string;
}
export default function CategoryClient() {
	const [openForm, setOpenForm] = React.useState(false);
	const [editCategory, setEditCategory] = React.useState(false);
	const [selectedCategory, setSelectedCategory] = React.useState<number>(0);

	const { data: CategoryData, isLoading, isError } = getCategory();
	const {
		data: CategoryId,
		isLoading: Loading,
		isError: error,
	} = geCategoryById(selectedCategory);
	if (isLoading) {
		return <Loadings />;
	}
	if (!CategoryData) {
		return <div>No products found.</div>;
	}
	if (isError) {
		return <div>Error loading products.</div>;
	}
	// ===============================
	// Mapping data from api
	// ===============================
	const CATEGORY_DATA: CategoryProps[] =
		CategoryData?.map((item, index) => ({
			id: (item as any).id ?? 0,
			name: (item as any).name ?? "",
			description: (item as any).description ?? "",
			created_at: formatDateFromServer((item as any).created_at),
		})) ?? [];

	return (
		<Card className="p-4 rounded-sm">
			<div>
				<div className="flex justify-end my-4">
					<ButtonCreate onClick={() => setOpenForm(true)} />
				</div>
				<div>
					<TableDataClient
						columns={CATEGORY_COLUMN}
						data={CATEGORY_DATA}
						actions={[
							{
								icon: <Edit />,
								label: "Edit",
								onClick: (row: CategoryProps) => {
									setSelectedCategory(row.id);
									setEditCategory(true);
								},
							},
						]}
					/>
					<DialogForm
						title="Create Category"
						size="2xl"
						open={openForm}
						onOpenChange={setOpenForm}
						content={
							<CategoryForm
								onClose={() => setOpenForm(false)}
								data={undefined}
								isOpen={openForm}
							/>
						}
					/>
				</div>
				{/* Dialog popup form */}
				<DialogForm
					title="Update Category"
					size="2xl"
					open={editCategory}
					onOpenChange={setEditCategory}
					content={
						<CategoryForm
							onClose={() => setEditCategory(false)}
							data={CategoryId}
							isOpen={editCategory}
						/>
					}
				/>
			</div>
		</Card>
	);
}
