"use client";

import React from "react";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";
import { LoadingButton } from "@/components/contents/loading/loading-button";
import {
	CategoryCreate,
	CategoryDefault,
	CategoryUpdate,
} from "@/lib/validate/ecommerce/category/category";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import useMutateCategory from "@/stores/ecommerce/category/useMutateCategory";

type CategoryProp = {
	onClose: () => void;
	data?: any;
	isOpen?: boolean;
};
export default function CategoryForm({ data, onClose, isOpen }: CategoryProp) {
	const { CreateCategory, updateCategory } = useMutateCategory();

	const isEditMode = !!data?.id;
	const form = useForm({
		resolver: zodResolver(isEditMode ? CategoryUpdate : CategoryCreate),
		mode: "onChange",
		defaultValues: CategoryDefault,
	});
	React.useEffect(() => {
		if (!isOpen) return;

		if (isEditMode && data?.id) {
			form.reset({
				name: data.name ?? "",
				description: data.description ?? "",
			});
		}
	}, [isOpen, isEditMode, data, form]);

	const onSubmit = (values: any) => {
		const payload = {
			...values,
		};
		// Edit mode and  call payload data
		if (isEditMode && data?.id) {
			updateCategory.mutate(
				{ ...payload, id: data.id },
				{
					onSuccess: () => onClose(),
				},
			);
		} else {
			CreateCategory.mutate(payload, {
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
								placeholder="Input Category Name"
							/>
							<FormInput
								type="text"
								require="*"
								control={form.control}
								name="description"
								label="Description"
								placeholder="Input Description"
							/>
						</div>
						<ActionButton
							title="Save Category"
							cancel="Cancel"
							onCancel={() => onClose()}
							loading={<LoadingButton />}
							disabled={
								isEditMode ? updateCategory.isPending : CreateCategory.isPending
							}
							onSubmit={form.handleSubmit(onSubmit)}
						/>
					</div>
				</Form>
			</Card>
		</div>
	);
}
