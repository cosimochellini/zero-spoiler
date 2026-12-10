import * as stylex from '@stylexjs/stylex'
import { useNavigate } from '@tanstack/react-router'
import { type ReactElement, useId, useRef } from 'react'

import { boxOf, type Orientation, type Point } from '~/components/chartGeometry'
import type { MapWorld } from '~/components/mapWorld'
import { styles } from '~/components/SeaChart.styles'
import {
  type IsleMark,
  Isles,
  type RegionPress,
  SeaRoute,
  SeaWorld,
} from '~/components/SeaChartDrawing'
import { StopNames } from '~/components/SeaChartLabels'
import {
  type ChartModel,
  isOnRoute,
  pointOf,
  sagaTintOf,
} from '~/components/seaChartModel'
import { Here, RegionNames, SagaNames, Spot } from '~/components/SeaChartPins'
import { RegionLinks } from '~/components/SeaChartRegions'
import { Button } from '~/components/ui/Button'
import { useChartWords } from '~/components/useChartWords'
import type { ChartZoom } from '~/components/useChartZoom'
import { useSeriesT, useT } from '~/i18n/LocaleContext'
import { useSeriesParams } from '~/lib/progress/BookmarkContext'
import type { StopView } from '~/lib/view/places'

/**
 * The layers of the sea chart that do not open anything: the drawing, the
 * words written on it, and the zoom's buttons. Apart from `SeaChart` for
 * length.
 */

/** The open stops' islands, each in its saga's hue. */
function islesOf(open: StopView[], world: MapWorld): IsleMark[] {
  const isles: IsleMark[] = []
  for (const port of open) {
    const outline = port.chart?.isle
    if (outline !== undefined) {
      isles.push({
        at: pointOf(port),
        id: port.id,
        outline,
        tint: sagaTintOf(port.saga, world.sagaTints),
      })
    }
  }

  return isles
}

export interface ChartDrawingProps {
  model: ChartModel
  /** Brings a region name the keyboard reaches into the window. */
  onReach: (point: Point) => void
  orientation: Orientation
  /** Whether a peek is open: a press that closes it opens no region. */
  peeking: boolean
  scale: number
}

/** What a layer of words reads: the drawing's props but the pointer's. */
type LayerProps = Omit<ChartDrawingProps, 'onReach' | 'peeking'>

/**
 * The world, its route and its islands, and the words written over them at
 * this scale (`Words`); on a world whose regions have pages, the regions'
 * names as links (`RegionLinks`).
 */
export function Drawing({
  model,
  onReach,
  orientation,
  peeking,
  scale,
}: ChartDrawingProps): ReactElement {
  const id = useId()
  const { world } = model
  const box = boxOf(orientation, world.box)
  const main = model.open.findLast((port) => isOnRoute(pointOf(port)))
  const onRegion = useRegionPage(world, peeking)

  return (
    <>
      <svg
        aria-label={model.summary}
        role="img"
        viewBox={`0 0 ${String(box.x)} ${String(box.y)}`}
        {...stylex.props(styles.svg)}
      >
        <SeaWorld
          id={id}
          onRegion={onRegion}
          orientation={orientation}
          regions={model.regions}
          world={world}
        />
        {world.route === undefined ? null : (
          <SeaRoute
            box={world.box}
            from={main === undefined ? world.route.origin : pointOf(main)}
            legs={model.legs}
            orientation={orientation}
            tail={model.tail}
            tailLine={world.route.tailLine}
          />
        )}
        <Isles
          box={world.box}
          isles={islesOf(model.open, world)}
          orientation={orientation}
        />
      </svg>
      <Words
        model={model}
        orientation={orientation}
        scale={scale}
      />
      {world.regionPages === true ?
        <RegionLinks
          box={world.box}
          onReach={onReach}
          orientation={orientation}
          regions={model.regions}
        />
      : null}
    </>
  )
}

/**
 * What a press on a region's outline does: open the region's page, for a
 * world whose regions have one (`regionPages`); nothing otherwise. A drag
 * that ends on an outline sends no click (`useHands`), and a press made
 * while a peek is open only closes the peek (`useChartPeek`'s press
 * elsewhere), so a tap on the land to put a peek away, or one just beside a
 * place, never leaves the page. The outline reads the press before the
 * peek's document listener closes it.
 */
