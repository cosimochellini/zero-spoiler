import type { ChartPoint } from '~/lib/view/chart'
import type { MapPoint } from '~/lib/view/map'

/**
 * Where each filed Game of Thrones place stands on the world map, by its
 * id, in the 1600×800 box the regions are drawn in (`./regions`). Placed by
 * eye on Zero Spoiler's own outlines, never taken from the books', the
 * show's or a wiki's map (owner, #1732).
 *
 * Server-only, as the outlines are: a place's point leaves the server with
 * a page once the reader has reached the place, and a covered place sends
 * none (`chartPointOf` on the series' archive, read by
 * `~/server/archive/places.server`). Each land place stands inside its
 * dossier region's outline; a place filed under the sea stands in open
 * water, off every land, since the sea is never drawn (`points.test.ts`).
 */
export const POINTS: Record<string, MapPoint> = {
  // Beyond the Wall
  'skirling-pass': { x: 112, y: 32 },
  'fist-of-the-first-men': { x: 168, y: 42 },
  'milkwater': { x: 250, y: 36 },
  'whitetree': { x: 136, y: 72 },
  'crasters-keep': { x: 214, y: 66 },
  'haunted-forest': { x: 178, y: 90 },
  // #1838
  'hardhome': { x: 290, y: 58 },

  // The North
  'the-wall': { x: 200, y: 111 },
  'shadow-tower': { x: 120, y: 123 },
  'castle-black': { x: 176, y: 124 },
  'nightfort': { x: 222, y: 122 },
  'eastwatch': { x: 266, y: 121 },
  'moles-town': { x: 178, y: 142 },
  'queenscrown': { x: 210, y: 152 },
  'last-hearth': { x: 246, y: 162 },
  'bay-of-seals': { x: 296, y: 164 },
  'karhold': { x: 306, y: 192 },
  'bear-island': { x: 53, y: 157 },
  'deepwood-motte': { x: 92, y: 230 },
  'wolfswood': { x: 146, y: 238 },
  'winterfell': { x: 192, y: 248 },
  'winter-town': { x: 200, y: 262 },
  'dreadfort': { x: 270, y: 232 },
  'stony-shore': { x: 80, y: 272 },
  'torrhens-square': { x: 160, y: 288 },
  'white-harbor': { x: 250, y: 302 },
  'barrowton': { x: 128, y: 318 },
  'moat-cailin': { x: 196, y: 346 },
  'the-neck': { x: 210, y: 370 },

  // The Riverlands
  'the-twins': { x: 196, y: 406 },
  'oldstones': { x: 222, y: 418 },
  'seagard': { x: 160, y: 424 },
  'whispering-wood': { x: 184, y: 432 },
  'green-fork': { x: 236, y: 438 },
  'saltpans': { x: 156, y: 440 },
  'the-trident': { x: 214, y: 446 },
  'riverrun': { x: 166, y: 454 },
  'lord-harroways-town': { x: 238, y: 456 },
  'red-fork': { x: 182, y: 462 },
  'inn-at-the-crossroads': { x: 226, y: 466 },
  'gods-eye': { x: 196, y: 470 },
  'tumblestone': { x: 166, y: 474 },
  'darry': { x: 236, y: 478 },
  'harrenhal': { x: 208, y: 482 },
  'lannister-camp': { x: 182, y: 478 },
  'maidenpool': { x: 240, y: 490 },
  'acorn-hall': { x: 168, y: 492 },
  'stoney-sept': { x: 221, y: 494 },
  'high-heart': { x: 192, y: 496 },
  'hollow-hill': { x: 196, y: 450 },
  'inn-of-the-kneeling-man': { x: 224, y: 479 },
  'mummers-ford': { x: 207, y: 495 },
  // #1838
  'quiet-isle': { x: 252, y: 468 },
  // #1941
  'raventree-hall': { x: 172, y: 436 },
  'pennytree': { x: 182, y: 447 },

  // The Vale
  'mountains-of-the-moon': { x: 276, y: 400 },
  'the-fingers': { x: 334, y: 380 },
  'bloody-gate': { x: 262, y: 432 },
  'the-eyrie': { x: 304, y: 420 },
  'gates-of-the-moon': { x: 300, y: 438 },
  // #1941: Sisterton, on the Three Sisters, which the map does not draw,
  // stands on the Vale's shore of the Bite.
  'sisterton': { x: 326, y: 352 },

  // The Iron Islands: Pyke, and (#1838) Great Wyk, Old Wyk and Harlaw
  'pyke': { x: 98, y: 456 },
  'lordsport': { x: 105, y: 448 },
  // #1838
  'pebbleton': { x: 94, y: 420 },
  'hammerhorn': { x: 80, y: 414 },
  'old-wyk': { x: 116, y: 419 },
  'ten-towers': { x: 134, y: 463 },

  // The Westerlands
  'the-crag': { x: 126, y: 514 },
  'golden-tooth': { x: 166, y: 514 },
  'oxcross': { x: 138, y: 530 },
  'casterly-rock': { x: 106, y: 546 },
  'ashemark': { x: 150, y: 548 },
  'lannisport': { x: 112, y: 560 },
  'castamere': { x: 132, y: 570 },

  // The Crownlands: King's Landing and what stands in it, on the north
  // shore of Blackwater Bay
  'guildhall-of-the-alchemists': { x: 282, y: 524 },
  'street-of-the-sisters': { x: 296, y: 520 },
  'street-of-steel': { x: 308, y: 516 },
  'great-sept-of-baelor': { x: 290, y: 534 },
  'kings-landing': { x: 304, y: 532 },
  'red-keep': { x: 320, y: 530 },
  'flea-bottom': { x: 332, y: 522 },
  'blackwater-bay': { x: 350, y: 568 },
  'kingswood': { x: 300, y: 568 },
  'dragonstone': { x: 417, y: 521 },
  // #1838
  'castle-stokeworth': { x: 338, y: 510 },
  'duskendale': { x: 354, y: 504 },
  'hayford': { x: 276, y: 514 },
  'sows-horn': { x: 266, y: 506 },
  'the-whispers': { x: 364, y: 494 },
  // #2551: the Dragonpit, on the hill above Flea Bottom
  'dragonpit': { x: 326, y: 512 },

  // The Stormlands
  'storms-end': { x: 362, y: 640 },
  'tarth': { x: 410, y: 616 },
  // #1941
  'griffins-roost': { x: 354, y: 660 },

  // The Reach
  'bitterbridge': { x: 216, y: 600 },
  'highgarden': { x: 150, y: 636 },
  'horn-hill': { x: 196, y: 662 },
  'oldtown': { x: 96, y: 664 },
  'the-citadel': { x: 106, y: 678 },
  'the-arbor': { x: 69, y: 692 },
  // #1838
  'shield-islands': { x: 74, y: 610 },

  // Dorne
  'sunspear': { x: 440, y: 703 },
  // #1838
  'water-gardens': { x: 420, y: 704 },
  'shandystone': { x: 320, y: 700 },
  'greenblood': { x: 380, y: 700 },

  // Essos: the Free Cities in the west
  'lorath': { x: 554, y: 286 },
  'braavos': { x: 530, y: 318 },
  // #1838
  'house-of-black-and-white': { x: 540, y: 324 },
  'rhoyne': { x: 620, y: 600 },
  'pentos': { x: 524, y: 414 },
  'qohor': { x: 648, y: 420 },
  'myr': { x: 546, y: 548 },
  'tyrosh': { x: 523, y: 651 },
  'lys': { x: 563, y: 699 },
  'volantis': { x: 632, y: 698 },
  'valyria': { x: 711, y: 790 },
  // #1941: down the Rhoyne from the Little Rhoyne to Volantis
  'ghoyan-drohe': { x: 590, y: 470 },
  'chroyane': { x: 614, y: 562 },
  'selhorys': { x: 628, y: 640 },
  'volon-therys': { x: 622, y: 676 },

  // Essos: the grass plains and Vaes Dothrak
  'dothraki-sea': { x: 820, y: 430 },
  'mother-of-mountains': { x: 1046, y: 380 },
  'vaes-dothrak': { x: 1030, y: 418 },
  'western-market': { x: 1012, y: 432 },
  'womb-of-the-world': { x: 1062, y: 444 },
  'lhazar': { x: 1060, y: 600 },

  // Essos: Slaver's Bay
  'yunkai': { x: 860, y: 628 },
  'astapor': { x: 848, y: 690 },
  'meereen': { x: 992, y: 610 },
  // #1941
  'isle-of-cedars': { x: 925, y: 699 },

  // Essos: the Red Waste and Qarth
  'red-waste': { x: 1150, y: 680 },
  'vaes-tolorro': { x: 1196, y: 716 },
  'garden-of-bones': { x: 1262, y: 742 },
  'house-of-the-undying': { x: 1298, y: 756 },
  'qarth': { x: 1288, y: 772 },

  // Essos: the far east
  'asshai': { x: 1574, y: 450 },

  // The sea, in open water
  'narrow-sea': { x: 450, y: 430 },
  'summer-isles': { x: 230, y: 770 },
  'naath': { x: 600, y: 782 },
}

/**
 * A record's point on the map. Every place has one (`points.test.ts`); any
 * other record, which only a peek by a stray handle asks for, has `null`.
 */
export function thronesPointOf(id: string): ChartPoint | null {
  return POINTS[id] ?? null
}
