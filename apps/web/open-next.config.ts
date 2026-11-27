// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
        // Serve every prerendered page (product pages + the full technology-news
        // archive) from Workers static assets. News slugs are percent-encoded at
        // generateStaticParams time, so all cache asset paths stay ASCII-safe.
        // Read-only: content is refreshed by each production deploy.
        incrementalCache: staticAssetsIncrementalCache,
});
