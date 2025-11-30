import * as z from "zod";


//Zod for schema validation and errors
 
export const SignUpSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(6)
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6)
});