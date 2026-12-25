"use client"

import { useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { useLang, type Lang } from "@/lib/i18n"
import { usePageSound } from "@/lib/use-page-sound"
import { LeftPage, PhotoLabel, RightPage, spreads, type Spread } from "./pages"
import { TurningPage } from "./turning-page"
import { cn } from "@/lib/utils"

export function Flipbook({ initialSpread = 0 }: { initialSpread?: number }) {
  const { lang, tr } = useLang()
  const playSound = usePageSound()
  const [index, setIndex] = useState(initialSpread)
  // offset: how far a phone page was scrolled when it was turned
  const [flip, setFlip] = useState<null | { to: number; phone: boolean; offset: number }>(null)
  const reduceMotion = useReducedMotion()
  const mobileRef = useRef<HTMLDivElement>(null)

  const total = spreads.length

  useEffect(() => {
    setIndex(initialSpread)
  }, [initialSpread])

  const turnTo = useCallback(
    (to: number) => {
      if (flip || to === index || to < 0 || to >= total) return
      playSound()
      // a new page starts at its top; does nothing while hidden on desktop
      const top = mobileRef.current!.getBoundingClientRect().top
      mobileRef.current!.scrollIntoView({ behavior: "instant" })
      const offset = Math.min(0, top - mobileRef.current!.getBoundingClientRect().top)
      if (reduceMotion) setIndex(to)
      else setFlip({ to, phone: !window.matchMedia("(min-width: 768px)").matches, offset })
    },
    [flip, index, total, playSound, reduceMotion],
  )
  const goNext = useCallback(() => turnTo(index + 1), [turnTo, index])
  const goPrev = useCallback(() => turnTo(index - 1), [turnTo, index])

  // have the neighbouring pictures ready, so a turning page is never blank
  useEffect(() => {
    for (const s of [spreads[index - 1], spreads[index + 1]]) {
      if (s?.type !== "product") continue
      new Image().src = s.product.image
      if (s.product.realPhoto) new Image().src = s.product.realPhoto
    }
  }, [index])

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
    const toCover = () => turnTo(0)
    window.addEventListener("catalog-cover", toCover)
    return () => window.removeEventListener("catalog-cover", toCover)
  }, [turnTo])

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

  const mobileIndex = flip ? flip.to : index

  // while turning, the sheet lies between the earlier and the later spread
  const earlier = spreads[flip ? Math.min(index, flip.to) : index]
  const later = spreads[flip ? Math.max(index, flip.to) : index]
  const dir = flip && flip.to < index ? "prev" : "next"
  const finishTurn = () => {
    setIndex(flip!.to)
    setFlip(null)
  }

  const picker = (
    <select
      value={mobileIndex}
      onChange={(e) => turnTo(Number(e.target.value))}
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
        className="relative hidden max-h-[620px] min-h-0 w-full max-w-[1040px] flex-1 md:block"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* drop shadow beneath */}
        <div className="absolute -bottom-6 left-1/2 h-10 w-[85%] -translate-x-1/2 rounded-[50%] bg-text-dark/15 blur-2xl" />

        <div className="relative flex h-full w-full rounded-md bg-white shadow-[0_30px_80px_rgba(26,26,26,0.18)]">
          {/* Static left page */}
          <div className="relative h-full w-1/2 border-r border-soft-grey/70">
            <LeftPage spread={earlier} lang={lang} tr={tr} />
          </div>
          {/* Static right page */}
          <div className="relative h-full w-1/2">
            <RightPage spread={later} lang={lang} tr={tr} />
          </div>

          {/* faint spine */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-black/8 via-transparent to-black/8" />

          {flip && !flip.phone && (
            <div className="absolute inset-y-0 left-1/2 w-1/2">
              <TurningPage
                dir={dir}
                strips={16}
                front={<RightPage spread={earlier} lang={lang} tr={tr} />}
                back={<LeftPage spread={later} lang={lang} tr={tr} />}
                onDone={finishTurn}
              />
            </div>
          )}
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
        className="relative w-full max-w-sm scroll-mt-32 md:hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="relative">
          <div className={cn(flip && "overflow-clip rounded-md")}>
            <div style={flip && dir === "prev" ? { transform: `translateY(${flip.offset}px)` } : undefined}>
              <PhonePage spread={later} lang={lang} tr={tr} />
            </div>
          </div>
          {flip?.phone && (
            <div className="absolute inset-x-0 top-0 h-dvh">
              <TurningPage
                dir={dir}
                strips={10}
                front={<PhonePage spread={earlier} lang={lang} tr={tr} />}
                frontOffset={dir === "next" ? flip.offset : 0}
                back={<div className="h-full bg-[#fdfcfa]" />}
                onDone={finishTurn}
              />
            </div>
          )}
        </div>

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

// phones show one page per spread, as tall as its content
function PhonePage({ spread, lang, tr }: { spread: Spread; lang: Lang; tr: (k: string) => string }) {
  const product = spread.type === "product" ? spread.product : null
  const name = product && (lang === "ge" ? product.nameGe : product.nameEn)
  return (
    <div
      className={cn(
        "relative w-full overflow-clip rounded-md bg-white shadow-[0_20px_50px_rgba(26,26,26,0.16)]",
        !product && "flex h-[calc(100dvh-210px)] min-h-[400px] flex-col",
      )}
    >
      {product && <img src={product.image} alt={name!} decoding="sync" className="aspect-[4/3] w-full bg-off-white object-contain" />}
      {product?.genericPhoto && <PhotoLabel>{tr("catalog.photoSoon")}</PhotoLabel>}
      {product?.realPhoto && (
        <a href="#real-photo" className="absolute right-0 top-0 flex min-h-11 items-center px-3">
          <span className="rounded-full bg-white px-3 py-1 text-xs text-text-dark shadow-sm">
            {tr("catalog.studio")} · <span className="font-semibold text-purple">{tr("catalog.realPhoto")} ↓</span>
          </span>
        </a>
      )}
      <LeftPage spread={spread} lang={lang} tr={tr} />
      {product?.realPhoto && (
        <div id="real-photo" className="relative scroll-mt-20">
          <img src={product.realPhoto} alt={`${name}, ${tr("catalog.realPhoto")}`} decoding="sync" className="w-full bg-off-white" />
          <PhotoLabel className="bottom-3 right-3">{tr("catalog.realPhoto")}</PhotoLabel>
        </div>
      )}
      {spread.type === "cover" && <RightPage spread={spread} lang={lang} tr={tr} />}
    </div>
  )
}
