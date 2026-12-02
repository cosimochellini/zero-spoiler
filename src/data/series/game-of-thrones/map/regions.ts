import type { ThronesVocabulary } from '~/data/series/game-of-thrones/records/saga'
import type { MapPoint, MapRegion, RegionLabelView } from '~/lib/view/map'

/**
 * Game of Thrones' world map, region by region: Zero Spoiler's own loose
 * line art from beyond the Wall to Qarth, in the 1600×800 box of the
 * client's world (`~/components/maps/game-of-thrones`). Drawn by eye, never
 * traced from the books', the show's or a wiki's map (owner, #1732).
 *
 * Server-only: a region's outline and the label point that names it are
 * sent with a page once the reader has reached a place in it
 * (`regionShapesFor`, `./index`), so this module is read by the series'
 * archive alone and never by the browser.
 *
 * Every shape is a polygon, so the phone's upright view projects its points
 * and its fill stays upright (#1734). Neighbours share their border: each
 * border below is one run of points, read forwards by one region and
 * backwards by the other, so two open regions meet with no gap and no
 * overlap. Westeros sits on the left, Essos on the right; Dorne has no
 * region yet, so it stays fog until a place is filed there.
 */

type Run = MapPoint[]

/** A run of points from `x y` pairs, comma-separated. */
function run(pairs: string): Run {
  return pairs.split(',').map((pair) => {
    const [x = 0, y = 0] = pair.trim().split(' ').map(Number)
    return { x, y }
  })
}

/** A run read backwards: the same border, from the other side. */
function back(points: Run): Run {
  return points.toReversed()
}

const same = (a: MapPoint, b: MapPoint | undefined): boolean =>
  b !== undefined && a.x === b.x && a.y === b.y

/**
 * A closed outline from runs that each start where the one before ends:
 * the shared corners once each, and the closing corner left to `Z`.
 */
function ring(...runs: Run[]): Run {
  const points: Run = []
  for (const point of runs.flat()) {
    if (!same(point, points.at(-1))) {
      points.push(point)
    }
  }
  const first = points[0]
  if (first !== undefined && same(first, points.at(-1))) {
    points.pop()
  }

  return points
}

// Westeros, north to south. The corners where three borders meet are named
// in the comments: A and B the Wall's ends, C the Neck's west coast, D and E
// the North's corners with the Vale, F, G the Vale's with the Crownlands,
// H, I the Riverlands' with the Westerlands and the Reach, J and K the west
// coast's, L, M the Crownlands' with the Stormlands, O the Reach's south
// tip, P the Reach's and the Stormlands' with Dorne, Q Cape Wrath's tip.

