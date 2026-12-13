// @vitest-environment node
//
// The suite-wide environment is jsdom for the React components. This module is
// plain Node, so a DOM here would only cost startup time.
import { describe, expect, it } from 'vitest'

import config from '../cloudflare.config.ts'

describe('cloudflare.config.ts', () => {
  it('deploys the Worker the site depends on, at one address', () => {
    expect(config.worker).toMatchObject({
      name: 'zero-spoiler',
      entrypoint: 'src/server.ts',
      compatibilityDate: '2026-10-19',
      compatibilityFlags: ['nodejs_compat'],
      workersDev: false,
      previewUrls: false,
      domains: ['zerospoiler.app'],
      env: { SYNC: { type: 'kv' } },
    })
  })

  it('keeps the Workers Logs the privacy notice describes, and no traces', () => {
    expect(config.worker.observability).toStrictEqual({
      enabled: true,
      headSamplingRate: 1,
      logs: { enabled: true, invocationLogs: true, persist: true },
      traces: { enabled: false },
    })
  })
})