function useRegionPage(
  world: LayerProps['model']['world'],
  peeking: boolean,
): ((region: string) => RegionPress) | undefined {
  const navigate = useNavigate()
  const { locale, series } = useSeriesParams()
  const closingRef = useRef(false)
  if (world.regionPages !== true) {
    return undefined
  }

  return (region) => ({
    onClick: () => {
      if (closingRef.current) {
        closingRef.current = false
        return
      }
      void navigate({
        params: { series, locale, region },
        to: '/$series/$locale/places/regions/$region',
      })
    },
    onPointerDown: () => {
      closingRef.current = peeking
    },
  })
}

export interface ZoomButtonsProps extends Pick<
  ChartZoom,
  'isIn' | 'isOut' | 'isWhole' | 'toggle' | 'zoomBy'
> {
  /** Only across: upright, the chart does not zoom. */
  shown: boolean
}

/**
 * Under the chart across: how the window moves, then + and −, and the
 * switch between the whole chart and the reader's saga, with a bookmark.
 * Each series words that switch itself (`chart.seeSaga`): Game of Thrones
 * has seasons, not sagas.
 */
export function ZoomButtons({
  isIn,
  isOut,
  isWhole,
  shown,
  toggle,
  zoomBy,
}: ZoomButtonsProps): null | ReactElement {
  const t = useSeriesT()
  if (!shown) {
    return null
  }

  return (
    <div {...stylex.props(styles.zoomRow)}>
      <p {...stylex.props(styles.hint)}>{t('chart.zoomHint')}</p>
      <div
        aria-label={t('chart.zoom')}
        role="group"
        {...stylex.props(styles.zoom)}
      >
        <ZoomStep
          direction={-1}
          limit={isOut}
          zoomBy={zoomBy}
        />
        <ZoomStep
          direction={1}
          limit={isIn}
          zoomBy={zoomBy}
        />
        {toggle === null ? null : (
          <Button
            onClick={toggle}
            sx={styles.zoomButton}
          >
            {t(isWhole ? 'chart.seeSaga' : 'chart.seeAll')}
          </Button>
        )}
      </div>
    </div>
  )
}

interface ZoomStepProps extends Pick<ChartZoom, 'zoomBy'> {
  direction: -1 | 1
  limit: boolean
}

/**
 * One step of the zoom, out or in. At its limit it stays focusable
 * (`aria-disabled`) and does nothing, so the focus never falls to the page.
 */
function ZoomStep({ direction, limit, zoomBy }: ZoomStepProps): ReactElement {
  const t = useT()

  return (
    <Button
      aria-disabled={limit}
      aria-label={t(direction === 1 ? 'chart.zoomIn' : 'chart.zoomOut')}
      onClick={() => {
        if (!limit) {
          zoomBy(direction)
        }
      }}
      sx={[styles.zoomButton, limit && styles.zoomLimit]}
    >
      <span aria-hidden="true">{direction === 1 ? '+' : '−'}</span>
    </Button>
  )
}

/**
 * Everything written on the chart: the seas' names, the sagas', the open
 * stops', the origin and where the reader is, as far as the world writes
 * them (`placeNames`). For the eye only; the drawing's label and the stops
 * say the same to a screen reader.
 */
function Words({ model, orientation, scale }: LayerProps): ReactElement {
  const said = useChartWords()
  const { here, world } = model
  const { box, placeNames } = world

  return (
    <div
      aria-hidden="true"
      {...stylex.props(styles.layer)}
    >
      {placeNames === undefined ?
        <SagaNames
          box={box}
          names={model.sagaNames.filter(
            (name) => scale >= name.from[orientation],
          )}
          orientation={orientation}
        />
      : null}
      {/* Linked names are drawn apart, for the keyboard (`RegionLinks`). */}
      {world.regionPages === true ? null : (
        <RegionNames
          box={box}
          orientation={orientation}
          regions={model.regions}
        />
      )}
      {placeNames === 'region-only' ? null : (
        <StopNames
          box={box}
          here={here}
          names={model.stopNames}
          orientation={orientation}
          scale={scale}
        />
      )}
      {world.route === undefined ? null : (
        <Spot
          at={world.route.origin}
          box={box}
          orientation={orientation}
        />
      )}
      {here === null || placeNames !== undefined ? null : (
        <Here
          box={box}
          orientation={orientation}
          port={here}
          stage={said.stage(model.open.length, model.total)}
        />
      )}
    </div>
  )
}
