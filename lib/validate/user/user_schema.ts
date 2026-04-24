import { verify } from "crypto";
import z from "zod";

export const UserSchema = z.object({
    id: z.number(),
    username: z.string().min(1, "Username is required"),
    full_name: z.string().min(1, "Full name is required"),
    email: z.string().email().min(1, "Email is required"),
    phone: z.string().min(1, "Phone number is required"),
    password: z.string().min(1, "Password is required"),
    verify_password: z.string().min(1, "Password confirmation is required"),
    role_id: z.number().min(1, "Role is required"),
    gender: z.string().min(1, "Gender is required"),
    date_of_birth: z.string().min(1, "Date of birth is required"),
    profile: z.string(),
})

export const UsersResponseSchema = z.array(UserSchema);

export type UserType = z.infer<typeof UserSchema>;

export const UserDefault: UserType ={
    id: 0,
    username: "",
    email: "",
    gender: "",
    date_of_birth: "",
    profile: "",
    phone: "",
    full_name: "",
    password: "",
    verify_password: "",
    role_id: 1,
}

