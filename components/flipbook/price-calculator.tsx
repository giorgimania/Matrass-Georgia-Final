"use client"

import { useEffect, useState } from "react"
import { useLang } from "@/lib/i18n"
import { CURRENCY, shownPrices } from "@/lib/prices"
import { usePrices } from "@/lib/prices-context"
import { cn } from "@/lib/utils"

// Widths up to this are labelled as a one-person bed.
const ONE_PERSON_MAX = 90

export function PriceCalculator({ slug, onChoice }: { slug: string; onChoice: (choice: string) => void }) {
  const { lang, tr } = useLang()
  const table = usePrices()[slug]
  const sizes = shownPrices(table).entries.map(([k]) => k.split("x").map(Number))
  const widths = [...new Set(sizes.map(([w]) => w))].sort((a, b) => a - b)
  const lengthsFor = (w: number) => sizes.filter((s) => s[0] === w).map((s) => s[1]).sort((a, b) => a - b)

  const [width, setWidth] = useState(widths[0])
  const [length, setLength] = useState(lengthsFor(width)[0])
  const lengths = lengthsFor(width)
  const price = table[`${width}x${length}`]

  // the WhatsApp message carries the size and price shown here
  useEffect(() => {
    onChoice(`${width}x${length}, ${price} ${CURRENCY}`)
  }, [width, length, price, onChoice])

  const changeWidth = (w: number) => {
    setWidth(w)
    if (!lengthsFor(w).includes(length)) setLength(lengthsFor(w)[0])
  }

  const geFont = lang === "ge" && "font-georgian"
  const select =
    "mt-1 w-full cursor-pointer rounded-lg border border-soft-grey bg-white px-1.5 py-1.5 text-base text-text-dark max-md:h-11 md:px-2 md:text-sm outline-none transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20"

  return (
    <div className={cn("mt-3 shrink-0", geFont)}>
      <div className="grid grid-cols-[5fr_3fr] gap-2 text-xs text-text-mid md:text-[11px]">
        <label>
          {tr("calc.width")}
          <select className={select} value={width} onChange={(e) => changeWidth(Number(e.target.value))}>
            {widths.map((w) => (
              <option key={w} value={w}>
                {w <= ONE_PERSON_MAX ? `${w} (${tr("calc.onePerson")})` : w}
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
            <span className="text-xs text-text-mid">{tr("calc.retail")}</span>
          </>
        ) : (
          <span className="text-sm font-semibold text-purple">{tr("calc.contact")}</span>
        )}
      </p>
    </div>
  )
}
