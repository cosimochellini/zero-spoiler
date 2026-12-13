// The Cloudflare Worker that serves the site. `npm run build` writes the
// deployable form to .cloudflare/output/v1/workers/default, and
// `cf deploy --prebuilt` uploads that one. Workers Builds runs both on every
// push to main.
import { bindings, defineConfig } from 'cf/config'

const config = defineConfig({
  worker: {
    name: 'zero-spoiler',
    // Start's default entry plus the Early Hints `Link` header (#932).
    entrypoint: 'src/server.ts',
    compatibilityDate: '2026-10-19',
    compatibilityFlags: ['nodejs_compat'],
    // One address only. The workers.dev subdomain and per-version preview URLs
    // would serve the same pages under a second origin.
    workersDev: false,
    previewUrls: false,
    domains: ['zerospoiler.app'],
    env: {
      // The synced bookmarks (#1560): one key per reader, `sync:<id>`, read
      // only through src/server/sync/kv.ts. No id: the first deploy created
      // the namespace and later ones keep it. The privacy notice says what it
      // holds (src/i18n/dictionaries/privacy.ts, `privacy.sync`).
      SYNC: bindings.kv(),
    },
    // Workers Logs keeps invocation and console logs for 3 days on Workers
    // Free. The privacy notice says so; changing this means rewriting it
    // (src/i18n/dictionaries/privacy.ts, `privacy.logs`).
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: { enabled: true, invocationLogs: true, persist: true },
      traces: { enabled: false },
    },
  },
})

export default config
