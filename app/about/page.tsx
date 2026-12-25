"use client"

import Link from "next/link"
import { Award, Moon, MapPin } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export default function AboutPage() {
  const { lang, tr } = useLang()
  const geSerif = lang === "ge" ? "font-georgian" : "font-serif"
  const geSans = lang === "ge" ? "font-georgian" : "font-sans"

  const values = [
    { icon: Award, title: "about.quality.title", body: "about.quality.body" },
    { icon: Moon, title: "about.comfort.title", body: "about.comfort.body" },
    { icon: MapPin, title: "about.georgian.title", body: "about.georgian.body" },
  ]

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <section className="bg-off-white">
          <div className="relative z-[31] mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
            <div className="max-w-xl">
              <h1 className={cn("text-4xl font-bold text-text-dark sm:text-5xl", geSerif)}>{tr("about.title")}</h1>
              <p className={cn("mt-6 text-pretty text-lg leading-relaxed text-text-mid", geSans)}>
                {tr("about.body")}
              </p>
            </div>
            <img
              src="/products/focus.webp"
              alt={lang === "ge" ? "მატრასი ფოკუსი" : "Focus mattress"}
              className="aspect-[4/3] w-full object-contain"
            />
          </div>
        </section>

        <section className="relative z-[31] mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-3 sm:py-20">
          {values.map((v) => (
            <div key={v.title}>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-light text-purple">
                <v.icon className="h-6 w-6" />
              </div>
              <h2 className={cn("mb-2 text-xl font-semibold text-text-dark", geSerif)}>{tr(v.title)}</h2>
              <p className={cn("leading-relaxed text-text-mid", geSans)}>{tr(v.body)}</p>
            </div>
          ))}
        </section>

        <section className="bg-purple-light px-6 py-14 text-center">
          <p className={cn("relative z-[31] text-xl font-medium text-text-dark sm:text-2xl", geSerif)}>{tr("catalog.tagline")}</p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-purple px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
          >
            {tr("hero.catalog")}
          </Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
