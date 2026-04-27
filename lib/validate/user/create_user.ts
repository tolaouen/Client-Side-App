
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
})

export const UsersResponseSchema = z.array(UserSchema);

export type UserType = z.infer<typeof UserSchema>;

export const UserDefault: UserType ={
    username: "",
    email: "",
    gender: "",
    date_of_birth: "",
    phone: "",
    first_name: "",
    last_name: "",
    role_id: 0,
    password: "",
    verify_password: ""
}

