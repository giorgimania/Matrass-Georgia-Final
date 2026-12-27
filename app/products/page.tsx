"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { SnowBehind } from "@/components/festive"
import { Flipbook } from "@/components/flipbook/flipbook"
import { slugToSpreadIndex } from "@/components/flipbook/pages"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

function CatalogInner() {
  const { lang, tr } = useLang()
  const params = useSearchParams()
  const slug = params.get("p")
  const initial = slug ? slugToSpreadIndex(slug) : 0

  return (
    // fills the screen below the 65px navbar without page scrolling (very short screens still scroll); phones scroll normally
    <main className="min-h-[calc(100dvh-65px)] bg-off-white max-md:overflow-x-clip md:h-[calc(100dvh-65px)] md:min-h-[480px] md:overflow-hidden">
      <SnowBehind />
      <div className="relative z-[1] mx-auto flex max-w-6xl flex-col px-4 pt-3 md:h-full md:px-10 md:pb-5 md:pt-6">
        {/* Header bar above the book */}
        <div className="mb-3 flex shrink-0 items-center justify-between md:mb-4">
          <Link
            href="/compare"
            className={cn("-my-3 inline-flex items-center py-3 text-sm text-purple underline-offset-4 hover:underline", lang === "ge" && "font-georgian")}
          >
            {tr("nav.compare")}
          </Link>
          <Link
            href="/"
            className={cn("-my-3 inline-flex items-center gap-1.5 py-3 text-sm text-text-dark transition-opacity hover:opacity-70", lang === "ge" && "font-georgian")}
          >
            <ArrowLeft className="h-4 w-4" />
            {tr("catalog.back")}
          </Link>
        </div>

        <Flipbook initialSpread={initial} />
      </div>
    </main>
  )
}

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-off-white" />}>
        <CatalogInner />
      </Suspense>
    </>
  )
}
