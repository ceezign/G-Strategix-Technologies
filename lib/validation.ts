import { z } from "zod";

const phoneRegex = /^(\+?234|0)[789][01]\d{8}$/;

export const serviceOptions = [
  "G-IT",
  "G-Digital",
  "G-Secure",
  "G-Supply",
  "G-Power",
  "General enquiry",
] as const;

export const contactMethods = ["WhatsApp", "Phone call", "Email"] as const;

const cleanPhone = (v: string) => v.replace(/[\s-]/g, "");

export const contactSchema = z.object({
  kind: z.literal("contact"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z
    .string()
    .transform(cleanPhone)
    .refine((v) => phoneRegex.test(v), "Enter a valid Nigerian phone number, e.g. 0807 550 7490."),
  email: z.string().trim().email("Enter a valid email address.").max(160).optional().or(z.literal("")),
  service: z.enum(serviceOptions, { message: "Please choose a service." }),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(2000),
  preferred: z.enum(contactMethods),
  website: z.string().max(200).optional(), // honeypot: bots fill it, the API quietly ignores them
  startedAt: z.number().optional(),
});

export const specialties = [
  "CCTV and access control",
  "Networking and IT support",
  "Web and software development",
  "Hardware and repairs",
  "Solar and power",
  "Other",
] as const;

export const partnerSchema = z.object({
  kind: z.literal("partner"),
  fullName: z.string().trim().min(2, "Please enter your name or company.").max(120),
  phone: z
    .string()
    .transform(cleanPhone)
    .refine((v) => phoneRegex.test(v), "Enter a valid Nigerian phone number."),
  email: z.string().trim().email("Enter a valid email address.").max(160).optional().or(z.literal("")),
  specialty: z.enum(specialties, { message: "Please choose a specialty." }),
  area: z.string().trim().min(2, "Tell us your area of operation.").max(120),
  experience: z.string().trim().max(60).optional().or(z.literal("")),
  portfolio: z.string().trim().max(300).optional().or(z.literal("")),
  message: z.string().trim().max(1500).optional().or(z.literal("")),
  website: z.string().max(200).optional(), // honeypot
  startedAt: z.number().optional(),
});

export const enquirySchema = z.discriminatedUnion("kind", [contactSchema, partnerSchema]);
