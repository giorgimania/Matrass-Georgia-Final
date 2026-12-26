"use client"

import { useActionState } from "react"
import { login } from "@/app/admin/actions"
import { useLang } from "@/lib/i18n"

export function LoginForm() {
  const { tr } = useLang()
  const [error, action, pending] = useActionState(login, null)
  return (
    <form action={action} className="mx-auto mt-10 flex max-w-sm flex-col gap-5 rounded-2xl border border-soft-grey bg-white p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-text-dark">{tr("admin.title")}</h1>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-text-dark">
        {tr("admin.password")}
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          required
          className="rounded-lg border border-soft-grey px-4 py-3 text-base outline-none focus:border-purple focus:ring-2 focus:ring-purple/20"
        />
      </label>
      {error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {tr(error)}
        </p>
      )}
      <button disabled={pending} className="rounded-full bg-purple px-8 py-3.5 text-sm font-semibold text-white disabled:opacity-50">
        {tr("admin.signIn")}
      </button>
    </form>
  )
}
