import z from "zod";

export const UserSchema = z.object({
	username: z.string().min(1, "Username is required"),
	first_name: z.string().min(1, "First name is required"),
	last_name: z.string().min(1, "Last name is required"),
	email: z.string().email().min(1, "Email is required"),
	phone: z.string().min(1, "Phone number is required"),
	role_id: z.number().min(1, "Role is required"),
	password: z.string().min(1, "Password is required"),
	verify_password: z.string().min(1, "Password is required"),
	gender: z.string().min(1, "Gender is required"),
	date_of_birth: z.string().min(1, "Date of birth is required"),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
});

export const UpdateUser = UserSchema.extend({
    password: z.string().optional(),
    verify_password: z.string().optional(),
    new_password: z.string().optional(),
    gender: z.string().optional(),
    date_of_birth: z.string().optional(),
    phone: z.string().optional(),
});

export const UsersResponseSchema = z.array(UserSchema);

export type UserType = z.infer<typeof UserSchema>;

export const UserDefault: UserType = {
	username: "",
	email: "",
	gender: "",
	date_of_birth: "",
	phone: "",
	first_name: "",
	last_name: "",
	role_id: 0,
	password: "",
	verify_password: "",
	created_at: "",
	updated_at: "",
};
