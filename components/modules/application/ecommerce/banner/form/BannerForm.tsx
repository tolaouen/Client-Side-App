"use client";

import React from "react";
import {
	Form,
	FormField,
	FormItem,
	FormControl,
	FormMessage,
} from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";
import { LoadingButton } from "@/components/contents/loading/loading-button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import UploadShare from "@/components/shared/UploadShare";
import {
	BannerSchemas,
	BannerUpdate,
	BannerDefault,
	BannerType,
} from "@/lib/validate/ecommerce/banner";
import BannerService from "@/stores/ecommerce/banner/useMutateBanner";

type BannerProp = {
	onClose: () => void;
	data?: any;
	isOpen?: boolean;
};

export default function BannerForm({ data, isOpen, onClose }: BannerProp) {
	const { BannerCreateService, BannerUpdateService } = BannerService();

	const EditMode = !!data?.id;
	const form = useForm({
		resolver: zodResolver(EditMode ? BannerUpdate : BannerSchemas),
		mode: "onChange",
		defaultValues: BannerDefault,
	});

	React.useEffect(() => {
		if (!isOpen) return;

		if (EditMode && data?.id) {
			form.reset({
				title: data.title ?? "",
				description: data.description ?? "",
				banner_image: data.banner_image ?? "",
			});
		}
	}, [isOpen, EditMode, data, form]);

	const onSubmit = (values: any) => {
		const payload = {
			...values,
			banner_image: Array.isArray(values.banner_image)
				? values.banner_image
				: values.banner_image
				? [values.banner_image]
				: [],
		};
		// Edit mode and  call payload data
		if (EditMode && data?.id) {
			BannerUpdateService.mutate(
				{ ...payload, id: data.id },
				{
					onSuccess: () => onClose(),
				},
			);
		} else {
			BannerCreateService.mutate(payload, {
				onSuccess: () => onClose(),
			});
		}
	};

	return (
		<Card className="p-4 rounded-sm">
			<Form {...form}>
				<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-4">
					<FormInput
						type="text"
						require="*"
						control={form.control}
						name="title"
						label="Banner Title"
						placeholder="Input banner title"
					/>
					<FormInput
						type="text"
						require="*"
						control={form.control}
						name="description"
						label="Description"
						placeholder="Input description"
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="banner_image"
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
			</Form>
			<ActionButton
				title="Add Banner"
				cancel="Cancel"
				onCancel={() => onClose()}
				loading={<LoadingButton />}
				disabled={
					EditMode ? BannerUpdateService.isPending : BannerCreateService.isPending
				}
				onSubmit={form.handleSubmit(onSubmit)}
			/>
		</Card>
	);
}
