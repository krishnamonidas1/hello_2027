import { z } from "zod";
import { required } from "./clean";
export const CATEGORIES = ["Love", "Career", "Education", "Family", "Happiness", "Personal Growth", "Travel", "Other"] as const;
export const jarSchema = z.object({
  category: z.enum(CATEGORIES),
  message: required("Write your wish", 200)
    .refine((m) => !/(https?:\/\/|www\.|\S+\.(com|net|org|in|io|xyz)\b|\d{8,})/i.test(m), "Links and phone numbers can't be posted publicly"),
  consent: z.literal(true, { error: "Tick the box to share publicly" }),
  website: z.string().max(0).optional(), // honeypot
});
