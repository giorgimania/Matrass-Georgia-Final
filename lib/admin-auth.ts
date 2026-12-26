import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

// One shared password, kept only in Vercel (Settings > Environment Variables > ADMIN_PASSWORD), never in the code.
// Changing it there signs everybody out.
const COOKIE = "matrass-admin"
const DAYS = 30
const MIN_LENGTH = 12

const password = () => process.env.ADMIN_PASSWORD ?? ""
export const isSetUp = () => password().length >= MIN_LENGTH

const same = (a: string, b: string) => {
  const hash = (s: string) => createHash("sha256").update(s).digest()
  return timingSafeEqual(hash(a), hash(b))
}

let key: Buffer | undefined
const sign = (expires: string) => {
  key ??= scryptSync(password(), "matrass-admin-session", 32)
  return createHmac("sha256", key).update(expires).digest("hex")
}

export async function signIn(attempt: string) {
  // shortcut: a pause slows guessing but does not lock anyone out; add a rate limit if there are ever several accounts
  await new Promise((r) => setTimeout(r, 1000))
  if (!isSetUp() || !same(attempt, password())) return false
  const expires = String(Date.now() + DAYS * 24 * 60 * 60 * 1000)
  ;(await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: DAYS * 24 * 60 * 60,
  })
  return true
}

export async function signOut() {
  ;(await cookies()).delete({ name: COOKIE, path: "/admin" })
}

export async function isSignedIn() {
  const [expires = "", signature = ""] = ((await cookies()).get(COOKIE)?.value ?? "").split(".")
  return isSetUp() && same(signature, sign(expires)) && Number(expires) > Date.now()
}
