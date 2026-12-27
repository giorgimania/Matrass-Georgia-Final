import type { Metadata } from "next"

// the page itself runs in the browser, so its title lives here
export const metadata: Metadata = {
  title: "კონტაქტი",
  description: "დაგვიკავშირდით WhatsApp-ით ან ტელეფონით +995 555 59 13 06. მისამართი: ტარიელ ფუტკარაძის 2, თბილისი.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
