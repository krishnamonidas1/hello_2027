import { z } from "zod";

export const RELATIONSHIPS = ["Best Friend", "Friend", "Someone Special", "Boyfriend", "Girlfriend", "Parents", "Siblings", "Teachers", "Family", "Everyone"] as const;
export const THEME_IDS = ["midnight", "starlight", "minimal", "romantic", "dreamy"] as const;

const name = z.string().trim().min(1, "Please enter a name").max(40, "Keep the name under 40 characters");

export const wishSchema = z.object({
  senderName: name,
  recipientName: name,
  relationship: z.enum(RELATIONSHIPS),
  message: z.string().trim().min(1, "Write a few words").max(600, "Keep it under 600 characters"),
  theme: z.enum(THEME_IDS),
});
export type Wish = z.infer<typeof wishSchema>;

export const THEMES: Record<Wish["theme"], { name: string; background: string; color: string; accent: string }> = {
  midnight: { name: "Midnight Gold", background: "linear-gradient(165deg,#131d33,#070b18)", color: "#f5f3ee", accent: "#e8c77b" },
  starlight: { name: "Starlight", background: "radial-gradient(circle at 20% 15%,#2b3c66,#0b1126 65%)", color: "#f5f3ee", accent: "#cfdcff" },
  minimal: { name: "Elegant Minimal", background: "#f5f3ee", color: "#171b29", accent: "#7a5c1e" },
  romantic: { name: "Romantic Night", background: "linear-gradient(165deg,#3a1730,#120a1c)", color: "#fbeff0", accent: "#f0b7a4" },
  dreamy: { name: "Dreamy Sky", background: "linear-gradient(165deg,#3d3a70,#1d3152)", color: "#f7f4ff", accent: "#f3d9a4" },
};

export function suggestions(to: string, from: string) {
  const r = to.trim() || "friend", s = from.trim() || "me";
  return [
    ["Warm", `Dear ${r},\n\nAs we step into 2027, I hope this year brings you happiness, beautiful memories, new opportunities, and countless reasons to smile.\n\nThank you for being part of my journey.\n\nHappy New Year 2027!\n\nWith love,\n${s}`],
    ["Grateful", `Dear ${r},\n\nBefore 2026 ends, I want to say thank you. You made this year better than you know.\n\nMay 2027 be gentle and generous with you.\n\nAlways,\n${s}`],
    ["Cheerful", `${r}!\n\nNew year, same us, better stories. Let's make 2027 one worth remembering.\n\nHappy New Year!\n\n${s}`],
  ] as const;
}
