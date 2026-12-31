import { toBlob } from "html-to-image";

export async function toPngFile(node: HTMLElement, name: string) {
  await document.fonts.ready;
  const blob = await toBlob(node, { pixelRatio: 1080 / node.offsetWidth });
  if (!blob) throw new Error("empty image");
  return new File([blob], name, { type: "image/png" });
}
export function saveFile(file: File) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
/** Opens the phone's share sheet (WhatsApp, Instagram and so on). Returns false if files cannot be shared. */
export async function shareFiles(files: File[], text: string) {
  if (!navigator.canShare?.({ files })) return false;
  try { await navigator.share({ files, text }); }
  catch (e) { if ((e as Error).name !== "AbortError") return false; }
  return true;
}
export const whatsApp = (message: string) => window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
export const remember = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
export function recall<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; } }
