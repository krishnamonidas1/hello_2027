import { z } from "zod";
import { THEME_IDS } from "./wish";

export const LETTER_FIELDS = [
  ["achieve", "In 2027, I want to achieve"],
  ["leave", "I am leaving behind"],
  ["hope", "My biggest hope"],
  ["grateful", "I am grateful for"],
  ["beside", "I want beside me"],
  ["message", "A note to future me"],
] as const;

const answer = z.string().trim().max(300, "Keep each answer under 300 characters");
export const letterSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(40),
  achieve: answer, leave: answer, hope: answer, grateful: answer, beside: answer, message: answer,
  theme: z.enum(THEME_IDS),
  date: z.string().max(40),
});
export type Letter = z.infer<typeof letterSchema>;
