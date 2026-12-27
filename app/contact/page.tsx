"use client"

import { useState } from "react"
import { MapPin, MessageCircle, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useLang } from "@/lib/i18n"
import { MAP_URL, PHONE, PHONE_TEL, whatsappFor } from "@/lib/products"
import { cn } from "@/lib/utils"

export default function ContactPage() {
  const { lang, tr } = useLang()
  const [sent, setSent] = useState(false)
  const geSerif = lang === "ge" ? "font-georgian" : "font-serif"
  const geSans = lang === "ge" ? "font-georgian" : "font-sans"

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = ["name", "phone", "message"]
      .filter((k) => data.get(k))
      .map((k) => `${tr(`contact.${k}`)}: ${data.get(k)}`)
      .join("\n")
    window.open(whatsappFor(text), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="relative z-[31] mx-auto grid max-w-6xl gap-12 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <section>
            <h1 className={cn("text-3xl font-bold text-text-dark sm:text-5xl", geSerif)}>{tr("contact.title")}</h1>
            <div className="mt-8 flex flex-col gap-4 sm:max-w-sm">
              <a
                href={whatsappFor(tr("wa.hello"))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F7A41] px-8 py-4 text-base font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-purple px-8 py-4 text-base font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
              >
                <Phone className="h-5 w-5" />
                {PHONE}
              </a>
            </div>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("mt-6 inline-flex min-h-11 items-center gap-2 text-text-mid hover:text-text-dark", geSans)}
            >
              <MapPin className="h-5 w-5 shrink-0 text-purple" />
              <span>
                {tr("contact.address")} · <span className="text-purple underline underline-offset-4">{tr("contact.map")}</span>
              </span>
            </a>
          </section>

          <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-soft-grey bg-off-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-5">
              <label className="flex flex-col gap-1.5 text-left">
                <span className={cn("text-sm font-medium text-text-dark", geSans)}>{tr("contact.name")}</span>
                <input
                  type="text"
                  name="name"
                  required
                  className="rounded-lg border border-soft-grey bg-white px-4 py-3 text-base outline-none md:text-sm transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-left">
                <span className={cn("text-sm font-medium text-text-dark", geSans)}>{tr("contact.phone")}</span>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="rounded-lg border border-soft-grey bg-white px-4 py-3 text-base outline-none md:text-sm transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20"
                />
              </label>
              <label className="flex flex-col gap-1.5 text-left">
                <span className={cn("text-sm font-medium text-text-dark", geSans)}>{tr("contact.message")}</span>
                <textarea
                  name="message"
                  rows={4}
                  className="resize-none rounded-lg border border-soft-grey bg-white px-4 py-3 text-base outline-none md:text-sm transition-colors focus:border-purple focus:ring-2 focus:ring-purple/20"
                />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-purple px-8 py-3.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.02]"
              >
                {tr("contact.send")}
              </button>
              {sent && (
                <p role="status" className={cn("text-center text-sm font-medium text-text-dark", geSans)}>
                  {tr("contact.sent")}
                </p>
              )}
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
