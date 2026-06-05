"use client";
import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ShapeGrid from "@/components/ShapeGrid";
import Link from "next/link";
import { useForm } from "react-hook-form";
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
	loginDefault,
	loginSchema,
	loginType,
} from "@/lib/validate/auth/login_schema";
import { useRouter } from "next/navigation";
import { authService } from "@/services/api-auth";
import { tokenStore } from "@/stores/token";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { Mail } from "lucide-react";
import { LoadingButton } from "@/components/contents/loading/loading-button";

export default function SigninPage() {
	const [error, setError] = React.useState("");
	const router = useRouter();

	const form = useForm<loginType>({
		resolver: zodResolver(loginSchema),
		defaultValues: loginDefault,
	});

	const onSubmit = async (data: loginType) => {
		setError("");
		try {
			await authService.login({ email: data.email, password: data.password });
			router.push("/dashboard");
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Invalid Email and Password",
			);
		}
	};

	React.useEffect(() => {
		if (!tokenStore.hasAccessToken() || tokenStore.isTokenExpired()) {
			tokenStore.clearAccessToken();
			router.push("/login");
		}
	}, []);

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
				<div className="mb-8 flex justify-center">
					<div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-blue-600">
						<svg className="h-5 w-5 fill-white" viewBox="0 0 24 24">
							<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
						</svg>
					</div>
				</div>
				<div>
					<h1 className="text-white font-bold text-center text-2xl">
						Welcome Back!
					</h1>
				</div>

				<CardHeader className="mb-8 space-y-1 p-0 text-center">
					<h1 className="text-[18px] font-medium text-white">
						Sign in to your account to continue
					</h1>
				</CardHeader>

				<CardContent className="space-y-5 p-0">
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
							{/* Error message */}
							{error && (
								<p className="text-sm text-red-600 border rounded-sm p-2 font-xl bg-muted">
									{error}
								</p>
							)}
							<div className="mt-1 flex justify-end">
								<Link
									href="/forgot-password"
									className="text-xs text-blue-600 hover:underline">
									Forgot password?
								</Link>
							</div>
							<Button
								type="submit"
								className="h-[42px] w-full bg-blue-600 hover:bg-blue-700 text-white"
								disabled={form.formState.isSubmitting}>
								{form.formState.isSubmitting ? <LoadingButton /> : "Sign in"}
							</Button>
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
						Don&apos;t have an account?
						<Link
							href="/signup"
							className="font-medium text-blue-600 hover:underline">
							Sign up
						</Link>
					</p>
				</CardContent>
			</Card>
		</div>
	);
}
