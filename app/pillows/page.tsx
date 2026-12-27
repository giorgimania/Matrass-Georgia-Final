import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "ბალიშები", description: "ბალიშები: კოლექცია მალე დაემატება." }

export default function PillowsPage() {
  return (
    <>
      <Navbar />
      <ComingSoon />
      <Footer />
    </>
  )
}
