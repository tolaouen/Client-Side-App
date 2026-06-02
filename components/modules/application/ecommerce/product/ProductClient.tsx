"use client";
import * as React from "react";
import { Edit, Eye, Trash2 } from "lucide-react";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import DialogForm from "@/components/shared/reausable/DialogShare";
import ButtonCreate from "../../../../shared/button/buttonCreate";
import ProductForm from "./form/ProductForm";

import { getProduct, getProductById } from "@/stores/ecommerce/product/server";
import { PRODUCT_COLUMN } from "./column";
import { Loadings } from "@/components/contents/loading/loading-dots";
import { RequestProductData } from "@/types/detail/producttype";
import ProductViewDetail from "./form/ProductView";

export interface ProductProps {
	id: number;
	category_id: number;
	image: string;
	name: string;
	price: number;
	stock: number;
	category?: {
		id: number;
		name: string;
		description: string;
	};
}

export default function ProductClient() {
	const [openForm, setOpenForm] = React.useState(false);
	const [selectedProduct, setSelectedProduct] = React.useState<number>(0);
	const [productDetail, setProductDetail] =
		React.useState<RequestProductData>();
	const [openView, setOpenView] = React.useState(false);
	const { data: productData, isLoading, isError } = getProduct();
	const { data: productByIdData } = getProductById(selectedProduct);
	
	if (isLoading) {
		return <Loadings />;
	}
	if (!productData) {
		return <div>No products found.</div>;
	}
	if (isError) {
		return <div>Error loading products.</div>;
	}

	// ==================================
	// Mapping data from server display
	// ==================================
	const PRODUCT_DATA: ProductProps[] =
		productData?.map((item) => ({
			id: (item as any).id ?? 0,
			category_id: (item as any).category_id ?? 0,
			image: (item as any).image ?? "",
			name: (item as any).name ?? "",
			price: (item as any).price ?? 0,
			stock: (item as any).stock ?? 0,
		})) ?? [];

	return (
		<div>
			<div className="flex items-center justify-end mb-4">
				<ButtonCreate onClick={() => setOpenForm(true)} />
			</div>
			<TableDataClient
				columns={PRODUCT_COLUMN}
				data={PRODUCT_DATA}
				actions={[
					{
						icon: <Eye />,
						label: "View",
						onClick: (row: ProductProps) => {
							setProductDetail(row as any);
							setOpenView(true);
						},
					},
					{
						icon: <Edit />,
						label: "Edit",
						onClick: (row) => {
							// Handle edit action
							console.log("Edit", row);
						},
					},
					{
						icon: <Trash2 className="h-4 w-4" />,
						label: "Delete",
						variant: "destructive",
						onClick: (row) => {
							// Handle delete action
							console.log("Delete", row);
						},
					},
				]}
			/>

			{/* Dialog form */}
			<DialogForm
				title="Create Product"
				width={1200}
				height={400}
				open={openForm}
				onOpenChange={setOpenForm}
				content={
					<ProductForm onClose={() => setOpenForm(false)} data={productData} />
				}
			/>
            {/* View form */}
			<DialogForm
				title="View User Profile"
				width={1200}
				height={400}
				open={openView}
				onOpenChange={setOpenView}
				content={<ProductViewDetail data={productDetail} />}
			/>
		</div>
	);
}
