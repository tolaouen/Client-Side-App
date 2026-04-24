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
} from "@/lib/validate/user/user_schema";
import { useForm } from "react-hook-form";

type Props = {
	onClose: () => void;
};

function formatDate(date: Date | undefined) {
	if (!date) {
		return "";
	}

	return date.toLocaleDateString("en-US", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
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
						name="full_name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Full Name</FormLabel>
								<FormControl>
									<Input {...field} placeholder="Input Full Name" />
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
									<Select
										onValueChange={(val) => field.onChange(Number(val))}
										defaultValue={field.value?.toString()}>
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
						name="gender"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Gender</FormLabel>
								<FormControl>
									<InputGroup>
										<InputGroupInput
											id="date-required"
											value={value}
											placeholder="June 01, 2025"
											onChange={(e) => {
												const date = new Date(e.target.value);
												setValue(e.target.value);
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
															setValue(formatDate(date));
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
						name="profile"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Avatar</FormLabel>
								<FormControl>
									<Input {...field} placeholder="Upload Avatar" type="upload"/>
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
		</Form>
	);
}
