"use client";
import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { tokenStore } from "@/stores/token";

export default function LoginPage() {
	const [mounted, setMounted] = React.useState(false);
	const [error, setError] = React.useState("");
	const router = useRouter();

	const form = useForm<loginType>({
		resolver: zodResolver(loginSchema),
		defaultValues: loginDefault,
	});

	const onSubmit = async (data: loginType) => {
		setError("");

		try {
			const body = new URLSearchParams();
			body.append("username", data.email);
			body.append("password", data.password);

			const response = await fetch(
				`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/auth/login`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/x-www-form-urlencoded",
					},
					body,
				},
			);

			const result = await response.json();
			if (response.ok && (result.access_token || result.token)) {
				const token = result.access_token || result.token;
				tokenStore.setAccessToken(token);
				console.log("[Login] Token stored successfully");
				router.push("/user");
			} else {
				const errorMsg =
					result.message || "Login failed. Please check your credentials.";
				setError(errorMsg);
			}
		} catch (err) {
			const errorMsg =
				err instanceof Error
					? err.message
					: "An error occurred. Please try again.";
			setError(errorMsg);
		}
	};

	React.useEffect(() => {
		setMounted(true);
	}, []);

	//  Prevent server render
	if (!mounted) return null;

	return (
		<div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background-tertiary p-6 text-white">
			{/* Background animation */}
			<div className="pointer-events-none fixed inset-0 overflow-hidden">
				{[...Array(30)].map((_, i) => {
					const size = Math.random() * 4 + 2;
					const left = Math.random() * 100;
					const duration = Math.random() * 10 + 10;
					const delay = Math.random() * 10;

					return (
						<span
							key={i}
							className="animate-snow absolute top-0 rounded-full bg-blue-600 dark:bg-white/90"
							style={{
								left: `${left}%`,
								width: `${size}px`,
								height: `${size}px`,
								animationDuration: `${duration}s`,
								animationDelay: `${delay}s`,
							}}
						/>
					);
				})}
			</div>
			<Card className="w-full max-w-[600px] rounded-xl border border-border-tertiary bg-[#1a1818] p-10 shadow-none backdrop-blur-md">
				<div className="mb-8 flex justify-center">
					<div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-blue-600">
						<svg className="h-5 w-5 fill-white" viewBox="0 0 24 24">
							<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
						</svg>
					</div>
				</div>

				<CardHeader className="mb-8 space-y-1 p-0 text-center">
					<h1 className="text-[22px] font-medium text-white">
						Welcome Our Team!
					</h1>
					<p className="text-sm text-muted-foreground">
						Sign in to your account to continue
					</p>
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
											<Input
												type="text"
												placeholder="you@example.com"
												{...field}
												className="rounded-sm py-5 text-white"
											/>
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
							<div className="mt-1 flex justify-end">
								<Link
									href="/forgot-password"
									className="text-xs text-blue-600 hover:underline">
									Forgot password?
								</Link>
							</div>
							<Button
								type="submit"
								className="h-[42px] w-full bg-blue-600 hover:bg-blue-700"
								disabled={form.formState.isSubmitting}>
								{form.formState.isSubmitting ? "Signing in..." : "Sign in"}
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
						className="h-[42px] w-full gap-2 border-border-secondary text-white bg-black/80"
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
