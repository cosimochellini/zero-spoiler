import { useMemo } from 'react'

import { useSeriesT, useT } from '~/i18n/LocaleContext'

/** The map's words that count its places. */
export interface ChartWords {
  /** The line under the map: how many places are under fog. */
  fog: (count: number) => string
  /** A place's number in the story, counted from 1. */
  stage: (index: number, total: number) => string
  /** The map's name, for a screen reader. */
  title: string
}

/**
 * The map's words. One Piece's map follows a route, so its places are stops;
 * Game of Thrones has no route, so it counts places in its own words, on the
 * places page as on a place's page (#1737, #1810). The shared keys stay as
 * they are, and with them every other series' copy.
 */
export function useChartWords(): ChartWords {
  const t = useT()
  const thrones = useSeriesT('game-of-thrones')

  return useMemo(
    () =>
      thrones === undefined ?
        {
          fog: (count) =>
            count === 1 ? t('chart.fogOne') : t('chart.fog', { count }),
          stage: (index, total) => t('places.stage', { index, total }),
          title: t('chart.title'),
        }
      : {
          fog: (count) =>
            count === 1 ?
              thrones('chart.fogPlacesOne')
            : thrones('chart.fogPlaces', { count }),
          stage: (index, total) => thrones('place.order', { index, total }),
          title: t('chart.title'),
        },
    [t, thrones],
  )
}
