"use client";

import * as React from "react";
import { Edit, Eye, Trash2, Upload } from "lucide-react";
import { TableDataClient } from "@/components/shared/table/TableDataClient";
import DialogForm from "@/components/shared/reausable/DialogShare";
import ButtonCreate from "../../../../shared/button/buttonCreate";
import ProductForm from "./form/ProductForm";
import { useRouter, useSearchParams } from "next/navigation";

import {
	getProduct,
	getProductById,
	productSearchService,
} from "@/stores/ecommerce/product/server";
import { PRODUCT_COLUMN } from "./column";
import { Loadings } from "@/components/contents/loading/loading-dots";
import { RequestProductData } from "@/types/detail/ecommerce/producttype";
import ProductViewDetail from "./form/ProductView";
import ProductDelete from "@/components/modules/application/ecommerce/product/form/ProductDelete";
import ProductImage from "./form/ProductImage";
import SearchShare from "@/components/shared/form/SearchShare";
import { Card } from "@/components/ui/card";

export interface ProductProps {
	no: number;
	id: number;
	category_id?: number;
	image: string;
	name: string;
	price: number;
	stock: number;
	category?: {
		id: number;
		name: string;
		description: string;
		created_at: string;
	};
	code: string;
	description?: string;
}

export default function ProductClient() {
	const [openForm, setOpenForm] = React.useState(false);
	const [openSubImage, setOpenSubImage] = React.useState(false);
	const [selectedSubImageProductId, setSelectedSubImageProductId] =
		React.useState<number>(0);
	const [editProduct, setEditProduct] = React.useState(false);
	const [selectedProduct, setSelectedProduct] = React.useState<number>(0);
	const [productDelete, setProductDelete] = React.useState(false);
	const [selectedDelData, setSelectedDelData] =
		React.useState<RequestProductData>();
	const [productDetail, setProductDetail] =
		React.useState<RequestProductData>();
	const [openView, setOpenView] = React.useState(false);
	const { data: productData, isLoading, isError } = getProduct();
	const { data: productByIdData } = getProductById(selectedProduct);

	const router = useRouter();
	const searchParams = useSearchParams();

	const keyword = searchParams.get("query") ?? "";

	const handleSearch = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value.trim()) {
			params.set("query", value.trim());
		} else {
			params.delete("query");
		}
		router.replace(`?${params.toString()}`);
	};
	// Reset function
	const handleReset = () => {
		router.replace("?");
	};

	const {
		data: search,
		isLoading: Loading,
		isError: error,
	} = productSearchService(keyword);
	const isSearching = !!keyword?.trim();
	const displayProduct = isSearching ? search ?? [] : productData ?? [];
	const isLoadingData = isSearching ? Loading : isLoading;
	const isErrorData = isSearching ? error : isError;
	if (isLoadingData) {
		return <Loadings />;
	}
	if (!displayProduct) {
		return <div>No products found.</div>;
	}
	if (isErrorData) {
		return <div>Error loading products.</div>;
	}
	// ==================================
	// Mapping data from server display
	// ==================================
	const PRODUCT_DATA: ProductProps[] =
		displayProduct?.map((item, index) => ({
			no: index + 1,
			id: (item as any).id ?? 0,
			code: (item as any).code ?? "",
			category: (item as any).category?.name ?? "",
			image: (item as any).image ?? "",
			name: (item as any).name ?? "",
			price: (item as any).price ?? 0,
			stock: (item as any).stock ?? 0,
		})) ?? [];

	return (
		<Card className="rounded-sm p-4">
			<div>
				<div className="flex items-center justify-between mb-4">
					<SearchShare onSearch={handleSearch} onReset={handleReset} />
					<ButtonCreate onClick={() => setOpenForm(true)} />
				</div>
				{/* Main table data */}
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
							icon: <Upload />,
							label: "Sub Image",
							onClick: (row: ProductProps) => {
								setSelectedSubImageProductId(row.id);
								setOpenSubImage(true);
							},
						},
						{
							icon: <Edit />,
							label: "Edit",
							onClick: (row: ProductProps) => {
								setSelectedProduct(row.id);
								setEditProduct(true);
							},
						},
						{
							icon: <Trash2 className="h-4 w-4" />,
							label: "Delete",
							variant: "destructive",
							onClick: (row: ProductProps) => {
								setSelectedDelData(row as any);
								setProductDelete(true);
							},
						},
					]}
				/>

				{/* Dialog form */}
				<DialogForm
					title="Create Product"
					size="2xl"
					open={openForm}
					onOpenChange={setOpenForm}
					content={
						<ProductForm
							onClose={() => setOpenForm(false)}
							data={undefined}
							isOpen={openForm}
						/>
					}
				/>
				<DialogForm
					title="Update Product"
					size="2xl"
					open={editProduct}
					onOpenChange={setEditProduct}
					content={
						<ProductForm
							onClose={() => setEditProduct(false)}
							data={productByIdData}
							isOpen={editProduct}
						/>
					}
				/>
				{/* View form */}
				<DialogForm
					title="View Product"
					size="2xl"
					open={openView}
					onOpenChange={setOpenView}
					content={<ProductViewDetail data={productDetail} />}
				/>
				{/* Delete Form */}
				<DialogForm
					title="Delete Product"
					size="2xl"
					open={productDelete}
					onOpenChange={setProductDelete}
					content={
						<ProductDelete
							data={selectedDelData as RequestProductData}
							onClose={() => setProductDelete(false)}
						/>
					}
				/>
				{/* Sub Image Form */}
				<DialogForm
					title="Upload Sub Image"
					size="2xl"
					open={openSubImage}
					onOpenChange={setOpenSubImage}
					content={
						<ProductImage
							productId={selectedSubImageProductId}
							onClose={() => setOpenSubImage(false)}
							isOpen={openSubImage}
						/>
					}
				/>
			</div>
		</Card>
	);
}
