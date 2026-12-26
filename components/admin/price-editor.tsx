"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { logout, save } from "@/app/admin/actions"
import { useLang } from "@/lib/i18n"
import { CURRENCY, LENGTHS, missingLengths, shownPrices, WIDTHS, type Prices } from "@/lib/prices"
import { products } from "@/lib/products"
import { cn } from "@/lib/utils"

// what is typed in the boxes: slug -> "WIDTHxLENGTH" or "WIDTH" -> digits
type Draft = Record<string, Record<string, string>>

const toDraft = (prices: Prices): Draft =>
  Object.fromEntries(
    products.map(({ slug }) => [slug, Object.fromEntries(Object.entries(prices[slug]).map(([k, v]) => [k, String(v)]))]),
  )

const toPrices = (draft: Draft): Prices =>
  Object.fromEntries(
    Object.entries(draft).map(([slug, cells]) => [
      slug,
      Object.fromEntries(Object.entries(cells).filter(([, v]) => Number(v) > 0).map(([k, v]) => [k, Number(v)])),
    ]),
  )

export function PriceEditor({ saved }: { saved: Prices }) {
  const { lang, tr } = useLang()
  const [onSite, setOnSite] = useState(saved)
  const [draft, setDraft] = useState(() => toDraft(saved))
  const [message, setMessage] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const dialog = useRef<HTMLDialogElement>(null)

  const next = toPrices(draft)
  const nameOf = (p: (typeof products)[number]) => (lang === "ge" ? p.nameGe : p.nameEn)
  const changes = products.flatMap((p) =>
    [...new Set([...Object.keys(onSite[p.slug]), ...Object.keys(next[p.slug])])]
      .map((key) => ({ slug: p.slug, name: nameOf(p), key, from: onSite[p.slug][key], to: next[p.slug][key] }))
      .filter((c) => c.from !== c.to),
  )
  const emptied = products.find((p) => !Object.keys(next[p.slug]).length)
  const unfinished = products.find((p) => missingLengths(next[p.slug]).length)
  const problem = emptied
    ? `${tr("admin.empty")} ${nameOf(emptied)}`
    : unfinished && `${nameOf(unfinished)}. ${tr("admin.missing")} ${missingLengths(next[unfinished.slug]).join(", ")}`

  // leaving with unsaved changes asks first
  const dirty = changes.length > 0
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [dirty])

  const edit = (slug: string, key: string, value: string) => {
    setMessage(null)
    setDraft((d) => ({ ...d, [slug]: { ...d[slug], [key]: value.replace(/\D/g, "").slice(0, 5) } }))
  }

  const confirm = () =>
    startTransition(async () => {
      // only what changed, so someone editing another mattress at the same time is not overwritten
      const changed = Object.fromEntries(changes.map(({ slug }) => [slug, Object.fromEntries(shownPrices(next[slug]).entries)]))
      const result = await save(changed).catch(() => "admin.failed")
      if (result === "admin.saved") {
        setOnSite({ ...onSite, ...changed })
        setDraft(toDraft({ ...onSite, ...changed }))
      }
      setMessage(result)
      dialog.current?.close()
    })

  const primary = "rounded-full bg-purple px-6 py-3 text-sm font-semibold text-white disabled:opacity-40"
  const secondary = "rounded-full border border-purple bg-white px-5 py-3 text-sm font-semibold text-purple disabled:opacity-40"

  return (
    <div className="mx-auto max-w-2xl pb-28">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-text-dark sm:text-3xl">{tr("admin.title")}</h1>
        <form action={logout}>
          <button className="py-3 text-sm text-text-mid underline">{tr("admin.signOut")}</button>
        </form>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-text-mid">{tr("admin.help")}</p>

      <div className="mt-6 flex flex-col gap-3">
        {products.map((p) => {
          // the "any length" column is only for mattresses that have such prices
          const byWidth = Object.keys({ ...onSite[p.slug], ...next[p.slug] }).some((key) => !key.includes("x"))
          const columns = [...(byWidth ? [""] : []), ...LENGTHS.map((l) => `x${l}`)]
          const count = changes.filter((c) => c.slug === p.slug).length
          return (
            <details key={p.slug} className="rounded-xl border border-soft-grey bg-white">
              <summary className="cursor-pointer px-4 py-4 font-semibold text-text-dark">
                {nameOf(p)}
                {count > 0 && <span className="ml-3 rounded-full bg-purple px-2 py-0.5 text-xs text-white">{count}</span>}
              </summary>
              <div className="px-4 pb-4">
                {byWidth && <p className="mb-3 rounded-lg bg-purple-light p-3 text-sm text-text-dark">{tr("admin.anyNote")}</p>}
                <table className="w-full table-fixed text-sm">
                  <thead>
                    <tr className="text-left text-xs text-text-mid">
                      <th className="w-16 pb-2 font-medium">{tr("admin.width")}</th>
                      {columns.map((c) => (
                        <th key={c} className="px-1 pb-2 font-medium">
                          {c ? `${tr("admin.length")} ${c.slice(1)}` : tr("admin.anyLength")}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {WIDTHS.map((w) => (
                      <tr key={w}>
                        <th className="text-left font-medium text-text-dark">{w}</th>
                        {columns.map((c) => {
                          const key = `${w}${c}`
                          return (
                            <td key={c} className="p-1">
                              <input
                                inputMode="numeric"
                                aria-label={`${nameOf(p)}, ${key}, ${CURRENCY}`}
                                value={draft[p.slug][key] ?? ""}
                                onChange={(e) => edit(p.slug, key, e.target.value)}
                                className={cn(
                                  "w-full rounded-lg border border-soft-grey px-2 py-2 text-base outline-none focus:border-purple focus:ring-2 focus:ring-purple/20",
                                  next[p.slug][key] !== onSite[p.slug][key] && "border-purple bg-purple-light",
                                )}
                              />
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )
        })}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-soft-grey bg-white px-4 py-3">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <p role="status" className={cn("text-sm", problem || (message && message !== "admin.saved") ? "font-medium text-red-700" : "text-text-dark")}>
            {problem ||
              (message ? tr(message) : dirty ? `${tr("admin.changes")} ${changes.length}` : tr("admin.noChanges"))}
          </p>
          <button className={cn(primary, "shrink-0")} disabled={!dirty || Boolean(problem)} onClick={() => dialog.current?.showModal()}>
            {tr("admin.review")}
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="check-title"
        className="m-auto max-h-[85dvh] w-[min(92vw,32rem)] flex-col rounded-2xl bg-white p-5 backdrop:bg-black/40 open:flex"
      >
        <h2 id="check-title" className="text-xl font-bold text-text-dark">
          {tr("admin.check")}
        </h2>
        <ul className="my-4 min-h-0 flex-1 overflow-y-auto text-sm">
          {changes.map((c) => (
            <li key={c.slug + c.key} className="border-b border-soft-grey py-2">
              <span className="text-text-mid">
                {c.name}, {c.key.replace("x", "×")}:{" "}
              </span>
              <span className="font-semibold text-text-dark">
                {c.from ? `${c.from} ${CURRENCY}` : tr("admin.added")} → {c.to ? `${c.to} ${CURRENCY}` : tr("admin.removed")}
              </span>
              {c.from && c.to && Math.abs(c.to - c.from) > c.from * 0.3 && (
                <span className="block font-medium text-red-700">{tr("admin.big")}</span>
              )}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap justify-end gap-2">
          <button className={secondary} disabled={pending} onClick={() => dialog.current?.close()}>
            {tr("admin.back")}
          </button>
          <button className={cn(secondary, "border-transparent")} disabled={pending} onClick={() => { setDraft(toDraft(onSite)); dialog.current?.close() }}>
            {tr("admin.undo")}
          </button>
          <button className={primary} disabled={pending} onClick={confirm}>
            {pending ? tr("admin.saving") : tr("admin.save")}
          </button>
        </div>
      </dialog>
    </div>
  )
}
