import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "საწოლები", description: "საწოლები: კოლექცია მალე დაემატება." }

export default function BedsPage() {
  return (
    <>
      <Navbar />
      <ComingSoon />
      <Footer />
    </>
  )
}
