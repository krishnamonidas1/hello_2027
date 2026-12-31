import { z } from "zod";
import { optional, required } from "./clean";
import { THEME_IDS } from "./wish";

export const LETTER_FIELDS = [
  ["achieve", "In 2027, I want to achieve"],
  ["leave", "I am leaving behind"],
  ["hope", "My biggest hope"],
  ["grateful", "I am grateful for"],
  ["beside", "I want beside me"],
  ["message", "A note to future me"],
] as const;

const answer = optional(300);
export const letterSchema = z.object({
  name: required("Please enter your name", 40),
  achieve: answer, leave: answer, hope: answer, grateful: answer, beside: answer, message: answer,
  theme: z.enum(THEME_IDS),
  date: optional(40),
});
export const hasAnswer = (l: Letter) => LETTER_FIELDS.some(([k]) => l[k]);
export type Letter = z.infer<typeof letterSchema>;
