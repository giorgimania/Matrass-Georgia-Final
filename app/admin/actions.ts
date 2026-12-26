"use server"

import { redirect } from "next/navigation"
import { isSetUp, isSignedIn, signIn, signOut } from "@/lib/admin-auth"
import { checkPrices } from "@/lib/prices"
import { savePrices } from "@/lib/prices-store"

// Each returns the lib/i18n key of the message to show.
export async function login(_: string | null, form: FormData) {
  if (!isSetUp()) return "admin.setup"
  if (!(await signIn(String(form.get("password") ?? "")))) return "admin.wrong"
  redirect("/admin")
}

export async function logout() {
  await signOut()
  redirect("/admin")
}

export async function save(input: unknown) {
  if (!(await isSignedIn())) return "admin.expired"
  const prices = checkPrices(input)
  if (!prices) return "admin.failed"
  try {
    await savePrices(prices)
  } catch (error) {
    console.error("Saving prices failed", error)
    return "admin.failed"
  }
  return "admin.saved"
}
