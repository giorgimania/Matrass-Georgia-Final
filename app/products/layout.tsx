import type { Metadata } from "next"

// the page itself runs in the browser, so its title lives here
export const metadata: Metadata = {
  title: "მატრასების კატალოგი და ფასები",
  description: "მატრასები ზომებითა და ფასებით: შეფუთული და ბონელის ზამბარები, რბილი და მყარი მოდელები.",
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children
}
