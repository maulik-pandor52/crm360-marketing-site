import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid work email."),
  company: z.string().trim().min(2, "Enter your company name."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .regex(/^[+()\-\s\d]{7,20}$/, "Use digits, spaces, +, -, or parentheses only."),
  message: z.string().trim().min(10, "Tell us a little more about your requirements.")
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.")
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
