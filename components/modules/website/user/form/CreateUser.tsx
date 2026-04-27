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

import {
	UserType,
	UserSchema,
	UserDefault,
} from "@/lib/validate/user/create_user";
import { useForm } from "react-hook-form";
import { ActionButton } from "@/components/shared/reausable/ActionButton";
import useMutateUser from "@/stores/users/server";
import { toast } from "sonner";

type Props = {
	onClose: () => void;
};

function formatDate(date: Date | undefined) {
    if (!date) return "";
    return date.toISOString().split("T")[0]; // 2006-07-08
}

// For parsing backend datetime string
function parseDate(dateStr: string | undefined): Date | undefined {
    if (!dateStr) return undefined;
    return new Date(dateStr.split("T")[0]); // strips time before parsing
}

function isValidDate(date: Date | undefined) {
	if (!date) {
		return false;
	}
	return !isNaN(date.getTime());
}

// CreateUserForm.tsx
export default function CreateUserForm({ onClose }: Props) {
	const [open, setOpen] = React.useState(false);
	const [date, setDate] = React.useState<Date | undefined>(
		new Date("2025-06-01"),
	);
	const [month, setMonth] = React.useState<Date | undefined>(date);
	const [value, setValue] = React.useState(formatDate(date));
	const form = useForm<UserType>({
		defaultValues: UserDefault,
		resolver: zodResolver(UserSchema),
	});

	const { createUser } = useMutateUser();

	const onSubmit = async (data: UserType) => {
		try {
			await createUser.mutateAsync(data);
			toast.success("User created successfully");
			onClose();
		} catch (error) {
			toast.error("Failed to create user");
		}
	};

	return (
		<Form {...form}>
			<div className="lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 grid gap-4">
				<div>
					<FormField
						control={form.control}
						name="username"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Username</FormLabel>
								<FormControl>
									<Input {...field} placeholder="Input Username" />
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
									<Input {...field} placeholder="Input First Name" />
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
									<Input {...field} placeholder="Input Last Name" />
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
									<Input {...field} placeholder="Input Phone Number" />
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
									<Input {...field} placeholder="Input Email" />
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
									<InputGroup>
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
										defaultValue={field.value?.toString()}>
										<SelectTrigger className="w-full h-10 text-sm font-normal text-muted-foreground">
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
									<Select onValueChange={field.onChange} value={field.value}>
										<SelectTrigger className="w-full h-10 text-sm font-normal text-muted-foreground">
											<SelectValue placeholder="Gender" />
										</SelectTrigger>
										<SelectContent>
											<SelectGroup>
												<SelectItem value="m">Male</SelectItem>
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
									<PasswordInput {...field} placeholder="Create Password" />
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
									<PasswordInput {...field} placeholder="Confirm Password" />
								</FormControl>
							</FormItem>
						)}
					/>
				</div>
			</div>
			<ActionButton
				title="Save"
				cancel="Cancel"
				loading={false}
				disabled={false}
				onSubmit={() => onSubmit(form.getValues())}
			/>
		</Form>
	);
}
