/**
 * The orientation a places page serves its world map in, shared by the
 * places page and a region's page. The leading `-` keeps the file out of the
 * generated route tree.
 */
import { createIsomorphicFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'

import type { Orientation } from '~/components/chartGeometry'
import { measuredOrientation } from '~/components/useChartOrientation'

/**
 * The orientation the server draws the chart in. It cannot measure the
 * window, so a phone's browser (`Sec-CH-UA-Mobile`, or `Mobi` in the user
 * agent) gets the chart upright and every other one across; the page turns
 * it once it runs if the guess was wrong. Drawing one orientation instead of
 * both halves the chart's render (#781).
 */
export const servedOrientation = createIsomorphicFn()
  .server((): Orientation =>
    (
      getRequestHeader('sec-ch-ua-mobile') === '?1'
      || (getRequestHeader('user-agent') ?? '').includes('Mobi')
    ) ?
      'down'
    : 'across',
  )
  .client(measuredOrientation)
