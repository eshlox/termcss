import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";

export default defineConfig({
  site: "https://termcss.eshlox.net",
  compressHTML: true,
  srcDir: "./src",
  outDir: "./dist",
  integrations: [expressiveCode()],
});
