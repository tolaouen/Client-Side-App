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
	ResortSchema,
	ResortType,
	ResortDefault,
} from "@/lib/validate/resorts/resort_validate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import { Card } from "@/components/ui/card";
import { FormSelect } from "@/components/shared/form/FormSelect";
import useMutateResort from "@/stores/booking/resorts/useMutateResort";
import FileUpload from "@/components/shared/FileUpload";

type ResortProp = {
	onClose: () => void;
	data: any;
};
export default function ResortForm({ data, onClose }: ResortProp) {
	const { CreateResort } = useMutateResort();

	const form = useForm<ResortType>({
		resolver: zodResolver(ResortSchema),
		mode: "onChange",
		defaultValues: ResortDefault as ResortType,
	});

	const handleCreate = form.handleSubmit((values) => {
		CreateResort.mutate(values, {
			onSuccess: () => {
				form.reset();
				onClose();
			},
		});
	});
	return (
		<Card className="rounded-sm p-6">
			<Form {...form}>
				<div className="space-y-6">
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
							name="time_open"
							label="Time Open"
							placeholder="Select open time"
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
									value: "03:00",
								},
								{
									label: "04:00",
									value: "04:00",
								},
							]}
						/>
						<FormSelect
							control={form.control}
							name="time_close"
							label="Time Close"
							placeholder="Select close time"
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
									value: "03:00",
								},
								{
									label: "04:00",
									value: "04:00",
								},
							]}
						/>
						<FormSelect
							control={form.control}
							name="wifi_status"
							label="Wifi Status"
							placeholder="Wifi Status"
							options={[
								{
									label: "Available",
									value: true,
								},
								{
									label: "Unavailable",
									value: false,
								},
							]}
						/>
						<FormSelect
							control={form.control}
							name="parking"
							label="Parking"
							placeholder="Parking"
							options={[
								{
									label: "Free",
									value: true,
								},
								{
									label: "Paid",
									value: false,
								},
							]}
						/>
						<FormSelect
							control={form.control}
							name="status"
							label="Status"
							placeholder="Select Status"
							options={[
								{
									label: "Available",
									value: "Available",
								},
								{
									label: "Unavailable",
									value: "Unavailable",
								},
							]}
						/>
						<FormField
							control={form.control}
							name="cover_image"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Cover Image</FormLabel>
									<FormControl>
										<FileUpload
											accept="image/*"
											multiple
											value={field.value ?? []}
											onChange={field.onChange}
											onBlur={field.onBlur}
										/>
									</FormControl>
									<FormMessage /> {/* ✅ shows validation errors */}
								</FormItem>
							)}
						/>
					</div>
					<ActionButton
						title="Save"
						cancel="Cancel"
						onCancel={() => onClose()}
						loading={CreateResort.status === "pending" ? "Saving..." : null}
						disabled={CreateResort.isPending}
						onSubmit={handleCreate}
					/>
				</div>
			</Form>
		</Card>
	);
}
