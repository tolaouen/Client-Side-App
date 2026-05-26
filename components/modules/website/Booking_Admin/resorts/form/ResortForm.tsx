import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";
import {
	ResortSchema,
	ResortType,
} from "@/lib/validate/resorts/resort_validate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import { FormSelect } from "@/components/shared/form/FormSelect";

type ResortProp = {
	data: any;
};
export default function ResortForm({ data }: ResortProp) {
	const form = useForm<ResortType>({
		resolver: zodResolver(ResortSchema),
		mode: "onChange",
		defaultValues: {},
	});
	return (
		<Card className="rounded-sm p-6">
			<Form {...form}>
				<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-4">
					<FormInput
						type="text"
						control={form.control}
						name="name"
						label="Name"
						placeholder="Enter your name"
					/>
					<FormInput
						type="text"
						control={form.control}
						name="phone"
						label="Phone"
						placeholder="Enter your Phone Number"
					/>
					<FormInput
						type="number"
						control={form.control}
						name="full_price"
						label="Full Price"
						placeholder="Enter your Full Price"
					/>
					<FormSelect
						control={form.control}
						name="discount"
						label="Discount"
						placeholder="Select Discount"
						options={[
							{
								label: "80%",
								value: 80,
							},
							{
								label: "70%",
								value: 70,
							},
							{
								label: "60%",
								value: 60,
							},
							{
								label: "50%",
								value: 50,
							},
							{
								label: "40%",
								value: 40,
							},
							{
								label: "30%",
								value: 30,
							},
						]}
					/>
					<FormSelect
						control={form.control}
						name="discount"
						label="Discount"
						placeholder="Select Discount"
						options={[
							{
								label: "01:00",
								value: "01:00",
							},
							{
								label: "01:30",
								value: "01:30",
							},
							{
								label: "02:00",
								value: "02:00",
							},
							{
								label: "02:30",
								value: "02:30",
							},
							{
								label: "03:00",
								value: "03:30",
							},
							{
								label: "04:00",
								value: "04:00",
							},
						]}
					/>
					<FormSelect
						control={form.control}
						name="discount"
						label="Discount"
						placeholder="Select Discount"
						options={[
							{
								label: "01:00",
								value: "01:00",
							},
							{
								label: "01:30",
								value: "01:30",
							},
							{
								label: "02:00",
								value: "02:00",
							},
							{
								label: "02:30",
								value: "02:30",
							},
							{
								label: "03:00",
								value: "03:30",
							},
							{
								label: "04:00",
								value: "04:00",
							},
						]}
					/>
				</div>
			</Form>
		</Card>
	);
}
