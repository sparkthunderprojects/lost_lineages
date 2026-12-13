import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serves the pages prerendered at build time (houses, cards, rules) from the assets bundle.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
