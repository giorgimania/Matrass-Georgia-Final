"use client"

import Link from "next/link"
import { useLang } from "@/lib/i18n"
import { priceRange } from "@/lib/prices"
import { usePrices } from "@/lib/prices-context"
import { products } from "@/lib/products"
import { cn } from "@/lib/utils"

export function CompareTable() {
  const { lang, tr } = useLang()
  const prices = usePrices()
  const rows = products.map((p) => ({
    ...p,
    name: lang === "ge" ? p.nameGe : p.nameEn,
    facts: [
      ["compare.feel", p.feel && tr(`feel.${p.feel}`)],
      ["compare.springs", p.springs && tr(`springs.${p.springs}`)],
      ["compare.thickness", p.thickness && `${p.thickness} ${tr("unit.cm")}`],
      ["compare.price", priceRange(prices[p.slug])],
    ] as const,
  }))

  return (
    <main className="bg-white">
      <div className={cn("relative z-[31] mx-auto max-w-5xl px-6 py-12 sm:py-16", lang === "ge" && "font-georgian")}>
        <h1 className={cn("text-3xl font-bold text-text-dark sm:text-4xl", lang === "en" && "font-serif")}>{tr("nav.compare")}</h1>
        <p className="mt-3 text-text-mid">{tr("compare.hint")}</p>

        {/* a table on large screens; on phones every row is a card */}
        <table className="mt-8 w-full text-left text-sm max-md:block">
          <thead className="max-md:hidden">
            <tr className="border-b border-soft-grey text-text-mid">
              {["name", "feel", "springs", "thickness", "price"].map((c) => (
                <th key={c} scope="col" className="py-3 pr-4 font-medium">
                  {tr(`compare.${c}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:flex max-md:flex-col max-md:gap-3">
            {rows.map((p) => (
              <tr key={p.slug} className="border-soft-grey max-md:block max-md:rounded-xl max-md:border max-md:p-4 md:border-b">
                <th scope="row" className="font-semibold max-md:block md:pr-4">
                  <Link href={`/products?p=${p.slug}`} className="inline-block py-3 text-base text-purple underline-offset-4 hover:underline max-md:pt-0">
                    {p.name}
                  </Link>
                </th>
                {p.facts.map(([label, value]) => (
                  <td key={label} className="text-text-dark max-md:flex max-md:justify-between max-md:gap-4 max-md:py-1 max-md:text-right md:pr-4">
                    <span className="text-text-mid md:hidden">{tr(label)}</span>
                    {value ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-text-mid">
          {tr("compare.springsHelp")} {tr("compare.unknown")}
        </p>
      </div>
    </main>
  )
}
