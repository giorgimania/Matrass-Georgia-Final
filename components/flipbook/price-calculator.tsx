"use client"

import { useState } from "react"
import { useLang } from "@/lib/i18n"
import { CURRENCY, prices } from "@/lib/prices"
import { cn } from "@/lib/utils"

// One-person bed. The price sheets have no 180cm length, so the shortest one (190) is preselected.
const DEFAULT_WIDTH = 90

export function PriceCalculator({ slug }: { slug: string }) {
  const { lang, tr } = useLang()
  const sizes = Object.keys(prices[slug]).map((k) => k.split("x").map(Number))
  const widths = [...new Set(sizes.map(([w]) => w))].sort((a, b) => a - b)
  const lengthsFor = (w: number) => sizes.filter((s) => s[0] === w).map((s) => s[1]).sort((a, b) => a - b)

  const [width, setWidth] = useState(widths.includes(DEFAULT_WIDTH) ? DEFAULT_WIDTH : widths[0])
  const [length, setLength] = useState(lengthsFor(width)[0])
  const lengths = lengthsFor(width)
  const price = prices[slug][`${width}x${length}`]

  const changeWidth = (w: number) => {
    setWidth(w)
    if (!lengthsFor(w).includes(length)) setLength(lengthsFor(w)[0])
  }

  const geFont = lang === "ge" && "font-georgian"
  const select =
    "mt-1 w-full cursor-pointer rounded-lg border border-soft-grey bg-white px-1.5 py-1.5 text-base text-text-dark md:px-2 md:text-sm outline-none transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20"

  return (
    <div className={cn("mt-3 shrink-0", geFont)}>
      <div className="grid grid-cols-[5fr_3fr] gap-2 text-[11px] text-text-mid">
        <label>
          {tr("calc.width")}
          <select className={select} value={width} onChange={(e) => changeWidth(Number(e.target.value))}>
            {widths.map((w) => (
              <option key={w} value={w}>
                {w === DEFAULT_WIDTH ? `${w} (${tr("calc.onePerson")})` : w}
              </option>
            ))}
          </select>
        </label>
        <label>
          {tr("calc.length")}
          <select className={select} value={length} onChange={(e) => setLength(Number(e.target.value))}>
            {lengths.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="mt-2 flex items-baseline gap-2">
        {price ? (
          <>
            <span className="font-sans text-3xl font-bold text-purple">
              {price} {CURRENCY}
            </span>
            <span className="text-[11px] text-text-mid">{tr("calc.retail")}</span>
          </>
        ) : (
          <span className="text-sm font-semibold text-purple">{tr("calc.contact")}</span>
        )}
      </p>
    </div>
  )
}
