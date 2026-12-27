"use client"

import { useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { memo, useCallback, useEffect, useRef, useState } from "react"
import { useLang, type Lang } from "@/lib/i18n"
import { usePageSound } from "@/lib/use-page-sound"
import { LeftPage, PhotoLabel, RightPage, spreads, type Spread } from "./pages"
import { PageStack, TurningPage } from "./turning-page"
import { cn } from "@/lib/utils"

// a sheet in the air, between spreads `low` and `high`
type Sheet = {
  id: number
  low: number
  high: number
  dir: "next" | "prev"
  phone: boolean
  /** how far a phone page was scrolled when it was turned */
  offset: number
}

// shortcut: more sheets than this at once would stutter on weak phones; the oldest one lands early
const MAX_SHEETS = 3

export function Flipbook({ initialSpread = 0 }: { initialSpread?: number }) {
  const { lang, tr } = useLang()
  const playSound = usePageSound()
  // index is the spread being turned to; the sheets catch up with it
  const [{ index, sheets }, setBook] = useState<{ index: number; sheets: Sheet[] }>({ index: initialSpread, sheets: [] })
  const nextId = useRef(0)
  const reduceMotion = useReducedMotion()
  const mobileRef = useRef<HTMLDivElement>(null)

  const total = spreads.length

  // the address follows the open page, so a shared link opens the same mattress
  useEffect(() => {
    const s = spreads[index]
    const url = s.type === "product" ? `/products?p=${s.product.slug}` : "/products"
    if (window.location.pathname + window.location.search !== url) window.history.replaceState(null, "", url)
  }, [index])

  const turnTo = useCallback(
    (to: number) => {
      if (to === index || to < 0 || to >= total) return
      playSound()
      // a new page starts at its top; does nothing while hidden on desktop
      const top = mobileRef.current!.getBoundingClientRect().top
      mobileRef.current!.scrollIntoView({ behavior: "instant" })
      const offset = Math.min(0, top - mobileRef.current!.getBoundingClientRect().top)
      if (reduceMotion) return setBook({ index: to, sheets: [] })

      const low = Math.min(index, to)
      const high = Math.max(index, to)
      const dir = to > index ? "next" : "prev"
      const phone = !window.matchMedia("(min-width: 768px)").matches
      const sheet: Sheet = { id: nextId.current++, low, high, dir, phone, offset }
      setBook(({ sheets }) => {
        // a jump from the list turns everything as one sheet, so it cannot share the air with others
        if ([...sheets, sheet].some((s) => s.high - s.low > 1)) return { index: to, sheets: [sheet] }
        // going back while that very sheet is still in the air turns it around
        if (sheets.some((s) => s.low === low)) return { index: to, sheets: sheets.map((s) => (s.low === low ? { ...s, dir } : s)) }
        return { index: to, sheets: [...sheets, sheet].slice(-MAX_SHEETS) }
      })
    },
    [index, total, playSound, reduceMotion],
  )
  const land = useCallback((id: number) => setBook((b) => ({ ...b, sheets: b.sheets.filter((s) => s.id !== id) })), [])
  const goNext = useCallback(() => turnTo(index + 1), [turnTo, index])
  const goPrev = useCallback(() => turnTo(index - 1), [turnTo, index])

  // have the neighbouring pictures ready, so a turning page is never blank
  useEffect(() => {
    for (const s of [-2, -1, 1, 2].map((n) => spreads[index + n])) {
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
      // a held key turns pages only as fast as they land
      if (e.repeat && sheets.length >= MAX_SHEETS) return
      if (e.key === "ArrowRight") goNext()
      if (e.key === "ArrowLeft") goPrev()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [goNext, goPrev, sheets.length])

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

  // the resting pages: left of the first sheet in the air, right of the last one
  const first = sheets.reduce<Sheet | null>((a, s) => (a && a.low < s.low ? a : s), null)
  const last = sheets.reduce<Sheet | null>((a, s) => (a && a.low > s.low ? a : s), null)
  const leftSpread = spreads[first ? first.low : index]
  const rightSpread = spreads[last ? last.high : index]
  const phone = sheets.some((s) => s.phone)
  const air = <PageStack>{sheets.map((s) => <AirSheet key={s.id} sheet={s} onLand={land} />)}</PageStack>

  const picker = (
    <select
      value={index}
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
          <div className="relative h-full w-1/2">
            <LeftPage spread={leftSpread} lang={lang} tr={tr} />
          </div>
          {/* Static right page */}
          <div className="relative h-full w-1/2">
            <RightPage spread={rightSpread} lang={lang} tr={tr} />
          </div>

          {sheets.length > 0 && !phone && <div className="absolute inset-y-0 left-1/2 w-1/2">{air}</div>}

          {/* faint spine, above the turning sheets so it never blinks */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-6 -translate-x-1/2 bg-gradient-to-r from-black/8 via-transparent to-black/8" />
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-full bg-soft-grey/70" />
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
          <div className={cn(phone && "overflow-clip rounded-md")}>
            <div style={last?.dir === "prev" && last.offset ? { transform: `translateY(${last.offset}px)` } : undefined}>
              <PhonePage spread={rightSpread} lang={lang} tr={tr} />
            </div>
          </div>
          {phone && <div className="absolute inset-x-0 top-0 h-dvh">{air}</div>}
        </div>

        <div className="sticky bottom-0 z-10 -mx-4 mt-4 flex items-center justify-center gap-3 border-t border-soft-grey bg-off-white/95 px-4 py-1.5 backdrop-blur">
          <button
            onClick={goPrev}
            disabled={index <= 0}
            className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
            aria-label={tr("catalog.prev")}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {picker}
          <button
            onClick={goNext}
            disabled={index >= total - 1}
            className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-purple text-purple disabled:opacity-30"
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
          {index + 1} / {total}
        </span>
      </div>
    </div>
  )
}

// memo: a sheet already in the air is not redrawn when another one is turned
const AirSheet = memo(function AirSheet({ sheet, onLand }: { sheet: Sheet; onLand: (id: number) => void }) {
  const { lang, tr } = useLang()
  const { id, low, high, dir, phone, offset } = sheet
  return (
    <TurningPage
      dir={dir}
      order={low}
      strips={phone ? 10 : 12}
      front={phone ? <PhonePage spread={spreads[low]} lang={lang} tr={tr} /> : <RightPage spread={spreads[low]} lang={lang} tr={tr} />}
      frontOffset={dir === "next" ? offset : 0}
      back={phone ? <div className="h-full bg-[#fdfcfa]" /> : <LeftPage spread={spreads[high]} lang={lang} tr={tr} />}
      onDone={() => onLand(id)}
    />
  )
})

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
        "absolute top-1/2 z-20 flex touch-manipulation h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-purple bg-white/90 text-purple shadow-lg outline-none backdrop-blur transition-all duration-300 hover:bg-purple hover:text-white focus-visible:ring-4 focus-visible:ring-purple/30 disabled:pointer-events-none disabled:opacity-0",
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
      <LeftPage spread={spread} lang={lang} tr={tr}>
        {product?.realPhoto && (
          <div id="real-photo" className="relative order-last -mx-6 mt-5 scroll-mt-20">
            <img src={product.realPhoto} alt={`${name}, ${tr("catalog.realPhoto")}`} decoding="sync" className="w-full bg-off-white" />
            <PhotoLabel className="bottom-3 right-3">{tr("catalog.realPhoto")}</PhotoLabel>
          </div>
        )}
      </LeftPage>
      {spread.type === "cover" && <RightPage spread={spread} lang={lang} tr={tr} />}
    </div>
  )
}
