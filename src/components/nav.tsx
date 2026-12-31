"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { SoundToggle } from "./sound-toggle";

const links = [["/", "Home"], ["/#experiences", "Experiences"], ["/about", "About"]] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const shared = /^\/(wish|w|quiz|letter|delete)\//.test(usePathname()); // recipients get a distraction-free page
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="font-display text-lg tracking-wide text-gold">HELLO, 2027.</Link>
        <div className="flex items-center gap-2 md:gap-6">
          {!shared && links.map(([href, label]) => (
            <Link key={href} href={href} className="hidden text-sm text-muted hover:text-ivory md:block">{label}</Link>
          ))}
          <SoundToggle />
          {!shared && <>
            <Link href="/send-wish" className="btn-gold hidden md:inline-flex">Send a wish</Link>
            <button type="button" className="grid size-11 cursor-pointer place-items-center md:hidden" aria-expanded={open}
              aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
              {open ? <X /> : <Menu />}
            </button>
          </>}
        </div>
      </nav>
      <AnimatePresence>
        {open && !shared && (
          <motion.div id="menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="panel mx-4 flex flex-col bg-card p-3 md:hidden">
            {[...links, ["/send-wish", "Send a wish"] as const].map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 hover:bg-white/5">{label}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
