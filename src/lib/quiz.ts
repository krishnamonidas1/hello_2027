import { z } from "zod";
import { required } from "./clean";
import { THEME_IDS } from "./wish";

const text = (what: string, max: number) => required(`Fill in ${what}`, max);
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

export const READY_QUESTIONS: [string, string[]][] = [
  ["What is my favourite food?", ["Momos", "Biryani", "Masor tenga"]],
  ["Which place do I most want to visit?", ["Mountains", "Beaches", "A big city"]],
  ["What always makes me smile?", ["Good food", "Old friends", "Music"]],
  ["What do I do when I'm free?", ["Sleep", "Scroll my phone", "Go out"]],
  ["What is my biggest goal for 2027?", ["Career", "Health", "Travel"]],
  ["Tea or coffee?", ["Tea", "Coffee", "Neither"]],
  ["What is my favourite season?", ["Summer", "Monsoon", "Winter"]],
  ["When am I most awake?", ["Early morning", "Afternoon", "Late night"]],
  ["What would I do with a free day?", ["Travel", "Stay home", "Meet friends"]],
  ["Which festival do I enjoy most?", ["Bihu", "Durga Puja", "Diwali"]],
  ["What annoys me the most?", ["Waiting", "Loud noise", "Slow internet"]],
  ["Which gift would I love?", ["A book", "A gadget", "Something handmade"]],
];
