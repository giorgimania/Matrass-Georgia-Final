import type { MetadataRoute } from "next"

// beds and pillows join when they have products
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/compare", "/about", "/contact"].map((path) => ({ url: `https://matrasgeorgia.ge${path}` }))
}
