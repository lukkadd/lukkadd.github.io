// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/** @typedef {{ file: string; weight: string | number; style?: "normal" | "italic" }} Variant */

/**
 * Builds a local font family entry for the Astro Fonts API.
 * @param {string} name
 * @param {string} cssVariable
 * @param {[Variant, ...Variant[]]} variants
 * @param {string[]} fallbacks
 */
const localFont = (name, cssVariable, variants, fallbacks) => ({
  name,
  cssVariable,
  provider: fontProviders.local(),
  fallbacks,
  options: {
    variants: /** @type {[any, ...any[]]} */ (
      variants.map(({ file, weight, style = "normal" }) => ({
        weight,
        style,
        src: [`./src/assets/fonts/${file}`],
      }))
    ),
  },
});

// https://astro.build/config
export default defineConfig({
  site: "https://lukkadd.github.io",
  integrations: [sitemap()],
  redirects: {
    "/dev": "/",
  },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: { plugins: [tailwindcss()] },
  fonts: [
    localFont(
      "Astro",
      "--font-astro",
      [{ file: "Astro.woff2", weight: 400 }],
      ["system-ui", "sans-serif"],
    ),
    localFont(
      "Nasalization",
      "--font-nasalization",
      [{ file: "Nasalization.woff2", weight: 400 }],
      ["system-ui", "sans-serif"],
    ),
    {
      name: "Quicksand",
      cssVariable: "--font-quicksand",
      provider: fontProviders.google(),
      weights: ["300 700"],
      styles: ["normal"],
      fallbacks: ["system-ui", "sans-serif"],
    },
    {
      name: "Squada One",
      cssVariable: "--font-squada",
      provider: fontProviders.google(),
      weights: [400],
      styles: ["normal"],
      fallbacks: ["Impact", "sans-serif"],
    },
    {
      name: "Space Mono",
      cssVariable: "--font-space-mono",
      provider: fontProviders.google(),
      weights: [400, 700],
      styles: ["normal", "italic"],
      fallbacks: ["ui-monospace", "monospace"],
    },
  ],
});
