import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ComingSoon } from "@/components/coming-soon"

export const metadata: Metadata = { title: "გვერდი ვერ მოიძებნა" }

export default function NotFound() {
  return (
    <>
      <Navbar />
      <ComingSoon text="notFound" />
      <Footer />
    </>
  )
}
