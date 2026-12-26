// node scripts/check-prices.mjs : what the price page may and may not save
import assert from "node:assert/strict"
import { checkPrices, missingLengths, priceRange, shownPrices, startPrices } from "../lib/prices.ts"

assert.deepEqual(checkPrices(startPrices), startPrices)
for (const bad of [
  null, "x", [1], { nope: { 80: 1 } }, { __proto__: null, constructor: { 80: 1 } }, { smarti: {} }, { smarti: null },
  { smarti: { "80x210": 5 } }, { smarti: { "85x200": 5 } }, { smarti: { "80x200": 0 } }, { smarti: { "80x200": -5 } },
  { smarti: { "80x200": 5.5 } }, { smarti: { "80x200": "5" } }, { smarti: { "80x200": 100000 } },
]) assert.equal(checkPrices(bad), null, JSON.stringify(bad))
assert.deepEqual(shownPrices({ 80: 1, "80x200": 2 }), { byLength: true, entries: [["80x200", 2]] })
assert.equal(shownPrices({ 80: 1 }).byLength, false)
assert.equal(priceRange({ 80: 550, 200: 1000 }), "550–1000 ₾")
assert.equal(priceRange({ 80: 550 }), "550 ₾")
assert.deepEqual(missingLengths({ 80: 1, 90: 1, "80x200": 2 }), ["90"])
assert.deepEqual(missingLengths({ 80: 1, 90: 1 }), [])
console.log("prices ok")
