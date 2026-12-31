import { ImageResponse } from "next/og";
import { getQuiz } from "@/lib/quiz-store";
import { getWish } from "@/lib/wish-store";

// The image renderer cannot shape every script, so only Latin names are drawn.
// Names in any script still appear in the preview title, which the chat app renders itself.
const latin = (s: string) => /^[\x20-\x7E\u00C0-\u017F]+$/.test(s);

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  let heading = "HELLO,", line = "A New Year wish is waiting for you";
  const wish = query.get("wish") ? await getWish(query.get("wish")!) : null;
  if (wish) {
    if (latin(wish.recipientName)) heading = `For ${wish.recipientName}`;
    if (latin(wish.senderName)) line = `A New Year wish from ${wish.senderName}`;
  }
  const quiz = query.get("quiz") ? await getQuiz(query.get("quiz")!) : null;
  if (quiz) {
    heading = "How well do you know";
    line = latin(quiz.creatorName) ? `${quiz.creatorName}? Take the quiz.` : "me? Take the quiz.";
  }
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg,#101a30,#070b18)", color: "#f5f3ee" }}>
        <div style={{ fontSize: 52 }}>{heading}</div>
        <div style={{ fontSize: 240, color: "#e8c77b" }}>2027.</div>
        <div style={{ fontSize: 40 }}>{line}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
