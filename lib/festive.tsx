"use client"

import { createContext, useContext, type ReactNode } from "react"

// New Year look (snow, hat, lights). app/layout.tsx decides whether it is on; every festive piece asks useFestive().
const FestiveContext = createContext(false)
export const useFestive = () => useContext(FestiveContext)

export function FestiveProvider({ on, children }: { on: boolean; children: ReactNode }) {
  return <FestiveContext.Provider value={on}>{children}</FestiveContext.Provider>
}
