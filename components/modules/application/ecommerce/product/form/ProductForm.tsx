"use client";

import React from "react";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormMessage,
} from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";
import { LoadingButton } from "@/components/contents/loading/loading-button";
import {
	ProductSchema,
	ProductDefault,
	ProductUpdate,
} from "@/lib/validate/ecommerce/product";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import { FormSelect } from "@/components/shared/form/FormSelect";
import MutateService from "@/stores/ecommerce/product/useMutateProduct";
import UploadShare from "@/components/shared/UploadShare";
import { getCategory } from "@/stores/ecommerce/category/server";
import { FormArrayInput } from "@/components/shared/form/FormArrayInput";

type ProductProp = {
	onClose: () => void;
	data?: any;
	isOpen?: boolean;
};
export default function ProductForm({ data, onClose, isOpen }: ProductProp) {
	const { CreateProduct, updateProduct } = MutateService.useMutateProduct();
	const { data: CategoryData, isError, isLoading } = getCategory();

	const isEditMode = !!data?.id;
	const form = useForm({
		resolver: zodResolver(isEditMode ? ProductUpdate : ProductSchema),
		mode: "onChange",
		defaultValues: ProductDefault,
	});
	// Select category item
	const categoryOption =
		CategoryData?.map((item) => ({
			label: item.name,
			value: item.id,
		})) ?? [];
	React.useEffect(() => {
		if (!isOpen) return;

		if (isEditMode && data?.id) {
			form.reset({
				name: data.name ?? "",
				price: data.price ?? 0,
				stock: data.stock ?? 0,
				category_id: data.category_id ?? 0,
				code: data.code ?? "",
				size: data.size ?? [],
				description: data.description ?? "",
				is_popular: data.is_popular === 1 || data.is_popular === true,
				is_rating: data.is_rating ?? 0,
			});
		}
	}, [isOpen, isEditMode, data, form]);

	const onSubmit = (values: any) => {
		const payload = {
			...values,
			is_popular: values.is_popular ? 1 : 0,
			is_rating: Number(values.is_rating),
			image: Array.isArray(values.image)
				? values.image
				: values.image
				? [values.image]
				: [],
		};
		// Edit mode and  call payload data
		if (isEditMode && data?.id) {
			updateProduct.mutate(
				{ ...payload, id: data.id },
				{
					onSuccess: () => onClose(),
				},
			);
		} else {
			CreateProduct.mutate(payload, {
				onSuccess: () => onClose(),
			});
		}
	};
	return (
		<div>
			<Card className="rounded-sm p-6">
				<Form {...form}>
					<div className="space-y-6">
						<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-4">
							<FormInput
								type="text"
								require="*"
								control={form.control}
								name="name"
								label="Product Name"
								placeholder="Input Product Name"
							/>
							<FormInput
								type="text"
								require="*"
								control={form.control}
								name="code"
								label="Product Code"
								placeholder="Input Code"
							/>
							<FormInput
								type="number"
								require="*"
								control={form.control}
								name="price"
								label="Price"
								placeholder="Input Product Price"
							/>

							<FormInput
								type="number"
								require="*"
								control={form.control}
								name="stock"
								label="Stock"
								placeholder="Input Product Stock"
							/>
							<FormSelect
								control={form.control}
								name="is_popular"
								require="*"
								label="Popular "
								placeholder="Select Popular"
								options={[
									{
										label: "Yes",
										value: true,
									},
									{
										label: "No",
										value: false,
									},
								]}
							/>
							{/* Select Category */}
							<FormSelect
								control={form.control}
								name="category_id"
								require="*"
								label="Category"
								placeholder="Select Category"
								options={categoryOption}
							/>
							<FormInput
								type="number"
								require="*"
								control={form.control}
								name="is_rating"
								label="Rating Point"
								placeholder="Input Rating"
							/>
							<FormInput
								type="text"
								require="*"
								control={form.control}
								name="description"
								label="description"
								placeholder="Input Description"
							/>
							<FormArrayInput
								control={form.control}
								name="size"
								label="Size"
								placeholder="e.g., 41, 42, 43"
								require="*"
							/>
						</div>
						<div>
							<FormField
								control={form.control}
								name="image"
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
							title="Save Product"
							cancel="Cancel"
							onCancel={() => onClose()}
							loading={<LoadingButton />}
							disabled={
								isEditMode ? updateProduct.isPending : CreateProduct.isPending
							}
							onSubmit={form.handleSubmit(onSubmit)}
						/>
					</div>
				</Form>
			</Card>
		</div>
	);
}
