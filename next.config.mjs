/** Static export for GitHub Pages: `npm run build` writes the whole site to out/. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
