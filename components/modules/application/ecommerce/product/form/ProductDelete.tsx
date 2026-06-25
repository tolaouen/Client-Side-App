"use client";

import MutateService from "@/stores/ecommerce/product/useMutateProduct";
import { Card } from "@/components/ui/card";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { RequestProductData } from "@/types/detail/ecommerce/producttype";

type DelProps = {
	data: RequestProductData;
	onClose: () => void;
};

export default function ProductDelete({ data, onClose }: DelProps) {
	const { deleteProduct } = MutateService.useMutateProduct();

	const handleConfirm = async () => {
		if (!data?.id) return;
		try {
			await deleteProduct.mutateAsync(data.id);
		} finally {
			onClose();
		}
	};

	// Confirm modal — shown when open
	return (
		<div className="flex flex-col gap-6 items-center">
			<Card className="rounded-sm w-full">
				<div className="flex flex-col items-center">
					<h1 className="text-4xl text-red-600">Confirm deletion</h1>
					<p className="text-lg">
						Are you sure you want to delete the product?
						<strong className="mx-1 text-blue-600">{data?.name}</strong>
					</p>
					<strong className="mx-1 text-red-600">{data?.code}</strong>
				</div>
			</Card>
			<ActionButton
				title="Confirm Delete"
				cancel="Cancel"
				onCancel={() => onClose()}
				loading={deleteProduct.isPending}
				disabled={deleteProduct.isPending}
				onSubmit={handleConfirm}
			/>
		</div>
	);
}
