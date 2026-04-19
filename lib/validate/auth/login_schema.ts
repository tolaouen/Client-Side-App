import z from "zod";

export const loginSchema = z.object({

    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(4, "Password must be at least 8 characters long"),

})
// .refine((data) => {
//     if (data.password) {
//       const hasUpperCase = /[A-Z]/.test(data.password);
//       const lowerCase = /[a-z]/.test(data.password);
//       const hasNumber = /[0-9]/.test(data.password);
//       const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(data.password);
//       return hasUpperCase && lowerCase && hasNumber && hasSpecialChar; 
//     }

//     if (data.email) {
//       const emailDomain = data.email.split("@")[1];
//       return emailDomain === "example.com"; 
//     }
// })

export type loginType = z.infer<typeof loginSchema>;

export const loginDefault: loginType = ({
    email: "",
    password: "",
})
