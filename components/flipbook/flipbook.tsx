"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { useLang } from "@/lib/i18n"
import { usePageSound } from "@/lib/use-page-sound"
import { LeftPage, PhotoLabel, RightPage, spreads } from "./pages"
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
      // Alt+Left is the browser's Back
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [goNext, goPrev])

  // "Mattresses" in the menu, clicked while the catalog is already open
  useEffect(() => {
    const toCover = () => setIndex(0)
    window.addEventListener("catalog-cover", toCover)
    return () => window.removeEventListener("catalog-cover", toCover)
  }, [])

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

  const picker = (
    <select
      value={mobileIndex}
      onChange={(e) => !flip && setIndex(Number(e.target.value))}
      aria-label={tr("catalog.choose")}
      className={cn(
        "h-11 min-w-0 cursor-pointer rounded-full border border-soft-grey bg-white px-4 text-base text-text-dark outline-none transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20 max-md:flex-1 md:h-9 md:text-sm",
        lang === "ge" && "font-georgian",
      )}
    >
      {spreads.map((s, i) => (
        <option key={i} value={i}>
          {s.type === "cover"
            ? tr("catalog.collection")
            : s.type === "back"
              ? tr("nav.contact")
              : lang === "ge"
                ? s.product.nameGe
                : s.product.nameEn}
        </option>
      ))}
    </select>
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center">
      {/* ===== DESKTOP: two-page book ===== */}
      <div
        className="relative hidden max-h-[620px] min-h-0 w-full max-w-[1040px] flex-1 md:block book-perspective"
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
          label={tr("catalog.prev")}
          disabled={index <= 0}
          onClick={goPrev}
        />
        <NavButton
          side="right"
          label={tr("catalog.next")}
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
              "relative w-full overflow-clip rounded-md bg-white shadow-[0_20px_50px_rgba(26,26,26,0.16)]",
              mobileCur.type !== "product" && "flex h-[calc(100dvh-210px)] min-h-[400px] flex-col",
            )}
          >
            {mobileCur.type === "product" && (
              <img
                src={mobileCur.product.image}
                alt={lang === "ge" ? mobileCur.product.nameGe : mobileCur.product.nameEn}
                className="aspect-[4/3] w-full bg-off-white object-contain"
              />
            )}
            {mobileCur.type === "product" && mobileCur.product.genericPhoto && (
              <PhotoLabel>{tr("catalog.photoSoon")}</PhotoLabel>
            )}
            {mobileCur.type === "product" && mobileCur.product.realPhoto && (
              <a href="#real-photo" className="absolute right-0 top-0 flex min-h-11 items-center px-3">
                <span className="rounded-full bg-white px-3 py-1 text-xs text-text-dark shadow-sm">
                  {tr("catalog.studio")} · <span className="font-semibold text-purple">{tr("catalog.realPhoto")} ↓</span>
                </span>
              </a>
            )}
            <LeftPage spread={mobileCur} lang={lang} tr={tr} />
            {mobileCur.type === "product" && mobileCur.product.realPhoto && (
              <div id="real-photo" className="relative scroll-mt-20">
                <img
                  src={mobileCur.product.realPhoto}
                  alt={`${lang === "ge" ? mobileCur.product.nameGe : mobileCur.product.nameEn}, ${tr("catalog.realPhoto")}`}
                  loading="lazy"
                  className="w-full bg-off-white"
                />
                <PhotoLabel className="bottom-3 right-3">{tr("catalog.realPhoto")}</PhotoLabel>
              </div>
            )}
            {mobileCur.type === "cover" && <RightPage spread={mobileCur} lang={lang} tr={tr} />}
          </motion.div>
        </AnimatePresence>

        <div className="sticky bottom-0 z-10 -mx-4 mt-4 flex items-center justify-center gap-3 border-t border-soft-grey bg-off-white/95 px-4 py-1.5 backdrop-blur">
          <button
            onClick={goPrev}
            disabled={index <= 0}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
            aria-label={tr("catalog.prev")}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {picker}
          <button
            onClick={goNext}
            disabled={index >= total - 1}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
            aria-label={tr("catalog.next")}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Product picker and page counter */}
      <div className="mt-4 hidden shrink-0 items-center gap-3 md:flex">
        {picker}
        <span className="font-serif text-sm tracking-wide text-text-mid">
          {mobileIndex + 1} / {total}
        </span>
      </div>
    </div>
  )
}

function NavButton({
  side,
  disabled,
  label,
  onClick,
}: {
  side: "left" | "right"
  label: string
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        "absolute top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-purple bg-white/90 text-purple shadow-lg outline-none backdrop-blur transition-all duration-300 hover:bg-purple hover:text-white focus-visible:ring-4 focus-visible:ring-purple/30 disabled:pointer-events-none disabled:opacity-0",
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
