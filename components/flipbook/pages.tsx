"use client"

import { Phone } from "lucide-react"
import { useState } from "react"
import { Logo } from "@/components/logo"
import { type Lang } from "@/lib/i18n"
import { products, type Product, whatsappFor, MAP_URL, PHONE, PHONE_TEL } from "@/lib/products"
import { shownPrices } from "@/lib/prices"
import { usePrices } from "@/lib/prices-context"
import { cn } from "@/lib/utils"
import { PriceCalculator } from "./price-calculator"

type Tr = (k: string) => string

// A single physical page (half of a spread)
export function PageShell({
  children,
  className,
  side,
}: {
  children: React.ReactNode
  className?: string
  side: "left" | "right"
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col max-md:overflow-clip md:overflow-hidden",
        side === "left" ? "rounded-l-md" : "rounded-r-md",
        className,
      )}
    >
      {children}
    </div>
  )
}

/* ---------- COVER SPREAD ---------- */
export function CoverLeft({ tr }: { tr: Tr }) {
  return (
    <PageShell side="left" className="items-center justify-center bg-purple px-8 text-center text-white max-md:rounded-none">
      <Logo className="h-24 w-24" />
      <p className="mt-5 font-serif text-2xl font-semibold">Matrass Georgia</p>
      <p className="mt-1 font-serif text-sm">{tr("footer.premium")}</p>
    </PageShell>
  )
}

export function CoverRight({ lang, tr }: { lang: Lang; tr: Tr }) {
  return (
    <PageShell side="right" className="justify-center bg-off-white px-10 py-8">
      <h2 className={cn("mt-auto text-3xl font-bold leading-tight text-text-dark sm:text-4xl", lang === "ge" ? "font-georgian" : "font-serif")}>
        {tr("catalog.collection")}
      </h2>
      <div className="my-5 h-0.5 w-20 rounded-full bg-purple" />
      <p className={cn("text-pretty text-base leading-relaxed text-text-mid", lang === "ge" && "font-georgian")}>
        {tr("catalog.tagline")}
      </p>
      <img src="/products/elegance-float.webp" alt="" className="mt-4 min-h-0 w-full object-contain max-md:hidden md:max-h-56" />
      <p className={cn("mt-5 text-sm font-semibold text-purple", lang === "ge" && "font-georgian")}>{tr("catalog.turn")} →</p>
      <p className="mt-auto pt-6 text-xs tracking-wide text-text-mid/70">matrasgeorgia.ge</p>
    </PageShell>
  )
}

