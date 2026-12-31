import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { MotionConfig } from "@/components/motion-config";
import { Nav } from "@/components/nav";
import { SITE_URL } from "@/lib/site";

const title = "HELLO, 2027 — Create Wishes, Memories & New Year Greetings";
const description = "Welcome 2027 with a beautiful interactive experience. Send personalised New Year wishes and share the moment with people you love.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | HELLO, 2027" },
  description,
  openGraph: { title, description, siteName: "HELLO, 2027", type: "website", images: ["/og"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og"] },
};
export const viewport: Viewport = { themeColor: "#070B18" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionConfig>
          <Nav />
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
