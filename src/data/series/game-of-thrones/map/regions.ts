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
const BEYOND_WEST = run('50 0, 38 40, 70 84, 55 130, 88 160, 119 178')
/** The Wall, west to east: A to B. */
const WALL = run('119 178, 225 174, 362 172, 490 170')
/** Beyond the Wall's east coast, from B to the box's top. */
const BEYOND_EAST = run('490 170, 538 150, 588 110, 565 60, 588 0')
/** The North's west coast, A to C. */
const NORTH_WEST = run(
  '119 178, 98 215, 78 262, 90 300, 82 334, 130 356, 188 378',
)
/** The North's east coast, past the Bay of Seals into the Bite: B to E. */
const NORTH_EAST = run(
  '490 170, 525 200, 548 238, 522 264, 502 300, 518 330, 450 352',
)
/** The Neck, the North's border with the Riverlands: C to D. */
const NECK = run('188 378, 250 390, 325 386, 398 374')
/** The North's border with the Vale: D to E. */
const NORTH_VALE = run('398 374, 450 352')
/** The Vale's coast, round the Fingers: E to F. */
const VALE_COAST = run(
  '450 352, 505 366, 565 396, 535 408, 558 430, 525 452, 540 482, 520 510',
)
/** The Vale's border with the Riverlands, the mountains: D to G. */
const VALE_WEST = run('398 374, 398 420, 415 466, 390 508')
/** The Vale's border with the Crownlands: G to F. */
const VALE_SOUTH = run('390 508, 458 516, 520 510')
/** The Riverlands' coast, round Ironman's Bay: C to J. */
const RIVER_COAST = run('188 378, 145 398, 180 410, 188 430, 158 444, 148 462')
/** The Riverlands' border with the Westerlands: J to H. */
const RIVER_WEST = run('148 462, 220 474, 292 500')
/** The Riverlands' border with the Reach: H to I. */
const RIVER_REACH = run('292 500, 315 510, 340 516')
/** The Riverlands' border with the Crownlands: G to I. */
const RIVER_CROWN = run('390 508, 340 516')
/** The Westerlands' coast: J to K. */
const WEST_COAST = run('148 462, 120 490, 105 530, 128 560, 100 590, 115 612')
/** The Westerlands' border with the Reach: K to H. */
const WEST_REACH = run('115 612, 188 604, 245 580, 275 540, 292 500')
/** The Crownlands' coast, round Blackwater Bay: F to L. */
const CROWN_COAST = run(
  '520 510, 530 530, 500 540, 465 548, 482 566, 530 572, 550 596, 535 616',
)
/** The Crownlands' border with the Stormlands: L to M. */
const CROWN_STORM = run('535 616, 462 612, 375 604')
/** The Crownlands' border with the Reach: M to I. */
const CROWN_REACH = run('375 604, 365 560, 340 516')
/** The Stormlands' coast: L to Q. */
const STORM_COAST = run('535 616, 558 640, 540 668, 560 694, 525 716')
/** The Stormlands' border with Dorne: Q to P. */
const STORM_SOUTH = run('525 716, 438 708, 328 712')
/** The Stormlands' border with the Reach: M to P. */
const STORM_REACH = run('375 604, 358 650, 328 712')
/** The Reach's coast: K to O. */
const REACH_COAST = run('115 612, 90 640, 105 680, 82 712, 115 744, 150 770')
/** The Reach's border with Dorne: O to P. */
const REACH_SOUTH = run('150 770, 212 760, 268 736, 328 712')
/** Dorne's coast, which only the sea draws while Dorne has no region: Q to O. */
const DORNE_COAST = run(
  '525 716, 565 760, 500 784, 400 778, 312 790, 225 776, 150 770',
)

// Essos, from Braavos down the Free Cities' coast, east along the Summer
// Sea past Slaver's Bay to Qarth, and back along the north coast.

/**
 * The Free Cities' coast: Braavos's bay, Pentos's headland, the Sea of
 * Myrth, the Disputed Lands reaching for Tyrosh and Lys, Volantis at the
 * river's mouth, down Valyria's peninsula to its tip.
 */
