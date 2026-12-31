import { z } from "zod";
export const CATEGORIES = ["Love", "Career", "Education", "Family", "Happiness", "Personal Growth", "Travel", "Other"] as const;
export const jarSchema = z.object({
  name: z.string().trim().max(40),
  category: z.enum(CATEGORIES),
  message: z.string().trim().min(1, "Write your wish").max(200)
    .refine((m) => !/(https?:\/\/|www\.|\S+\.(com|net|org|in|io|xyz)\b|\d{8,})/i.test(m), "Links and phone numbers can't be posted publicly"),
  consent: z.literal(true, { error: "Tick the box to share publicly" }),
  website: z.string().max(0).optional(), // honeypot
});
