import { get, put } from "@vercel/blob"
import { revalidatePath, unstable_cache, updateTag } from "next/cache"
import { checkPrices, startPrices, type Prices } from "./prices"

// Previews keep their own prices, so trying things out there never changes the real site.
const ENV = process.env.VERCEL_ENV ?? "local"
const FILE = `prices/${ENV}/current.json`

const connected = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN)

const readSaved = unstable_cache(
  async (): Promise<Prices> => {
    const file = await get(FILE, { access: "private", useCache: false })
    if (!file) return {} // nothing saved yet
    const saved = checkPrices(await new Response(file.stream).json())
    if (!saved) throw new Error(`${FILE} is damaged`)
    return saved
  },
  ["prices", ENV],
  { tags: ["prices"] },
)

/**
 * Throws if the storage cannot be read. That is on purpose: Next then keeps showing the last good page, while falling
 * back to startPrices would quietly put old prices on the site.
 */
export async function getPrices(): Promise<Prices> {
  return connected() ? { ...startPrices, ...(await readSaved()) } : startPrices
}

/** Takes only the mattresses that changed. */
export async function savePrices(changed: Prices) {
  if (!connected()) throw new Error("No Blob storage is connected to this project")
  const options = { access: "private", contentType: "application/json" } as const
  const body = JSON.stringify({ ...(await getPrices()), ...changed })
  // a dated copy first, so any earlier version can be brought back
  await put(`prices/${ENV}/history/${new Date().toISOString().replaceAll(":", "-")}.json`, body, options)
  await put(FILE, body, { ...options, allowOverwrite: true })
  updateTag("prices")
  revalidatePath("/", "layout")
}
