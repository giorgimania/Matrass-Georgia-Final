"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Logo } from "./logo"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Also the "page not found" screen, with other words. */
export function ComingSoon({ text = "soon" }: { text?: "soon" | "notFound" }) {
  const { lang, tr } = useLang()

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-white px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-[31] flex flex-col items-center text-center"
      >
        <Logo className="mb-8 h-14 w-14 text-purple" />
        <h1
          className={cn(
            "font-semibold text-purple",
            text === "soon" ? "text-5xl sm:text-6xl" : "text-3xl sm:text-5xl",
            lang === "ge" ? "font-georgian" : "font-serif",
          )}
        >
          {tr(`${text}.title`)}
        </h1>
        <p
          className={cn(
            "mt-5 max-w-sm text-pretty text-base text-text-mid",
            lang === "ge" ? "font-georgian" : "font-sans",
          )}
        >
          {tr(`${text}.subtitle`)}
        </p>
        <Link
          href="/products"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-purple px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
        >
          {tr("hero.catalog")}
        </Link>
      </motion.div>
    </main>
  )
}
