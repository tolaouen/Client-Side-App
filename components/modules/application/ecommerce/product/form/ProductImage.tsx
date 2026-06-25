"use client";

import React from "react";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import { LoadingButton } from "@/components/contents/loading/loading-button";
import {
	ProductImageUploadSchema,
	ProductDefault as ProductImageDefault,
} from "@/lib/validate/ecommerce/product_image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import UploadShare from "@/components/shared/UploadShare";
import MutateService from "@/stores/ecommerce/product/useMutateProduct";

type ProductImageProp = {
	onClose: () => void;
	productId: number;
	isOpen?: boolean;
};

export default function ProductImage({
	onClose,
	productId,
	isOpen,
}: ProductImageProp) {
	const { CreateProductImage } = MutateService.ProductImageService();

	const form = useForm({
		resolver: zodResolver(ProductImageUploadSchema),
		mode: "onChange",
		defaultValues: {
			...ProductImageDefault,
			product_id: productId,
		},
	});

	// Sync product_id when productId prop changes
	React.useEffect(() => {
		if (isOpen && productId) {
			form.setValue("product_id", productId);
		}
	}, [isOpen, productId, form]);

	const onSubmit = (values: any) => {
		const payload = {
			...values,
			product_id: productId,
			sub_image: Array.isArray(values.sub_image)
				? values.sub_image
				: values.sub_image
				? [values.sub_image]
				: [],
		};

		CreateProductImage.mutate(payload, {
			onSuccess: () => {
				form.reset({ ...ProductImageDefault, product_id: productId });
				onClose();
			},
		});
	};

	return (
		<div>
			<Card className="rounded-sm p-6">
				<Form {...form}>
					<div className="space-y-6">
						{/* Product ID display */}
						<div className="rounded-lg bg-muted/50 px-4 py-3">
							<p className="text-sm text-muted-foreground">
								Product ID:{" "}
								<span className="font-semibold text-foreground">
									{productId}
								</span>
							</p>
						</div>

						{/* Sub Image Upload */}
						<div>
							<label className="text-sm font-medium mb-2 block">
								Sub Images <span className="text-red-500">*</span>
							</label>
							<FormField
								control={form.control}
								name="sub_image"
								render={({ field }) => (
									<FormItem>
										<FormControl>
											<UploadShare
												accept="image/*"
												multiple
												value={field.value}
												onChange={field.onChange}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>

						<ActionButton
							title="Upload Sub Image"
							cancel="Cancel"
							onCancel={() => onClose()}
							loading={<LoadingButton />}
							disabled={CreateProductImage.isPending}
							onSubmit={form.handleSubmit(onSubmit)}
						/>
					</div>
				</Form>
			</Card>
		</div>
	);
}
