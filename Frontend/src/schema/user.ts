import * as z from "zod";

export const userSchema = z.object({
    name:z.string().min(2, {message: 'Name Should be at least 4 characters'}),
    email:z.email({message: 'Enter Valid Email Address'}),
    password:z.string().min(6, {message: 'Password Should be at least 6 characters'})
})

export const LoginSchema = z.object({
    email: z.email({message: 'Email is required'}),
    password :z.string().min(6, { message: 'Password must be at least 6 characters long'})
})