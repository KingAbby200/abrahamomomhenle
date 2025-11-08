// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // This disables Turbopack completely
  webpackDevMiddleware: config => config,
};

export default nextConfig;