"use client";

import Image from "next/image";
import { RequestProductData } from "@/types/detail/ecommerce/producttype";
import { getProductById } from "@/stores/ecommerce/product/server";
import { LoadingContent } from "@/components/contents/loading/loading_content";
import { CalendarIcon } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatDateFromServer } from "@/utils/format/FormatDate";

interface productViewDetailProps {
	data: RequestProductData | undefined;
}

export default function ProductViewDetail({ data }: productViewDetailProps) {
	const { data: productByIdData, isLoading } = getProductById(data?.id as any);

	console.log("data", productByIdData);

	if (isLoading) return <LoadingContent />;

	return (
		<Card className="rounded-lg p-6">
			<div className="flex flex-wrap gap-6 items-start">
				{/* Image */}
				<div className="flex-shrink-0 flex flex-col items-center gap-2">
					<div className="w-40 h-40 rounded-xl border border-border overflow-hidden bg-muted flex items-center justify-center">
						<Image
							src={
								Array.isArray(productByIdData?.image)
									? typeof productByIdData.image[0] === "string"
										? productByIdData.image[0]
										: URL.createObjectURL(productByIdData.image[0] as File)
									: productByIdData?.image ?? "/placeholder.png"
							}
							alt={productByIdData?.name ?? "Product image"}
							width={160}
							height={160}
							className="object-cover w-full h-full"
						/>
					</div>
					<span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-md">
						In Stock
					</span>
					<div>
							
					</div>
				</div>

				{/* Details */}
				<div className="flex-1 min-w-[220px]">
					<p className="text-xs text-muted-foreground mb-1">
						{productByIdData?.category?.name}
					</p>
					<h2 className="text-2xl font-medium mb-1">{productByIdData?.name}</h2>
					<p className="text-xl font-medium mb-5">
						${productByIdData?.price?.toLocaleString()}
					</p>

					{/* Metric cards */}
					<div className="grid grid-cols-5 gap-2 mb-5">
						<div>
							<Card className="rounded-md border-none p-none bg-[#0090e0]">
								<CardHeader className="text-xl">#ID</CardHeader>
								<CardContent className="text-xl">
									{productByIdData?.id}
								</CardContent>
							</Card>
						</div>
						<div>
							<Card className="rounded-md border-none bg-[#4ee71b] p-none">
								<CardHeader className="text-xl">#Code</CardHeader>
								<CardContent className="text-xl">
									{productByIdData?.code}
								</CardContent>
							</Card>
						</div>
						<div>
							<Card className="rounded-md border-none bg-[#e71ba8] p-none">
								<CardHeader className="text-xl">Stock</CardHeader>
								<CardContent className="text-xl">
									{productByIdData?.stock}
								</CardContent>
							</Card>
						</div>
						<div>
							<Card className="rounded-md border-none bg-[#9a59e5] p-none">
								<CardHeader className="text-xl">Category</CardHeader>
								<CardContent className="text-xl">
									{productByIdData?.category?.name}
								</CardContent>
							</Card>
						</div>
						<div>
							<Card className="rounded-md border-none bg-[#e5a959] p-none">
								<CardHeader className="text-xl">Size</CardHeader>
								<CardContent className="text-xl">
									{productByIdData?.size ?? "—"}
								</CardContent>
							</Card>
						</div>
					</div>

					{/* Footer */}
					<div className="border-t border-border pt-4">
						<p className="text-sm text-muted-foreground flex items-center gap-2">
							<CalendarIcon className="w-4 h-4" />
							<span>Added</span>
							{formatDateFromServer(productByIdData?.category?.created_at)}
						</p>
					</div>
				</div>
			</div>
			<div className=" my-10 px-4">
				<p>{productByIdData?.description}</p>
			</div>
		</Card>
	);
}
