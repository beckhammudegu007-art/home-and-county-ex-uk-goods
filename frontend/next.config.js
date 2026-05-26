/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  images: {
    domains: ['images.unsplash.com', 'placehold.co'],
    unoptimized: true,
  },
  assetPrefix: process.env.GITHUB_PAGES ? '/ex-uk-store/' : '',
  basePath: process.env.GITHUB_PAGES ? '/ex-uk-store' : '',
}

module.exports = nextConfig