const ESSOS_WEST = run(
  '672 232, 676 262, 708 274, 684 296, 670 330, 690 370, 676 410, 694 440, 682 480, 712 500, 740 520, 730 548, 712 576, 694 606, 706 624, 740 640, 762 668, 780 690, 800 712, 812 750, 826 788',
)
/**
 * The south coast: up Valyria's peninsula, Slaver's Bay (Astapor on its
 * west shore, Yunkai at its head, Meereen on its east), then the Red Waste
 * narrowing to Qarth at the straits, and up the Jade Sea's coast.
 */
const ESSOS_SOUTH = run(
  '826 788, 850 760, 858 722, 900 712, 950 724, 994 704, 1004 660, 1020 612, 1044 574, 1080 552, 1116 560, 1130 600, 1118 650, 1128 700, 1170 724, 1240 720, 1310 736, 1380 744, 1430 760, 1470 784, 1490 790, 1508 772, 1520 740, 1530 700, 1504 660, 1494 612, 1520 560, 1560 520, 1600 500',
)
/** The north coast, on the Shivering Sea, Braavos to the box's edge. */
const ESSOS_NORTH = run(
  '672 232, 720 196, 790 176, 880 184, 960 154, 1060 142, 1150 112, 1260 130, 1380 100, 1500 120, 1600 96',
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
          run('125 800, 826 800'),
          back(ESSOS_WEST),
          ESSOS_NORTH,
          run('1600 0'),
        ),
      },
    ],
    label: { at: { x: 610, y: 320 } },
  },
  'beyond-the-wall': land(
    { x: 312, y: 90 },
    ring(BEYOND_WEST, WALL, BEYOND_EAST, run('50 0')),
  ),
  // The North, Bear Island off its coast, and the Wall drawn as a line: a
  // strip as thin as the pen along its north edge.
  'the-north': land(
    { x: 288, y: 280 },
    ring(WALL, NORTH_EAST, back(NORTH_VALE), back(NECK), back(NORTH_WEST)),
    run('42 250, 60 244, 68 258, 48 262'),
    run('119 178, 490 170, 490 177, 119 185'),
  ),
  'the-vale': land(
    { x: 475, y: 440 },
    ring(NORTH_VALE, VALE_COAST, back(VALE_SOUTH), back(VALE_WEST)),
  ),
  'the-riverlands': land(
    { x: 275, y: 440 },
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
    { x: 72, y: 384 },
    run('22 398, 45 390, 58 406, 35 414'),
    run('50 430, 72 422, 85 438, 60 448'),
    run('90 458, 110 452, 118 468, 95 474'),
  ),
  'the-westerlands': land(
    { x: 188, y: 545 },
    ring(RIVER_WEST, back(WEST_REACH), back(WEST_COAST)),
  ),
  // King's Landing's land round Blackwater Bay, and Dragonstone off it.
  'the-crownlands': land(
    { x: 438, y: 572 },
    ring(VALE_SOUTH, CROWN_COAST, CROWN_STORM, CROWN_REACH, back(RIVER_CROWN)),
    run('572 528, 592 522, 600 536, 580 544'),
  ),
  // The Stormlands, and Tarth across its strait.
  'the-stormlands': land(
    { x: 452, y: 664 },
    ring(back(CROWN_STORM), STORM_COAST, STORM_SOUTH, back(STORM_REACH)),
    run('578 632, 600 628, 608 642, 585 648'),
  ),
  // The Reach, and the Arbor off its south tip.
  'the-reach': land(
    { x: 225, y: 680 },
    ring(
      RIVER_REACH,
      back(CROWN_REACH),
      STORM_REACH,
      back(REACH_SOUTH),
      back(REACH_COAST),
      WEST_REACH,
    ),
    run('82 772, 105 766, 115 780, 90 788'),
  ),
  // Essos from the Free Cities to Qarth, as one region; Tyrosh and Lys off
  // the Disputed Lands.
  'essos': land(
    { x: 1100, y: 380 },
    ring(ESSOS_WEST, ESSOS_SOUTH, run('1600 96'), back(ESSOS_NORTH)),
    run('650 588, 666 582, 672 596, 654 602'),
    run('690 648, 706 642, 712 656, 694 662'),
  ),
}
