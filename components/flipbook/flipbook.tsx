"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { useLang } from "@/lib/i18n"
import { usePageSound } from "@/lib/use-page-sound"
import { LeftPage, RightPage, spreads } from "./pages"
import { cn } from "@/lib/utils"

export function Flipbook({ initialSpread = 0 }: { initialSpread?: number }) {
  const { lang, tr } = useLang()
  const playSound = usePageSound()
  const [index, setIndex] = useState(initialSpread)
  const [flip, setFlip] = useState<null | { dir: "next" | "prev"; from: number }>(null)

  const total = spreads.length

  useEffect(() => {
    setIndex(initialSpread)
  }, [initialSpread])

  const goNext = useCallback(() => {
    if (flip || index >= total - 1) return
    playSound()
    setFlip({ dir: "next", from: index })
    setTimeout(() => {
      setIndex((i) => Math.min(i + 1, total - 1))
      setFlip(null)
    }, 600)
  }, [flip, index, total, playSound])

  const goPrev = useCallback(() => {
    if (flip || index <= 0) return
    playSound()
    setFlip({ dir: "prev", from: index })
    setTimeout(() => {
      setIndex((i) => Math.max(i - 1, 0))
      setFlip(null)
    }, 600)
  }, [flip, index, playSound])

  // keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // arrow keys inside a size dropdown change the size, not the page
      if (e.target instanceof HTMLSelectElement) return
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [goNext, goPrev])

  // swipe (mobile)
  const [touch, setTouch] = useState<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => setTouch({ x: e.touches[0].clientX, y: e.touches[0].clientY })
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch) return
    const dx = e.changedTouches[0].clientX - touch.x
    const dy = e.changedTouches[0].clientY - touch.y
    setTouch(null)
    // a mostly vertical move is scrolling, not a page turn
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
    if (dx < 0) goNext()
    else goPrev()
  }

  const cur = spreads[index]

  // phones have no turning overlay, so they show the target page right away
  const mobileIndex = flip ? flip.from + (flip.dir === "next" ? 1 : -1) : index
  const mobileCur = spreads[mobileIndex]
  const mobileRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center">
      {/* ===== DESKTOP: two-page book ===== */}
      <div
        className="group relative hidden max-h-[580px] min-h-0 w-full max-w-[900px] flex-1 md:block book-perspective"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* drop shadow beneath */}
        <div className="absolute -bottom-6 left-1/2 h-10 w-[85%] -translate-x-1/2 rounded-[50%] bg-text-dark/15 blur-2xl" />

        <div className="relative flex h-full w-full overflow-hidden rounded-md bg-white shadow-[0_30px_80px_rgba(26,26,26,0.18)]">
          {/* Static left page */}
          <div className="relative h-full w-1/2 border-r border-soft-grey/70">
            <LeftPage spread={cur} lang={lang} tr={tr} />
          </div>
          {/* Static right page */}
          <div className="relative h-full w-1/2">
            <RightPage spread={cur} lang={lang} tr={tr} />
          </div>

          {/* faint spine */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-black/8 via-transparent to-black/8" />

          {/* ===== Flipping page overlay ===== */}
          <AnimatePresence>
            {flip?.dir === "next" && (
              <motion.div
                key="flip-next"
                className="absolute right-0 top-0 h-full w-1/2 origin-left preserve-3d"
                style={{ transformStyle: "preserve-3d" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -180 }}
                exit={{ rotateY: -180 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {/* front = current right */}
                <div className="absolute inset-0 overflow-hidden preserve-3d [backface-visibility:hidden]">
                  <RightPage spread={spreads[flip.from]} lang={lang} tr={tr} />
                  <FlipShade side="front" dir="next" />
                </div>
                {/* back = next left */}
                <div
                  className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {spreads[flip.from + 1] && (
                    <LeftPage spread={spreads[flip.from + 1]} lang={lang} tr={tr} />
                  )}
                  <FlipShade side="back" dir="next" />
                </div>
              </motion.div>
            )}

            {flip?.dir === "prev" && (
              <motion.div
                key="flip-prev"
                className="absolute left-0 top-0 h-full w-1/2 origin-right preserve-3d"
                style={{ transformStyle: "preserve-3d" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 180 }}
                exit={{ rotateY: 180 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                {/* front = current left */}
                <div className="absolute inset-0 overflow-hidden [backface-visibility:hidden]">
                  <LeftPage spread={spreads[flip.from]} lang={lang} tr={tr} />
                  <FlipShade side="front" dir="prev" />
                </div>
                {/* back = prev right */}
                <div
                  className="absolute inset-0 overflow-hidden [backface-visibility:hidden]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {spreads[flip.from - 1] && (
                    <RightPage spread={spreads[flip.from - 1]} lang={lang} tr={tr} />
                  )}
                  <FlipShade side="back" dir="prev" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nav arrows */}
        <NavButton
          side="left"
          disabled={index <= 0}
          onClick={goPrev}
        />
        <NavButton
          side="right"
          disabled={index >= total - 1}
          onClick={goNext}
        />
      </div>

      {/* ===== MOBILE: single page ===== */}
      <div
        ref={mobileRef}
        className="relative w-full max-w-sm scroll-mt-32 md:hidden book-perspective"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* a new page starts at its top; does nothing while hidden on desktop */}
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => mobileRef.current?.scrollIntoView()}>
          <motion.div
            key={mobileIndex}
            initial={{ rotateY: 25, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -25, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className={cn(
              "relative w-full overflow-hidden rounded-md bg-white shadow-[0_20px_50px_rgba(26,26,26,0.16)]",
              mobileCur.type !== "product" && "flex h-[calc(100dvh-210px)] min-h-[400px] flex-col",
            )}
          >
            {mobileCur.type === "product" && (
              <img
                src={mobileCur.product.image || "/placeholder.svg"}
                alt={lang === "ge" ? mobileCur.product.nameGe : mobileCur.product.nameEn}
                className="aspect-[4/3] w-full bg-soft-grey object-contain"
              />
            )}
            <LeftPage spread={mobileCur} lang={lang} tr={tr} />
            {mobileCur.type === "cover" && <RightPage spread={mobileCur} lang={lang} tr={tr} />}
          </motion.div>
        </AnimatePresence>

        <div className="sticky bottom-0 z-10 -mx-4 mt-4 flex items-center justify-center gap-6 border-t border-soft-grey bg-off-white/95 py-1.5 backdrop-blur">
          <button
            onClick={goPrev}
            disabled={index <= 0}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-12 text-center font-serif text-sm tracking-wide text-text-mid">
            {mobileIndex + 1} / {total}
          </span>
          <button
            onClick={goNext}
            disabled={index >= total - 1}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
            aria-label="Next page"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Page counter */}
      <p className="mt-6 hidden font-serif text-sm tracking-wide text-text-mid/70 md:block">
        {index + 1} / {total}
      </p>
    </div>
  )
}

function NavButton({
  side,
  disabled,
  onClick,
}: {
  side: "left" | "right"
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Previous page" : "Next page"}
      className={cn(
        "absolute top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-purple bg-white/90 text-purple shadow-lg [@media(hover:hover)]:opacity-0 backdrop-blur transition-all duration-300 hover:bg-purple hover:text-white group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0",
        side === "left" ? "-left-6" : "-right-6",
      )}
    >
      {side === "left" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
    </button>
  )
}

// gradient shadow that sweeps across the turning page
function FlipShade({ side, dir }: { side: "front" | "back"; dir: "next" | "prev" }) {
  const gradient =
    dir === "next"
      ? side === "front"
        ? "bg-gradient-to-l from-black/20 to-transparent"
        : "bg-gradient-to-r from-black/25 to-transparent"
      : side === "front"
        ? "bg-gradient-to-r from-black/20 to-transparent"
        : "bg-gradient-to-l from-black/25 to-transparent"
  return <div className={cn("pointer-events-none absolute inset-0", gradient)} aria-hidden />
}
