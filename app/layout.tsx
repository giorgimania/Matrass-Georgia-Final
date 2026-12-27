import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter, Noto_Serif_Georgian, Noto_Sans_Georgian } from "next/font/google"
import { Snow } from "@/components/festive"
import { FestiveProvider } from "@/lib/festive"
import { LanguageProvider } from "@/lib/i18n"
import { PricesProvider } from "@/lib/prices-context"
import { getPrices } from "@/lib/prices-store"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: false,
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
})

const notoGeorgian = Noto_Serif_Georgian({
  subsets: ["georgian"],
  variable: "--font-noto-georgian",
  display: "swap",
})

const notoSansGeorgian = Noto_Sans_Georgian({
  subsets: ["georgian"],
  variable: "--font-noto-sans-georgian",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://matrasgeorgia.ge"),
  title: { default: "მატრასები თბილისში | Matrass Georgia", template: "%s | Matrass Georgia" },
  description: "საქართველოში დამზადებული ორთოპედიული მატრასები. ნახეთ მოდელები, ზომები და ფასები და შეუკვეთეთ WhatsApp-ით ან ტელეფონით.",
  // one address per page for Google, also when it is opened with www or ?p=
  alternates: { canonical: "./" },
  openGraph: { siteName: "Matrass Georgia", locale: "ka_GE", type: "website" },
}

// The New Year look ends by itself after Georgian Old New Year. Pages are rebuilt hourly so they notice the date.
export const revalidate = 3600
const FESTIVE_UNTIL = new Date("2027-01-15T00:00:00+04:00")

export const viewport: Viewport = {
  themeColor: "#f8f6f2",
  colorScheme: "light",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ka"
      className={`${playfair.variable} ${inter.variable} ${notoGeorgian.variable} ${notoSansGeorgian.variable} bg-background`}
    >
      <body className="antialiased">
        <FestiveProvider on={new Date() < FESTIVE_UNTIL}>
          <LanguageProvider>
            <PricesProvider prices={await getPrices()}>{children}</PricesProvider>
            <Snow />
          </LanguageProvider>
        </FestiveProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
