import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CompareTable } from "@/components/compare-table"

export const metadata: Metadata = {
  title: "მატრასების შედარება",
  description: "შეადარეთ მატრასები სიმყარის, ზამბარის, სისქის და ფასის მიხედვით.",
}

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <CompareTable />
      <Footer />
    </>
  )
}
