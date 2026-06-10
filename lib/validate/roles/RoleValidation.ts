import z from "zod";

export const RoleSchemas = z.object({
    id: z.number().optional(),
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
});

export type RoleType = z.infer<typeof RoleSchemas>;

export const RoleDefault: RoleType = {
    id: 0,
    name: "",
    description: ""  
};
