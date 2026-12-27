"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLang } from "@/lib/i18n"
import { priceRange } from "@/lib/prices"
import { usePrices } from "@/lib/prices-context"
import { products } from "@/lib/products"
import { cn } from "@/lib/utils"

const featuredSlugs = ["elegance", "memory-therapy-anatomic", "ultra-bag", "bio-memory-orthopedic", "eco-tobra", "focus"]

export function FeaturedProducts() {
  const { lang, tr } = useLang()
  const prices = usePrices()
  const geFont = lang === "ge" ? "font-georgian" : "font-serif"
  const featured = featuredSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean) as typeof products

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="relative z-[31] mx-auto max-w-6xl px-6">
        <h2 className={cn("text-3xl font-bold text-text-dark sm:text-4xl", geFont)}>{tr("featured.title")}</h2>
        <p className={cn("mt-3 text-sm text-text-mid", lang === "ge" && "font-georgian")}>{tr("featured.note")}</p>

        {/* phones swipe a row; larger screens show every card */}
        <div className="-mx-6 mt-8 flex snap-x scroll-px-6 gap-5 overflow-x-auto px-6 py-1 hide-scrollbar sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {featured.map((p) => (
            <Link
              key={p.slug}
              href={`/products?p=${p.slug}`}
              className="group relative w-[78vw] shrink-0 snap-start rounded-2xl sm:w-auto"
            >
              {p.onSale && (
                <span className="absolute left-3 top-3 z-10 rounded-full bg-purple px-3 py-1 text-xs font-semibold text-white">
                  {tr("catalog.sale")}
                </span>
              )}
              <img
                src={p.image}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl bg-off-white object-contain"
              />
              <h3 className={cn("mt-4 text-xl font-semibold leading-snug text-text-dark", geFont)}>
                {lang === "ge" ? p.nameGe : p.nameEn}
              </h3>
              <p className="mt-1 text-lg font-semibold text-purple">
                {p.contactForPrice ? tr("catalog.contactPrice") : priceRange(prices[p.slug])}
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-text-mid group-hover:text-purple">
                {tr("featured.open")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/products"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-purple px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] max-sm:w-full sm:mt-12"
        >
          {tr("hero.catalog")}
        </Link>
        <Link
          href="/compare"
          className="mt-3 inline-flex items-center justify-center rounded-full border border-purple bg-white px-7 py-3.5 text-sm font-semibold text-purple transition-transform duration-200 hover:scale-[1.03] max-sm:w-full sm:ml-4 sm:mt-0"
        >
          {tr("nav.compare")}
        </Link>
      </div>
    </section>
  )
}
