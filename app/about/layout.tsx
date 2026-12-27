import type { Metadata } from "next"

// the page itself runs in the browser, so its title lives here
export const metadata: Metadata = {
  title: "ჩვენ შესახებ",
  description: "Matrass Georgia: ორთოპედიული მატრასების მწარმოებელი თბილისში.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