/** Beyond the Wall's west coast, from the box's top to A. */
const BEYOND_WEST = run('40 0, 30 40, 56 84, 44 130, 70 160, 95 178')
/** The Wall, west to east: A to B. */
const WALL = run('95 178, 180 174, 290 172, 392 170')
/** Beyond the Wall's east coast, from B to the box's top. */
const BEYOND_EAST = run('392 170, 430 150, 470 110, 452 60, 470 0')
/** The North's west coast, A to C. */
const NORTH_WEST = run(
  '95 178, 78 215, 62 262, 72 300, 66 334, 104 356, 150 378',
)
/** The North's east coast, past the Bay of Seals into the Bite: B to E. */
const NORTH_EAST = run(
  '392 170, 420 200, 438 238, 418 264, 402 300, 414 330, 360 352',
)
/** The Neck, the North's border with the Riverlands: C to D. */
const NECK = run('150 378, 200 390, 260 386, 318 374')
/** The North's border with the Vale: D to E. */
const NORTH_VALE = run('318 374, 360 352')
/** The Vale's coast, round the Fingers: E to F. */
const VALE_COAST = run(
  '360 352, 404 366, 452 396, 428 408, 446 430, 420 452, 432 482, 416 510',
)
/** The Vale's border with the Riverlands, the mountains: D to G. */
const VALE_WEST = run('318 374, 318 420, 332 466, 312 508')
/** The Vale's border with the Crownlands: G to F. */
const VALE_SOUTH = run('312 508, 366 516, 416 510')
/** The Riverlands' coast, round Ironman's Bay: C to J. */
const RIVER_COAST = run('150 378, 116 398, 144 410, 150 430, 126 444, 118 462')
/** The Riverlands' border with the Westerlands: J to H. */
const RIVER_WEST = run('118 462, 176 474, 234 500')
/** The Riverlands' border with the Reach: H to I. */
const RIVER_REACH = run('234 500, 252 510, 272 516')
/** The Riverlands' border with the Crownlands: G to I. */
const RIVER_CROWN = run('312 508, 272 516')
/** The Westerlands' coast: J to K. */
const WEST_COAST = run('118 462, 96 490, 84 530, 102 560, 80 590, 92 612')
/** The Westerlands' border with the Reach: K to H. */
const WEST_REACH = run('92 612, 150 604, 196 580, 220 540, 234 500')
/** The Crownlands' coast, round Blackwater Bay: F to L. */
const CROWN_COAST = run(
  '416 510, 424 530, 400 540, 372 548, 386 566, 424 572, 440 596, 428 616',
)
/** The Crownlands' border with the Stormlands: L to M. */
const CROWN_STORM = run('428 616, 370 612, 300 604')
/** The Crownlands' border with the Reach: M to I. */
const CROWN_REACH = run('300 604, 292 560, 272 516')
/** The Stormlands' coast: L to Q. */
const STORM_COAST = run('428 616, 446 640, 432 668, 448 694, 420 716')
/** The Stormlands' border with Dorne: Q to P. */
const STORM_SOUTH = run('420 716, 350 708, 262 712')
/** The Stormlands' border with the Reach: M to P. */
const STORM_REACH = run('300 604, 286 650, 262 712')
/** The Reach's coast: K to O. */
const REACH_COAST = run('92 612, 72 640, 84 680, 66 712, 92 744, 120 770')
/** The Reach's border with Dorne: O to P. */
const REACH_SOUTH = run('120 770, 170 760, 214 736, 262 712')
/** Dorne's coast, which only the sea draws while Dorne has no region: Q to O. */
const DORNE_COAST = run(
  '420 716, 452 760, 400 784, 320 778, 250 790, 180 776, 120 770',
)

// Essos, from Braavos down the Free Cities' coast, east along the Summer
// Sea past Slaver's Bay to Qarth, and back along the north coast.

/** The Free Cities' coast, Braavos to Volantis. */
const ESSOS_WEST = run(
  '560 230, 576 300, 560 350, 586 390, 568 430, 590 470, 572 520, 600 560, 582 600, 598 640, 620 690, 680 740, 760 770',
)
/** The south coast: Valyria's sea, Slaver's Bay, the Red Waste, Qarth. */
const ESSOS_SOUTH = run(
  '760 770, 840 756, 920 776, 990 762, 1020 720, 1008 670, 1036 620, 1072 592, 1110 580, 1150 604, 1170 650, 1150 700, 1172 760, 1250 744, 1330 730, 1400 746, 1440 780, 1476 792, 1500 770, 1530 730, 1580 700, 1600 690',
)
/** The north coast, on the Shivering Sea, Braavos to the box's edge. */
const ESSOS_NORTH = run(
  '560 230, 640 190, 720 170, 820 180, 920 150, 1040 140, 1140 110, 1260 130, 1380 100, 1500 120, 1600 96',
)

/** A region as the page draws it, less its id, and where its name goes. */
export interface RegionDrawing extends MapRegion {
  label: RegionLabelView
}

/** A region of land, in pieces. */
function land(at: MapPoint, ...pieces: Run[]): RegionDrawing {
  return {
    kind: 'land',
    shapes: pieces.map((points) => ({ points })),
    label: { at },
  }
}

