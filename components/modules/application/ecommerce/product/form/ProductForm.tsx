import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";
import {
	ProductSchema,
	ProductType,
	ProductDefault,
} from "@/lib/validate/ecommerce/product/product";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import { FormSelect } from "@/components/shared/form/FormSelect";
import useMutateProduct from "@/stores/ecommerce/product/useMutateProduct";
import FileUpload from "@/components/shared/FileUpload";


type ProductProp = {
	onClose: () => void;
	data: any;
};
export default function ProductForm({ data, onClose }: ProductProp) {
	const { CreateProduct } = useMutateProduct();

	const form = useForm<ProductType>({
		resolver: zodResolver(ProductSchema),
		mode: "onChange",
		defaultValues: ProductDefault as ProductType,
	});

	const handleCreate = form.handleSubmit((values) => {
		CreateProduct.mutate(values, {
			onSuccess: () => {
				form.reset();
				onClose();
			},
		});
	});
	return (
		<div>
			<Card className="rounded-sm p-6">
				<Form {...form}>
					<div className="space-y-6">
						<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-4">
							<FormInput
								type="text"
								control={form.control}
								name="name"
								label="Product Name"
								placeholder="Input Product Name"
							/>
							<FormInput
								type="number"
								control={form.control}
								name="price"
								label="Price"
								placeholder="Input Product Price"
							/>

							<FormSelect
								control={form.control}
								name="category_id"
								label="Category"
								placeholder="Select Category"
								options={[
									{
										label: "Machine",
										value: 1,
									},
									{
										label: "Motor",
										value: 2,
									},
								]}
							/>
                            <FormInput
								type="number"
								control={form.control}
								name="stock"
								label="Stock"
								placeholder="Input Product Stock"
							/>
							<FormField
								control={form.control}
								name="image"
								render={({ field }) => (
									<FormItem>
										<FormControl>
											<FileUpload
												label="Product Images"
												accept="image/*"
												multiple
												value={field.value ?? []}
												onChange={field.onChange}
												onBlur={field.onBlur}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
						</div>
						<ActionButton
							title="Save"
							cancel="Cancel"
							onCancel={() => onClose()}
							loading={CreateProduct.status === "pending" ? "Saving..." : null}
							disabled={CreateProduct.isPending}
							onSubmit={handleCreate}
						/>
					</div>
				</Form>
			</Card>
		</div>
	);
}
