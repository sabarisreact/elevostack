import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "React Native Development",
  "Custom Software Development",
  "AI Development",
  "UI/UX Design",
  "Cloud & DevOps",
  "Technical Consultation",
] as const;

export const BUDGET_OPTIONS = [
  "Under $15,000",
  "$15,000 – $35,000",
  "$35,000 – $75,000",
  "$75,000 – $150,000",
  "$150,000+",
  "To be scoped",
] as const;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be under 100 characters."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name.")
    .max(120, "Company name must be under 120 characters."),
  phoneNumber: z
    .string()
    .trim()
    .max(30, "Phone number must be under 30 characters.")
    .refine(
      (val) => val === "" || /^[+\d\s().-]{7,30}$/.test(val),
      "Please enter a valid phone number or leave this field blank."
    )
    .optional()
    .default(""),
  serviceRequired: z.enum(SERVICE_OPTIONS, {
    message: "Please select the primary service you need.",
  }),
  projectBudget: z.enum(BUDGET_OPTIONS, {
    message: "Please select an estimated project budget range.",
  }),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters describing your goals, timeline, or technical context.")
    .max(3000, "Project description must be under 3000 characters."),
  // Honeypot field for spam protection (must stay empty)
  website: z.string().max(0, "Spam check failed.").optional().default(""),
  // Client render timestamp for basic anti-bot timing validation
  formStartedAt: z.number().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
