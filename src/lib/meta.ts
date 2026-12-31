import type { Metadata } from "next";

/** One place for a page's title, description, Open Graph and Twitter tags. */
export function meta(title: string, description: string, { path, image = "/og", hidden = false }: { path?: string; image?: string; hidden?: boolean } = {}): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title.includes("HELLO, 2027") ? title : `${title} | HELLO, 2027` },
    description,
    ...(path && { alternates: { canonical: path } }),
    ...(hidden && { robots: { index: false, follow: false } }),
    openGraph: { title, description, images, siteName: "HELLO, 2027", type: "website", ...(path && { url: path }) },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
