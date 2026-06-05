"use client";
import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import {PhoneInput} from "@/components/shared/phone-input";
import ShapeGrid from "@/components/ShapeGrid";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { authService } from "@/services/api-auth";
import {
	FormField,
	Form,
	FormItem,
	FormLabel,
	FormControl,
} from "@/components/ui/form";
import { PasswordInput } from "@/components/shared/password-input";
import { zodResolver } from "@hookform/resolvers/zod";
import {
	signupDefault,
	signupSchema,
	signUpType,
} from "@/lib/validate/auth/signup_schema";
import { useRouter } from "next/navigation";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { Mail } from "lucide-react";
import { LoadingButton } from "@/components/contents/loading/loading-button";

export default function SignupPage() {
	const [submit, setSubmit] = React.useState(false);
	const [error, setError] = React.useState("");
	const router = useRouter();

	const form = useForm<signUpType>({
		resolver: zodResolver(signupSchema),
		defaultValues: signupDefault,
		mode: "onChange",
	});

	const onSubmit = async (data: signUpType) => {
		setSubmit(true);
		setError("");
		try {
			await authService.create(data);
			router.push("/admin/dashboard");
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "An error occurred. Please try again.",
			);
		} finally {
			setSubmit(false);
		}
	};
	return (
		<div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background-tertiary p-6 text-white">
			{/* Background animation */}
			<div className="pointer-events-none fixed inset-0 overflow-hidden">
				<ShapeGrid
					speed={0.4}
					squareSize={30}
					direction="down" // up, down, left, right, diagonal
					borderColor="#6366F1"
					hoverFillColor="#10B981"
					shape="square" // square, hexagon, circle, triangle
					hoverTrailAmount={0} // number of trailing hovered shapes (0 = no trail)
				/>
			</div>
			<Card className="w-full max-w-[600px] rounded-xl border border-border-tertiary bg-background-secondary p-10 shadow-none backdrop-blur-md">
				<CardHeader className="mb-4 space-y-1 p-0 text-center">
					<h1 className="text-[22px] font-medium text-white">
						Create New Account!
					</h1>
				</CardHeader>

				<CardContent className="space-y-5 p-0">
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
							<FormField
								control={form.control}
								name="username"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">Username</FormLabel>
										<FormControl>
											<Input
												type="text"
												placeholder="Username"
												{...field}
												className="rounded-sm py-5 text-white"
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="first_name"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">First Name</FormLabel>
										<FormControl>
											<Input
												type="text"
												placeholder="Your First Name"
												{...field}
												className="rounded-sm py-5 text-white"
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="last_name"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">Last Name</FormLabel>
										<FormControl>
											<Input
												type="text"
												placeholder="Your Last Name"
												{...field}
												className="rounded-sm py-5 text-white"
											/>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="email"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">Email Address</FormLabel>
										<FormControl>
											<InputGroup className="h-11 rounded-sm">
												<InputGroupInput
													id="inline-start-input"
													type="text"
													placeholder="you@example.com"
													{...field}
													className="text-white"
												/>
												<InputGroupAddon align="inline-start">
													<Mail />
												</InputGroupAddon>
											</InputGroup>
										</FormControl>
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name="password"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">Password</FormLabel>
										<FormControl>
											<PasswordInput
												placeholder=".............."
												{...field}
												className="rounded-sm py-5 text-white"
												autoComplete="current-password"
											/>
										</FormControl>
									</FormItem>
								)}
							/>

							<FormField
								control={form.control}
								name="verify_password"
								render={({ field }) => (
									<FormItem>
										<FormLabel className="text-white">Pre_Password</FormLabel>
										<FormControl>
											<PasswordInput
												placeholder=".............."
												{...field}
												className="rounded-sm py-5 text-white"
												autoComplete="current-password"
											/>
										</FormControl>
									</FormItem>
								)}
							/>

							<Button
								type="submit"
								className="h-[42px] w-full bg-blue-600 hover:bg-blue-700 text-white"
								disabled={submit}>
								{submit ? <LoadingButton /> : "Sign Up"}
							</Button>
							{error && <p className="text-sm text-red-600">{error}</p>}
						</form>
					</Form>

					<div className="flex items-center gap-3">
						<div className="h-px flex-1 bg-border-tertiary" />
						<span className="text-xs text-muted-foreground">or</span>
						<div className="h-px flex-1 bg-border-tertiary" />
					</div>

					<Button
						className="h-[42px] w-full gap-2 border-border-secondary text-white bg-blue-600"
						onClick={() => {
							/* handle Google login */
						}}>
						Continue with Google
					</Button>

					<p className="text-center text-[13px] text-muted-foreground">
						<Link
							href="/login"
							className="font-medium text-blue-600 hover:underline">
							Sign In
						</Link>
					</p>
				</CardContent>
			</Card>
		</div>
	);
}
