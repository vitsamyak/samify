import { z } from "zod"

export const profileFormSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(32, "Phone number is too long"),
  email: z.string().trim().email("Enter a valid email").max(320),
  profession: z.string().trim().min(1, "Profession is required").max(120),
  city: z.string().trim().min(1, "City is required").max(120),
  bio: z.string().trim().min(10, "Bio should be at least 10 characters").max(2000),
  avatar_url: z.preprocess(
    (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
    z.string().optional()
  ),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>
