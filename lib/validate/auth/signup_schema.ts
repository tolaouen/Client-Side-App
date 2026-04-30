import z from "zod";

export const signupSchema = z
	.object({
		username: z.string().min(1, "Username is required"),
		first_name: z.string().min(1, "First name is required"),
		last_name: z.string().min(1, "Last name is required"),
		email: z.string().email("Please enter a valid email address"),
		// phone: z.string().min(1, "Phone number is required"),
		password: z.string().min(8, "Password must be at least 8 characters long"),
		verify_password: z
			.string()
			.min(8, "Password confirmation must be at least 8 characters long"),

	})
	.superRefine((data, ctx) => {
		const hasUpperCase = /[A-Z]/.test(data.password);
		const hasLowerCase = /[a-z]/.test(data.password);
		const hasNumber = /[0-9]/.test(data.password);
		const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(data.password);

		if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				path: ["password"],
				message:
					"Password must include uppercase, lowercase, number, and special character.",
			});
		}

		if (data.password !== data.verify_password) {
			ctx.addIssue({
				code: z.ZodIssueCode.custom,
				path: ["verify_password"],
				message: "Passwords must match.",
			});
		}

		if (data.email) {
			const emailDomain = data.email.split("@")[1];
			if (emailDomain !== "example.com") {
				ctx.addIssue({
					code: z.ZodIssueCode.custom,
					path: ["email"],
					message: "Email domain must be 'example.com'.",
				});
			}
		}
		
	});

export type signUpType = z.infer<typeof signupSchema>;

export const signupDefault: signUpType = {
	username: "",
	first_name: "",
	last_name: "",
	email: "",
	// phone: "",
	password: "",
	verify_password: "",
};
