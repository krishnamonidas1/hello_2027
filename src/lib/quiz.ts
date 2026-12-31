import { z } from "zod";
import { THEME_IDS } from "./wish";

const text = (what: string, max: number) => z.string().trim().min(1, `Fill in ${what}`).max(max);
export const quizSchema = z.object({
  creatorName: text("your name", 40),
  theme: z.enum(THEME_IDS),
  questions: z.array(z.object({
    q: text("every question", 120),
    options: z.array(text("every option", 60)).min(2).max(4),
    answer: z.number().int().min(0),
  }).refine((x) => x.answer < x.options.length, "Choose the correct answer")).length(5),
});
export type Quiz = z.infer<typeof quizSchema>;
export const answersSchema = z.object({ name: text("your name", 40), answers: z.array(z.number().int().min(0).max(3)).length(5) });
export const verdict = (score: number) =>
  score === 5 ? "You know me better than I know myself!" : score >= 3 ? "You know me pretty well!" : "We definitely need more memories together!";
