"use client";

import Image from "next/image";
import { RequestProductData } from "@/types/detail/producttype";
import { getProductById } from "@/stores/ecommerce/product/server";
import TableRow from "@/components/shared/view/TableRow";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import { Layers2, Hash, CircleDollarSign, ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";

interface productViewDetailProps {
	data: RequestProductData | undefined;
}

export default function ProductViewDetail({ data }: productViewDetailProps) {
	const { data: productByIdData, isLoading } = getProductById(data?.id as any);

	console.log("Product: ", productByIdData);
	if (isLoading) {
		return <LoadingContent />;
	}
	return (
		<Card className="rounded-sm p-6">
			<div className="lg:flex-row md:flex-row sm:flex-col flex gap-10 items-center justify-between">
				<div>
					<Image
						src={
							Array.isArray(productByIdData?.image)
								? typeof productByIdData.image[0] === "string"
									? productByIdData.image[0]
									: URL.createObjectURL(productByIdData.image[0] as File)
								: productByIdData?.image ?? "/placeholder.png"
						}
						alt={productByIdData?.name ?? "Product image"}
						width={200}
						height={200}
						className="object-cover rounded-2xl mb-4"
					/>
				</div>

				<div className="lg:grid-cols-2 md:grid-cols2 sm:grid-cols1 grid-cols-1 grid lg:gap-15 md:gap-10 sm:gap-8 gap-4 w-full">
					<TableRow icon={<Hash />} label="ID" value={productByIdData?.id} />
					<TableRow
						icon={<Layers2 />}
						label="Name"
						value={productByIdData?.name}
					/>
					<TableRow
						icon={<CircleDollarSign />}
						label="Price"
						value={productByIdData?.price}
					/>
					<TableRow
						icon={<ShoppingCart />}
						label="Stock"
						value={productByIdData?.stock}
					/>
				</div>
			</div>
		</Card>
	);
}
