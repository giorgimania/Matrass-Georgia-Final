import type { Metadata } from "next"
import { LoginForm } from "@/components/admin/login-form"
import { PriceEditor } from "@/components/admin/price-editor"
import { Navbar } from "@/components/navbar"
import { isSignedIn } from "@/lib/admin-auth"
import { getPrices } from "@/lib/prices-store"

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } }

export default async function AdminPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100dvh-65px)] bg-off-white px-4 py-8 sm:px-6">
        {(await isSignedIn()) ? <PriceEditor saved={await getPrices()} /> : <LoginForm />}
      </main>
    </>
  )
}