/* ---------- PRODUCT SPREAD ---------- */
export function ProductLeft({
  product,
  pageNum,
  lang,
  tr,
  children,
}: {
  product: Product
  pageNum: number
  lang: Lang
  tr: Tr
  children?: React.ReactNode
}) {
  const facts = [
    product.feel && tr(`feel.${product.feel}`),
    product.springs && tr(`springs.${product.springs}`),
    product.thickness && `${product.thickness} ${tr("unit.cm")}`,
  ].filter(Boolean)
  const { byLength, entries } = shownPrices(usePrices()[product.slug])
  const half = Math.ceil(entries.length / 2)
  const [choice, setChoice] = useState("")
  const name = lang === "ge" ? product.nameGe : product.nameEn
  return (
    <PageShell side="left" className="bg-[#fdfcfa] px-6 py-4 md:px-8 md:py-6">
      <div className="hidden items-start justify-between md:flex">
        <Logo className="h-5 w-5 text-purple" />
        <span className="font-serif text-xs text-text-mid">{pageNum}</span>
      </div>

      <h3 className={cn("text-2xl font-bold leading-tight text-text-dark md:mt-2", lang === "ge" ? "font-georgian" : "font-serif")}>
        {name}
      </h3>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-serif text-base italic text-text-mid">{lang === "ge" ? product.nameEn : product.nameGe}</p>
        {facts.map((fact) => (
          <span key={fact} className={cn("rounded-full bg-purple-light px-3 py-0.5 text-xs font-medium text-text-dark", lang === "ge" && "font-georgian")}>
            {fact}
          </span>
        ))}
      </div>
      <div className="my-2 h-0.5 w-12 md:my-3 shrink-0 rounded-full bg-purple" />

      {/* Long descriptions scroll here so the price and buttons always stay visible; on phones they come last, in full */}
      <p className={cn("text-[15px] leading-[1.8] text-text-mid [scrollbar-width:thin] max-md:order-last max-md:mt-5 md:min-h-12 md:flex-1 md:overflow-y-auto md:pr-1 md:text-sm md:leading-[1.7]", lang === "ge" && "font-georgian")}>
        {lang === "ge" ? product.descGe : product.descEn}
      </p>

      {byLength && <PriceCalculator slug={product.slug} onChoice={setChoice} />}

      {/* Size / price table, for products without a width x length price sheet */}
      {!byLength && (
        <div className="mt-3 grid shrink-0 grid-cols-2 gap-5">
          {/* two short columns, so every size and price shows at once */}
          {[entries.slice(0, half), entries.slice(half)].map((rows, i) => (
            <table key={i} className="w-full self-start text-sm">
              <thead>
                <tr className="text-left text-xs text-text-mid">
                  <th className="pb-1 font-medium">{tr("calc.width")}</th>
                  <th className="pb-1 text-right font-medium">{tr("catalog.price")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([size, price]) => (
                  <tr key={size} className="border-t border-soft-grey">
                    <td className="py-1.5 text-text-dark md:py-0.5">{size}</td>
                    <td className="py-1.5 text-right font-semibold text-purple md:py-0.5">{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      )}

      {product.fixedPrice && (
        <p className="mt-4 text-lg font-semibold text-purple">{product.fixedPrice} ₾</p>
      )}
      {product.contactForPrice && (
        <p className={cn("mt-4 text-sm font-semibold text-purple", lang === "ge" && "font-georgian")}>
          {tr("catalog.contactPrice")}
        </p>
      )}

      <p className={cn("mt-2 shrink-0 text-xs leading-snug text-text-mid", lang === "ge" && "font-georgian")}>
        {tr("catalog.warranty")} {tr("catalog.customSize")}
      </p>

      {children}

      {/* on phones the buttons come last and stick just above the bottom bar, so they are in view on the whole page */}
      <div className="mt-auto flex shrink-0 items-center gap-3 pt-4 text-sm font-semibold max-md:sticky max-md:bottom-[57px] max-md:z-[5] max-md:order-last max-md:-mx-6 max-md:bg-[#fdfcfa] max-md:px-6 max-md:pb-2 max-md:pt-2">
        <a
          href={whatsappFor(`${tr("wa.product")} ${name}${choice && `, ${choice}`}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 flex-1 items-center justify-center rounded-full bg-[#0F7A41] text-white transition-opacity hover:opacity-90 md:h-10"
        >
          WhatsApp
        </a>
        <a href={PHONE_TEL} className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-full bg-purple text-white transition-opacity hover:opacity-90 md:h-10">
          <Phone className="h-3.5 w-3.5" />
          {tr("catalog.call")}
        </a>
      </div>
    </PageShell>
  )
}

export function ProductRight({
  product,
  pageNum,
  lang,
  tr,
}: {
  product: Product
  pageNum: number
  lang: Lang
  tr: Tr
}) {
  const name = lang === "ge" ? product.nameGe : product.nameEn
  return (
    // same off-white as the photos, so they melt into the page
    <PageShell side="right" className={cn("relative items-center justify-center bg-off-white", product.realPhoto && "gap-4 p-6")}>
      <img src={product.image} alt={name} decoding="sync" className={cn("min-h-0 w-full object-contain", product.realPhoto && "flex-[3]")} />
      {product.realPhoto && (
        <div className="relative flex min-h-0 max-w-full flex-[2]">
          <img src={product.realPhoto} alt={`${name}, ${tr("catalog.realPhoto")}`} decoding="sync" className="max-h-full max-w-full rounded-xl object-contain" />
          <PhotoLabel className="bottom-2 right-2">{tr("catalog.realPhoto")}</PhotoLabel>
        </div>
      )}
      {product.genericPhoto && <PhotoLabel>{tr("catalog.photoSoon")}</PhotoLabel>}
      {product.realPhoto && <PhotoLabel>{tr("catalog.studio")}</PhotoLabel>}
      <span className="absolute bottom-5 right-6 font-serif text-xs text-text-mid">{pageNum}</span>
    </PageShell>
  )
}

// Says what a picture is: a real photo, or a stand-in until there is one. Needs a relative parent.
export function PhotoLabel({ children, className = "right-4 top-4" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("absolute rounded-full bg-white px-3 py-1 text-xs text-text-dark shadow-sm", className)}>
      {children}
    </span>
  )
}

/* ---------- BACK COVER (full spread) ---------- */
export function BackCover({ tr }: { tr: Tr }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center rounded-md bg-purple px-8 text-center text-white">
      <Logo className="h-28 w-28" />
      <p className="mt-6 font-serif text-2xl font-semibold">Matrass Georgia</p>
      <p className="mt-4 text-sm text-white/80">{PHONE}</p>
      <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="py-2 text-sm text-white/80 underline underline-offset-4 hover:text-white">
        {tr("contact.address")}
      </a>
      <a
        href={whatsappFor(tr("wa.hello"))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-7 rounded-full border border-white px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white md:py-2.5 hover:text-purple"
      >
        WhatsApp
      </a>
    </div>
  )
}

/* ---------- Spread definition ---------- */
export type Spread =
  | { type: "cover" }
  | { type: "product"; product: Product; index: number }
  | { type: "back" }

export const spreads: Spread[] = [
  { type: "cover" },
  ...products.map((product, index) => ({ type: "product" as const, product, index })),
  { type: "back" },
]

/** `children` go inside a product page, above the order buttons. */
export function LeftPage({ spread, lang, tr, children }: { spread: Spread; lang: Lang; tr: Tr; children?: React.ReactNode }) {
  if (spread.type === "cover") return <CoverLeft tr={tr} />
  if (spread.type === "back") return <BackCover tr={tr} />
  return <ProductLeft key={spread.product.slug} product={spread.product} pageNum={spread.index * 2 + 2} lang={lang} tr={tr}>{children}</ProductLeft>
}

export function RightPage({ spread, lang, tr }: { spread: Spread; lang: Lang; tr: Tr }) {
  if (spread.type === "cover") return <CoverRight lang={lang} tr={tr} />
  if (spread.type === "back") return <div className="h-full w-full rounded-r-md bg-purple" aria-hidden />
  return <ProductRight key={spread.product.slug} product={spread.product} pageNum={spread.index * 2 + 3} lang={lang} tr={tr} />
}

export function slugToSpreadIndex(slug: string): number {
  const pi = products.findIndex((p) => p.slug === slug)
  return pi >= 0 ? pi + 1 : 0
}
