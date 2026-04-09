import { verify } from "crypto";
import z from "zod";

export const signupSchema = z.object({

    first_name: z.string().min(1, "First name is required"),
    last_name: z.string().min(1, "Last name is required"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    verify_password  : z.string().min(8, "Password confirmation must be at least 8 characters long"),

}).refine((data) => {
    if (data.password && data.verify_password) {
      const hasUpperCase = /[A-Z]/.test(data.password);
      const lowerCase = /[a-z]/.test(data.password);
      const hasNumber = /[0-9]/.test(data.password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(data.password);
      return hasUpperCase && lowerCase && hasNumber && hasSpecialChar; 
    }

    if (data.password && data.verify_password) {
        return data.password === data.verify_password;
    }

    if (data.email) {
      const emailDomain = data.email.split("@")[1];
      return emailDomain === "example.com"; 
    }
})

export type signUpType = z.infer<typeof signupSchema>;

export const signupDefault: signUpType = ({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    verify_password: "",
})
