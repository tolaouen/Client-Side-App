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
    signupDefault,
    signupSchema,
    signUpType,
} from "@/lib/validate/auth/signup_schema";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const [mounted, setMounted] = React.useState(false);
    const [submit, setSubmit] = React.useState(false);
    const [error, setError] = React.useState("");
    const router = useRouter();

    const form = useForm<signUpType>({
        resolver: zodResolver(signupSchema),
        defaultValues: signupDefault,
    });

    const onSubmit = async (data: signUpType) => {
        setSubmit(true);
        setError("");

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (result.success) {
                router.push("/dashboard");
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        } finally {
            setSubmit(false);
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

                <CardHeader className="mb-8 space-y-1 p-0 text-center">
                    <h1 className="text-[22px] font-medium text-white">
                        Welcome Our Team!
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Sign Up to create your account to continue
                    </p>
                </CardHeader>

                <CardContent className="space-y-5 p-0">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                                className="h-[42px] w-full bg-blue-600 hover:bg-blue-700"
                                disabled={submit}>
                                {submit ? "Sign Up..." : "Sign Up"}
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