/**
 * Every region a Game of Thrones place dossier names (`region`), by its
 * word: the vocabulary's whole list, so a word with no shape fails to
 * typecheck. The sea first, so the land is drawn over its edges.
 */
export const REGIONS: Record<ThronesVocabulary['region'], RegionDrawing> = {
  // The Narrow Sea between the two coasts, the Shivering Sea north of
  // Essos, and the Summer Sea's edge south of Dorne, where the Summer Isles
  // lie off the box.
  'the-seas': {
    kind: 'sea',
    shapes: [
      {
        points: ring(
          back(BEYOND_EAST),
          NORTH_EAST,
          VALE_COAST,
          CROWN_COAST,
          STORM_COAST,
          DORNE_COAST,
          run('100 800, 740 800'),
          back(ESSOS_WEST),
          ESSOS_NORTH,
          run('1600 0'),
        ),
      },
    ],
    label: { at: { x: 506, y: 330 } },
  },
  'beyond-the-wall': land(
    { x: 250, y: 90 },
    ring(BEYOND_WEST, WALL, BEYOND_EAST, run('40 0')),
  ),
  // The North, Bear Island off its coast, and the Wall drawn as a line: a
  // strip as thin as the pen along its north edge.
  'the-north': land(
    { x: 230, y: 280 },
    ring(WALL, NORTH_EAST, back(NORTH_VALE), back(NECK), back(NORTH_WEST)),
    run('34 250, 48 244, 54 258, 38 262'),
    run('95 178, 392 170, 392 177, 95 185'),
  ),
  'the-vale': land(
    { x: 380, y: 440 },
    ring(NORTH_VALE, VALE_COAST, back(VALE_SOUTH), back(VALE_WEST)),
  ),
  'the-riverlands': land(
    { x: 220, y: 440 },
    ring(
      NECK,
      VALE_WEST,
      RIVER_CROWN,
      back(RIVER_REACH),
      back(RIVER_WEST),
      back(RIVER_COAST),
    ),
  ),
  // Great Wyk, Pyke and Harlaw, off Ironman's Bay.
  'the-iron-islands': land(
    { x: 58, y: 384 },
    run('18 398, 36 390, 46 406, 28 414'),
    run('40 430, 58 422, 68 438, 48 448'),
    run('72 458, 88 452, 94 468, 76 474'),
  ),
  'the-westerlands': land(
    { x: 150, y: 545 },
    ring(RIVER_WEST, back(WEST_REACH), back(WEST_COAST)),
  ),
  // King's Landing's land round Blackwater Bay, and Dragonstone off it.
  'the-crownlands': land(
    { x: 350, y: 572 },
    ring(VALE_SOUTH, CROWN_COAST, CROWN_STORM, CROWN_REACH, back(RIVER_CROWN)),
    run('458 528, 474 522, 480 536, 464 544'),
  ),
  // The Stormlands, and Tarth across its strait.
  'the-stormlands': land(
    { x: 362, y: 664 },
    ring(back(CROWN_STORM), STORM_COAST, STORM_SOUTH, back(STORM_REACH)),
    run('462 632, 480 628, 486 642, 468 648'),
  ),
  // The Reach, and the Arbor off its south tip.
  'the-reach': land(
    { x: 180, y: 680 },
    ring(
      RIVER_REACH,
      back(CROWN_REACH),
      STORM_REACH,
      back(REACH_SOUTH),
      back(REACH_COAST),
      WEST_REACH,
    ),
    run('66 772, 84 766, 92 780, 72 788'),
  ),
  // Essos from the Free Cities to Qarth, as one region; Tyrosh, Lys and
  // Valyria off its coasts.
  'essos': land(
    { x: 1000, y: 400 },
    ring(ESSOS_WEST, ESSOS_SOUTH, run('1600 96'), back(ESSOS_NORTH)),
    run('536 650, 552 644, 558 658, 540 664'),
    run('556 700, 574 694, 580 708, 562 714'),
    run('770 784, 812 778, 830 792, 790 798'),
  ),
}
