/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // usual addresses of the old WordPress shop
  async redirects() {
    return ["/shop", "/shop/:path*", "/product/:path*", "/product-category/:path*"].map((source) => ({
      source,
      destination: "/products",
      permanent: true,
    }))
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
