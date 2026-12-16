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
 * The map's words. Each series numbers its places in its own words
 * (`place.order`): One Piece's map follows a route, so its places are stops;
 * Game of Thrones has no route, so it counts places, on the places page as on
 * a place's page (#1737, #1810), and its fog line counts places too.
 */
export function useChartWords(): ChartWords {
  const t = useT()
  const own = useSeriesT()
  const thrones = useSeriesT('game-of-thrones')

  return useMemo(
    () => ({
      fog:
        thrones === undefined ?
          (count) =>
            count === 1 ? t('chart.fogOne') : t('chart.fog', { count })
        : (count) =>
            count === 1 ?
              thrones('chart.fogPlacesOne')
            : thrones('chart.fogPlaces', { count }),
      stage: (index, total) => own('place.order', { index, total }),
      title: t('chart.title'),
    }),
    [own, t, thrones],
  )
}
