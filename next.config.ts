import type { NextConfig } from "next";

/**
 * Site estático: `next build` gera a pasta `out/`, que vai para o GitHub Pages.
 * `trailingSlash` faz cada rota virar `pasta/index.html`, que é o que o Pages
 * sabe servir sem configuração.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
