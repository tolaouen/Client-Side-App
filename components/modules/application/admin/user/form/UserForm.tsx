"use client";
import * as React from "react";
import { CalendarIcon } from "lucide-react";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";

import { Calendar } from "@/components/ui/calendar";
import {
	Form,
	FormLabel,
	FormField,
	FormItem,
	FormControl,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { PasswordInput } from "@/components/shared/password-input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import {Card} from "@/components/ui/card";
import {
	UserSchema,
	UserDefault,
	UpdateUser,
} from "@/lib/validate/user/create_user";
import { useForm } from "react-hook-form";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import useMutateUser from "@/stores/Admin_portal/users/useMutateUser";
import { formatDate, isValidDate } from "@/utils/format/FormatDate";

type Props = {
	onClose: () => void;
	data: any;
};

export default function UserForm({ onClose, data }: Props) {
	const [open, setOpen] = React.useState(false);
	const [date, setDate] = React.useState<Date | undefined>(
		new Date("2025-06-01"),
	);
	const [month, setMonth] = React.useState<Date | undefined>(date);
	const [value, setValue] = React.useState(formatDate(date));

	// API Call request
	const { createUser, updateUser } = useMutateUser();
	const isEditMode = !!data?.id;
	const form = useForm({
		resolver: zodResolver(isEditMode ? UpdateUser : UserSchema),
		defaultValues: UserDefault,
		mode: "onChange",
	});

	React.useEffect(() => {
		if (!data) return;
		form.reset({
			first_name: data?.first_name ?? "",
			last_name: data?.last_name ?? "",
			username: data?.username ?? "",
			email: data?.email ?? "",
			phone: data?.phone ?? "",
			role_id: data?.role_id,
			date_of_birth: data?.date_of_birth
				? formatDate(new Date(data.date_of_birth))
				: "",
			gender: data?.gender,
			password: "",
			verify_password: "",
		});

		if (data.date_of_birth) {
			const date = new Date(data.date_of_birth);
			setValue(formatDate(date));
			setDate(date);
			setMonth(date);
		}
	}, [isEditMode, data, form]);

	const onSubmit = (values: any) => {
		const payload = {
			...values,
			date_of_birth: values.date_of_birth
				? new Date(values.date_of_birth).toISOString()
				: undefined,
		};

		if (!payload.password) {
			delete payload.password;
			delete payload.verify_password;
		}

		if (isEditMode && data?.id) {
			updateUser.mutate(
				{ ...payload, id: data.id },
				{
					onSuccess: () => onClose(),
				},
			);
		} else {
			createUser.mutate(payload, {
				onSuccess: () => onClose(),
			});
		}
	};
	return (
		<Card className="p-4 rounded-sm">
		<Form {...form}>
			<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-6">
				<div>
					<FormField
						control={form.control}
						name="username"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Username</FormLabel>
								<FormControl>
									<Input
										{...field}
										placeholder="Input Username"
										className="rounded-sm py-5 text-2xl"
									/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="first_name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>First Name</FormLabel>
								<FormControl>
									<Input
										{...field}
										placeholder="Input First Name"
										className="rounded-sm py-5 text-2xl"
									/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="last_name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Last Name</FormLabel>
								<FormControl>
									<Input
										{...field}
										placeholder="Input Last Name"
										className="rounded-sm py-5 text-2xl"
									/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="phone"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Phone</FormLabel>
								<FormControl>
									<Input
										{...field}
										placeholder="Input Phone Number"
										className="rounded-sm py-5 text-2xl"
									/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="email"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Email</FormLabel>
								<FormControl>
									<Input
										{...field}
										placeholder="Input Email"
										className="rounded-sm py-5 text-2xl"
									/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="date_of_birth"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Date of Birth</FormLabel>
								<FormControl>
									<InputGroup className="rounded-sm py-5 text-2xl">
										<InputGroupInput
											id="date-required"
											value={value}
											placeholder="2006-07-08"
											onChange={(e) => {
												const date = new Date(e.target.value);
												setValue(e.target.value);
												field.onChange(formatDate(date));
												if (isValidDate(date)) {
													setDate(date);
													setMonth(date);
												}
											}}
											onKeyDown={(e) => {
												if (e.key === "ArrowDown") {
													e.preventDefault();
													setOpen(true);
												}
											}}
										/>
										<InputGroupAddon align="inline-end">
											<Popover open={open} onOpenChange={setOpen}>
												<PopoverTrigger asChild>
													<InputGroupButton
														id="date-picker"
														variant="ghost"
														size="icon-xs"
														aria-label="Select date">
														<CalendarIcon />
														<span className="sr-only">Select date</span>
													</InputGroupButton>
												</PopoverTrigger>
												<PopoverContent
													className="w-auto overflow-hidden p-0"
													align="end"
													alignOffset={-8}
													sideOffset={10}>
													<Calendar
														mode="single"
														selected={date}
														month={month}
														onMonthChange={setMonth}
														onSelect={(date) => {
															setDate(date);
															const formatted = formatDate(date);
															setValue(formatted);
															field.onChange(formatted);
															setOpen(false);
														}}
													/>
												</PopoverContent>
											</Popover>
										</InputGroupAddon>
									</InputGroup>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="role_id"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Role User</FormLabel>
								<FormControl>
									<Select
										onValueChange={(val) => field.onChange(Number(val))}
										value={
											field.value !== undefined && field.value !== null
												? String(field.value)
												: ""
										}
										>
										<SelectTrigger className="w-full py-5 text-sm font-normal text-muted-foreground">
											<SelectValue placeholder="Define Role" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value="1">User</SelectItem>
												<SelectItem value="2">Admin</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="gender"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Gender</FormLabel>
								<FormControl>
									<Select
										onValueChange={field.onChange}
										value={field.value ?? ""}>
										<SelectTrigger className="w-full py-5 text-sm font-normal text-muted-foreground">
											<SelectValue placeholder="Gender" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup> 
												<SelectItem value="m" >Male</SelectItem>
												<SelectItem value="f">Female</SelectItem>
											</SelectGroup>
										</SelectContent>
									</Select>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Password</FormLabel>
								<FormControl>
									<PasswordInput {...field} placeholder="Create Password" className="rounded-sm py-5 text-2xl"/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
				<div>
					<FormField
						control={form.control}
						name="verify_password"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Pe-Password</FormLabel>
								<FormControl>
									<PasswordInput {...field} placeholder="Confirm Password" className="rounded-sm py-5 text-2xl"/>
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
			</div>
			<div className="mt-4"> 
			<ActionButton
				title="Save"
				cancel="Cancel"
				onCancel={() => onClose()}
				loading={isEditMode ? updateUser.isPending : createUser.isPending}
				disabled={isEditMode ? updateUser.isPending : createUser.isPending}
				onSubmit={form.handleSubmit(onSubmit)}
			/>
			</div>
		</Form>
		</Card>
	);
}
