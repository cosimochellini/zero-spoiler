import { describe, expect, it } from 'vitest'

import { SERVER_FN_BASE } from '~/lib/endpoints'

import worker from './server'

/** A request to the Worker, as workerd hands it one: with no KV binding. */
async function fetchPage(
  address: string,
  init?: RequestInit,
): Promise<Response> {
  return worker.fetch(
    new Request(new URL(address, 'https://zerospoiler.app'), init),
  )
}

describe('the Worker entry and its request middlewares', () => {
  it('times every response and marks only the instance’s first as cold', async () => {
    const first = await fetchPage('/', { headers: { 'accept-language': 'en' } })
    const second = await fetchPage('/', {
      headers: { 'accept-language': 'en' },
    })

    expect(first.headers.get('server-timing')).toMatch(
      /^app;dur=[\d.]+, cold$/u,
    )
    expect(second.headers.get('server-timing')).toMatch(/^app;dur=[\d.]+$/u)
  })

  it('sends the bare root to the hub in the reader’s language', async () => {
    const response = await fetchPage('/', {
      headers: { 'accept-language': 'it-IT,it;q=0.9' },
    })

    expect(response.status).toBe(302)
    expect(response.headers.get('location')).toBe('/it')
  })

  it('turns a shared link into the bookmark cookie and drops it from the address', async () => {
    const response = await fetchPage('/one-piece/en?ep=650')

    expect(response.status).toBe(302)
    expect(response.headers.get('location')).toBe('/one-piece/en')
    expect(response.headers.get('set-cookie')).toContain('650')
  })

  it('lets an address-bar navigation through: the CSRF check is for server functions', async () => {
    const response = await fetchPage('/one-piece/en', {
      headers: { 'sec-fetch-site': 'none' },
    })

    expect(response.status).not.toBe(403)
  })

  it('refuses a server function called from another site', async () => {
    const response = await fetchPage(`${SERVER_FN_BASE}/any`, {
      method: 'POST',
      headers: { 'sec-fetch-site': 'cross-site', 'x-tsr-serverFn': 'true' },
    })

    expect(response.status).toBe(403)
  })
})
