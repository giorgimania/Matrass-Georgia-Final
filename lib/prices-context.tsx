"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Prices } from "./prices"

const PricesContext = createContext<Prices>({})
export const usePrices = () => useContext(PricesContext)

export function PricesProvider({ prices, children }: { prices: Prices; children: ReactNode }) {
  return <PricesContext.Provider value={prices}>{children}</PricesContext.Provider>
}
