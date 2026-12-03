import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://learnfromastranger.com",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
