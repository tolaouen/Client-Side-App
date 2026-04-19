import z from "zod";

export const UserSchema = z.object({
    id: z.number(),
    username: z.string(),
    email: z.string().email(),
    phone: z.string(),
    role_id: z.number(),
})

export const UsersResponseSchema = z.array(UserSchema);

export type UserType = z.infer<typeof UserSchema>;

