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
 * overlap. Westeros sits on the left, with Dorne its own region below the
 * Reach and the Stormlands; Essos on the right.
 */

type Run = MapPoint[]

/** A run of points from `x y` pairs, comma-separated, in parts. */
function run(...parts: string[]): Run {
  return parts
    .join(',')
    .split(',')
    .map((pair) => {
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

// Westeros, north to south, then Essos, drawn freehand: each coast many
// points, so it reads as a shore and not a box. The corners where borders
// meet: A and B the Wall's ends, C and D the Neck's south end on either coast, F and G the
// Vale's corners with the Crownlands, H and I the Riverlands' with the
// Westerlands and the Reach, J and K the west coast's, L and M the
// Crownlands' with the Stormlands, O the Reach's corner with Dorne on the
// south coast, P the Reach's and the Stormlands' with Dorne, Q the
// Stormlands' with Dorne on the Sea of Dorne.

/** Beyond the Wall's west coast, the Frozen Shore, from the box's top to A. */
const BEYOND_WEST = run(
  '60 0, 58 5, 54 10, 53 15, 57 21, 62 25, 66 31, 63 36, 59 40, 56 46',
  '61 51, 66 55, 71 60, 69 64, 67 69, 65 73, 70 76, 73 80, 77 84',
  '82 87, 85 93, 89 99, 91 105, 95 111',
)

/** The Wall, west to east: A to B. */
const WALL = run('95 111, 288 106')

/** Beyond the Wall's east coast, from B to the box's top. */
const BEYOND_EAST = run(
  '288 106, 291 101, 295 98, 300 95, 305 94, 311 93, 317 92, 322 88',
  '327 83, 332 78, 330 73, 329 67, 327 61, 331 58, 335 54, 339 50',
  '344 46, 343 39, 341 33, 339 27, 342 23, 347 20, 350 16, 354 12',
  '357 6, 357 0',
)

/** The North's west coast, A to C: the Bay of Ice off Bear Island, Sea Dragon Point, the Stony Shore, Blazewater Bay and Cape Kraken. */
const NORTH_WEST = run(
  '95 111, 94 116, 91 121, 89 126, 85 130, 80 132, 77 136, 78 141',
  '79 147, 82 151, 78 156, 76 161, 71 165, 73 171, 77 175, 78 180',
  '75 185, 70 188, 66 192, 61 194, 56 197, 51 197, 45 201, 37 203',
  '34 207, 30 209, 26 213, 32 217, 37 221, 44 221, 50 221, 56 223',
  '60 226, 63 231, 66 235, 63 241, 63 248, 60 254, 64 259, 67 264',
  '70 271, 67 276, 67 282, 65 288, 68 293, 73 298, 77 303, 82 307',
  '87 311, 94 313, 99 315, 104 316, 109 318, 114 320, 120 321',
  '125 322, 131 320, 136 322, 142 326, 148 330, 144 336, 140 340',
  '135 343, 129 345, 124 347, 120 352, 115 355, 109 357, 106 363',
  '102 369, 99 374, 105 376, 111 380, 117 376, 123 374, 129 371',
  '135 370, 139 367, 145 366, 150 364, 156 367, 163 369, 168 373',
  '174 376, 177 380, 182 383',
)

/** The North's east coast, B to D: the Bay of Seals, Karhold's cape, the Bite with White Harbor's estuary, and the Neck's east shore. */
const NORTH_EAST = run(
  '288 106, 286 111, 282 115, 281 121, 277 125, 275 131, 271 134',
  '273 139, 274 145, 274 150, 279 153, 284 154, 289 157, 295 154',
  '302 154, 308 153, 314 149, 320 146, 325 141, 330 139, 335 134',
  '340 133, 346 135, 351 138, 353 144, 356 150, 357 157, 356 162',
  '355 167, 353 172, 352 177, 354 182, 358 187, 359 193, 363 197',
  '361 203, 358 207, 358 213, 356 218, 351 223, 348 229, 344 235',
  '345 241, 347 247, 349 254, 346 259, 343 263, 339 267, 337 272',
  '333 277, 326 278, 322 283, 315 285, 309 288, 303 291, 298 293',
  '293 294, 288 296, 282 294, 277 291, 274 288, 269 288, 271 294',
  '272 300, 268 305, 264 310, 261 315, 257 320, 256 325, 253 330',
  '252 335, 253 341, 255 346, 257 351, 253 357, 249 363, 248 370',
  '245 376',
)

/** The Neck's south end, the North's border with the Riverlands: C to D. */
const NECK_SOUTH = run(
  '182 383, 188 385, 195 386, 201 388, 206 387, 212 387, 217 385',
  '223 385, 229 383, 234 381, 240 378, 245 376',
)

/** The Riverlands' coast on Ironman's Bay: C to J. */
const RIVER_COAST = run(
  '182 383, 180 388, 177 393, 174 397, 170 400, 164 400, 160 403',
  '158 408, 155 413, 151 417, 149 422, 146 427, 145 432, 147 438',
  '149 444, 153 449, 155 455, 159 460, 162 465, 157 469, 155 475',
  '151 480, 148 485, 143 489, 140 494',
)

/** The Mountains of the Moon, the Vale's border with the Riverlands: D to G. */
const VALE_WEST = run(
  '245 376, 247 381, 250 386, 252 392, 255 397, 254 402, 253 408',
  '252 413, 252 419, 255 424, 257 429, 261 434, 264 439, 262 444',
  '260 449, 260 454, 259 460, 261 464, 264 469, 266 474, 269 478',
)

/** The Riverlands' border with the Crownlands: G to I. */
const RIVER_CROWN = run(
  '269 478, 264 481, 259 485, 254 489, 248 492, 241 495, 235 497',
)

/** The Riverlands' border with the Reach: H to I. */
const RIVER_REACH = run(
  '192 504, 199 504, 206 503, 213 502, 218 501, 224 500, 229 498',
  '235 497',
)

/** The Riverlands' border with the Westerlands: J to H. */
const RIVER_WEST = run(
  '140 494, 146 494, 152 494, 159 495, 165 495, 171 496, 176 499',
  '182 500, 187 502, 192 504',
)

/** The Vale's coast, D to F: the Bite's south shore, the Fingers, the mountains' coast and Gulltown's bay. */
const VALE_COAST = run(
  '245 376, 252 375, 259 371, 266 369, 272 366, 278 365, 284 368',
  '289 363, 294 361, 300 355, 303 349, 307 353, 308 359, 312 356',
  '317 354, 321 348, 327 344, 328 351, 330 357, 339 356, 344 352',
  '349 349, 349 354, 349 359, 351 364, 355 368, 359 371, 362 378',
  '366 383, 364 388, 362 393, 361 398, 364 403, 366 409, 369 414',
  '367 419, 365 425, 364 431, 367 436, 369 441, 373 446, 368 452',
  '363 456, 358 459, 352 460, 355 465, 357 470, 362 471, 366 475',
  '371 477, 368 482, 366 489',
)

/** The Vale's border with the Crownlands: G to F. */
const VALE_SOUTH = run(
  '269 478, 275 480, 282 482, 288 484, 294 485, 300 484, 305 484',
  '311 483, 316 483, 322 482, 327 484, 333 486, 338 488, 344 490',
  '349 490, 355 490, 360 488, 366 489',
)

/** The Crownlands' coast, F to L: Crackclaw Point, Blackwater Bay and Massey's Hook. */
const CROWN_COAST = run(
  '366 489, 373 492, 378 497, 384 499, 388 504, 383 507, 380 512',
  '373 513, 366 514, 361 517, 357 521, 353 523, 348 525, 344 528',
  '338 530, 332 529, 327 531, 322 532, 318 536, 313 538, 308 539',
  '303 543, 306 547, 306 551, 311 552, 316 554, 322 553, 327 552',
  '332 551, 337 550, 342 552, 347 554, 352 555, 358 555, 362 552',
  '368 551, 375 551, 381 550, 380 556, 376 562, 371 564, 366 565',
  '361 567, 358 572, 356 579',
)

/** The Crownlands' border with the Stormlands: L to M. */
const CROWN_STORM = run(
  '356 579, 350 579, 344 577, 338 578, 332 577, 326 576, 319 576',
  '313 575, 306 574, 300 573, 294 572, 287 571, 281 570',
)

/** The Crownlands' border with the Reach: M to I. */
const CROWN_REACH = run(
  '281 570, 278 564, 275 558, 272 552, 269 546, 267 541, 263 536',
  '260 530, 257 524, 254 519, 249 516, 246 510, 242 506, 238 502',
  '235 497',
)

/** The Westerlands' coast, past Lannisport's headland: J to K. */
const WEST_COAST = run(
  '140 494, 136 497, 131 499, 128 504, 124 508, 120 512, 116 516',
  '119 520, 121 524, 123 529, 118 533, 113 535, 109 540, 105 545',
  '102 551, 106 555, 109 561, 112 565, 111 570, 108 574, 106 579',
)

/** The Westerlands' border with the Reach: K to H. */
const WEST_REACH = run(
  '106 579, 111 578, 116 577, 122 576, 127 574, 133 574, 138 571',
  '143 567, 148 564, 153 561, 158 558, 162 553, 165 548, 169 543',
  '174 540, 177 534, 179 529, 182 524, 185 519, 188 514, 190 509',
  '192 504',
)

/** The Stormlands' coast, L to Q: Shipbreaker Bay, Cape Wrath and the Sea of Dorne's north shore. */
const STORM_COAST = run(
  '356 579, 352 583, 352 588, 349 592, 347 598, 346 603, 344 608',
  '347 612, 348 618, 351 623, 356 624, 361 626, 366 628, 371 631',
  '376 635, 381 638, 385 642, 390 645, 393 649, 390 654, 388 660',
  '382 661, 376 661, 371 664, 365 666, 359 668, 352 669, 346 668',
  '340 666, 334 664, 327 666, 321 669, 315 671, 308 671, 301 668',
  '294 667, 289 668, 283 671, 278 672, 272 674',
)

/** The Stormlands' border with the Reach: M to P. */
const STORM_REACH = run(
  '281 570, 279 576, 276 581, 273 587, 271 592, 269 598, 268 603',
  '266 609, 264 614, 262 620, 261 625, 260 631, 258 636, 256 641',
  '255 647',
)

/** The Stormlands' border with Dorne: Q to P. */
const STORM_SOUTH = run(
  '272 674, 269 670, 265 665, 262 660, 260 656, 257 652, 255 647',
)

/** The Reach's coast, K to O: the Mander's mouth, the Whispering Sound up to Oldtown, and the south shore. */
const REACH_COAST = run(
  '106 579, 102 583, 98 587, 95 592, 92 597, 91 602, 90 608, 95 611',
  '99 614, 104 616, 109 620, 104 622, 100 626, 95 628, 89 630, 84 635',
  '80 642, 80 647, 78 652, 77 657, 80 664, 85 669, 90 670, 95 671',
  '100 669, 104 666, 109 664, 106 669, 104 676, 99 679, 95 683',
  '91 685, 87 689, 92 690, 97 693, 102 694, 109 693, 115 692, 121 689',
  '126 690, 131 691, 136 693',
)

/** The Red Mountains, the Reach's border with Dorne: O to P. */
const REACH_SOUTH = run(
  '136 693, 141 691, 146 689, 151 687, 157 685, 162 683, 167 681',
  '173 679, 179 677, 185 675, 191 673, 197 671, 203 668, 207 665',
  '212 663, 218 661, 223 659, 228 657, 233 654, 239 653, 244 651',
  '250 649, 255 647',
)

/** Dorne's south coast, O to the Broken Arm's tip, past Sunspear. */
const DORNE_SOUTH = run(
  '136 693, 141 697, 148 698, 153 703, 160 704, 166 706, 172 708',
  '179 708, 184 708, 190 707, 196 707, 202 707, 207 705, 213 705',
  '218 706, 224 707, 230 710, 235 711, 241 712, 247 713, 253 713',
  '258 712, 264 712, 270 712, 275 710, 281 710, 287 710, 292 712',
  '298 712, 304 713, 309 715, 315 717, 321 717, 326 715, 332 715',
  '338 714, 343 714, 349 713, 355 714, 360 716, 366 718, 372 718',
  '377 719, 383 720, 389 719, 394 718, 400 719, 406 717, 411 715',
  '417 715, 423 714, 430 714, 436 712, 443 710, 450 710, 456 708',
  '463 706, 469 705, 476 703, 482 700',
)

/** Dorne's north coast on the Sea of Dorne, Q to the Broken Arm's tip. */
const DORNE_NORTH = run(
  '272 674, 277 677, 283 679, 288 683, 293 686, 299 686, 304 683',
  '309 682, 315 681, 321 681, 328 681, 334 683, 340 684, 347 682',
  '353 681, 360 681, 366 679, 373 680, 379 683, 385 684, 391 686',
  '398 685, 404 684, 411 682, 417 683, 424 683, 430 686, 436 686',
  '443 688, 448 689, 454 687, 459 687, 464 689, 470 689, 474 692',
  '477 697, 482 700',
)

/** The Free Cities' coast, Lorath's bay to Valyria: Braavos's lagoon, Pentos, the Sea of Myrth, the Disputed Lands, the Rhoyne's mouth at Volantis, down the Valyrian peninsula. */
const ESSOS_WEST = run(
  '514 323, 512 329, 509 335, 507 340, 508 347, 512 352, 514 357',
  '510 362, 506 367, 502 371, 506 377, 509 383, 514 383, 519 385',
  '524 386, 530 384, 535 383, 541 383, 546 380, 551 378, 557 376',
  '556 381, 554 386, 553 391, 548 393, 545 398, 540 400, 534 402',
  '528 403, 523 405, 521 410, 518 415, 514 419, 512 424, 510 429',
  '509 434, 512 439, 515 444, 519 449, 518 455, 516 461, 514 466',
  '512 472, 509 478, 506 483, 509 487, 510 493, 514 497, 510 501',
  '508 507, 504 511, 505 516, 509 521, 511 526, 516 528, 520 531',
  '524 534, 525 541, 523 548, 527 550, 531 554, 537 555, 541 558',
  '547 560, 553 563, 559 563, 565 565, 571 563, 578 564, 584 563',
  '591 562, 596 566, 603 568, 609 570, 612 575, 613 580, 614 586',
  '611 590, 607 594, 603 597, 597 599, 592 601, 587 604, 582 607',
  '576 610, 572 614, 567 618, 563 624, 558 628, 555 633, 551 638',
  '546 643, 544 649, 541 655, 538 660, 539 667, 541 674, 547 677',
  '553 679, 559 678, 564 677, 569 674, 573 677, 578 680, 582 684',
  '588 687, 593 691, 599 694, 605 697, 610 701, 616 703, 621 706',
  '627 708, 633 708, 637 711, 643 712, 647 715, 652 710, 655 703',
  '659 700, 664 700, 667 706, 667 713, 672 718, 676 723, 679 728',
  '682 732, 684 737, 686 743, 688 748, 688 754, 687 759, 683 764',
  '683 769, 686 774, 688 778, 691 783',
)

/** The south coast, Valyria to the box's edge: the Gulf of Grief, Slaver's Bay (Astapor, Yunkai at its head, Meereen), Ghiscar, the Red Waste's long shore, Qarth at the Jade Gates, and the Jade Sea's coast. */
const ESSOS_SOUTH = run(
  '691 783, 695 780, 699 776, 703 773, 705 766, 706 759, 706 752',
  '705 747, 703 741, 701 735, 705 731, 709 727, 713 723, 719 722',
  '724 721, 730 721, 735 720, 741 722, 746 721, 752 722, 757 723',
  '763 725, 768 724, 774 723, 780 721, 786 721, 791 720, 797 721',
  '802 723, 808 724, 813 726, 819 727, 825 724, 832 724, 838 722',
  '844 720, 849 716, 854 713, 859 709, 863 705, 861 699, 862 694',
  '859 688, 860 683, 861 677, 863 671, 867 666, 868 660, 867 655',
  '867 650, 864 645, 863 640, 866 635, 868 630, 870 624, 873 620',
  '876 615, 881 611, 884 606, 889 603, 894 598, 899 595, 905 593',
  '911 589, 917 588, 922 585, 928 583, 934 582, 941 583, 946 586',
  '952 587, 958 587, 964 591, 968 596, 974 601, 976 606, 979 611',
  '981 616, 982 621, 981 627, 980 633, 979 638, 977 643, 979 649',
  '982 654, 984 659, 987 664, 985 669, 985 675, 983 680, 982 686',
  '986 691, 989 697, 992 703, 998 707, 1002 712, 1008 717, 1005 723',
  '1005 729, 1003 735, 1006 741, 1010 747, 1014 752, 1020 751',
  '1026 747, 1031 746, 1036 741, 1042 737, 1047 732, 1053 733',
  '1058 735, 1064 734, 1070 736, 1076 737, 1082 739, 1088 740',
  '1094 743, 1100 744, 1106 746, 1112 745, 1118 744, 1124 744',
  '1129 742, 1135 741, 1140 740, 1146 741, 1152 743, 1158 743',
  '1163 745, 1169 747, 1174 749, 1180 750, 1186 749, 1191 752',
  '1197 752, 1203 751, 1209 752, 1215 753, 1221 755, 1227 757',
  '1233 758, 1239 759, 1245 760, 1251 764, 1257 766, 1263 768',
  '1269 770, 1274 774, 1280 776, 1285 780, 1290 783, 1295 786',
  '1300 783, 1306 781, 1311 778, 1310 772, 1313 767, 1312 761',
  '1311 755, 1308 749, 1306 744, 1308 738, 1309 733, 1311 727',
  '1308 722, 1303 718, 1301 713, 1297 708, 1293 703, 1289 699',
  '1286 693, 1283 688, 1282 682, 1280 677, 1280 671, 1278 666',
  '1281 660, 1286 657, 1288 651, 1292 647, 1298 645, 1304 643',
  '1309 640, 1315 637, 1321 635, 1327 634, 1332 632, 1338 632',
  '1344 631, 1350 630, 1356 628, 1362 628, 1367 628, 1373 627',
  '1379 628, 1384 625, 1390 625, 1396 625, 1401 626, 1407 625',
  '1413 625, 1418 624, 1424 624, 1430 624, 1436 624, 1441 622',
  '1447 622, 1452 620, 1458 620, 1464 620, 1469 619, 1475 619',
  '1481 619, 1487 619, 1492 618, 1498 618, 1504 616, 1509 616',
  '1515 616, 1521 616, 1526 615, 1532 616, 1538 614, 1543 613',
  '1549 615, 1555 613, 1560 613, 1566 613, 1572 613, 1577 613',
  '1583 613, 1589 612, 1594 611, 1600 611',
)

/** The north coast on the Shivering Sea, Lorath's bay to the box's edge. */
const ESSOS_NORTH = run(
  '514 323, 517 319, 518 314, 521 310, 525 306, 529 302, 534 300',
  '540 301, 544 304, 550 305, 554 309, 560 312, 563 317, 568 313',
  '574 312, 579 310, 582 305, 587 301, 591 296, 595 294, 600 290',
  '605 289, 609 286, 615 286, 620 285, 626 283, 631 283, 637 281',
  '643 282, 649 282, 655 282, 661 282, 667 283, 673 280, 679 278',
  '686 277, 692 274, 698 272, 703 275, 708 277, 713 278, 718 281',
  '723 283, 728 287, 732 292, 737 295, 742 300, 748 299, 753 298',
  '759 298, 764 296, 768 291, 772 286, 777 282, 781 277, 787 274',
  '793 271, 799 268, 805 266, 811 264, 817 262, 822 259, 828 258',
  '833 256, 839 254, 845 254, 852 256, 858 255, 864 258, 870 258',
  '877 259, 882 257, 888 255, 893 252, 899 251, 904 249, 910 248',
  '916 247, 922 248, 927 248, 933 250, 939 249, 945 251, 951 251',
  '957 252, 962 253, 967 255, 972 257, 977 260, 982 262, 987 264',
  '991 268, 996 271, 1000 275, 1005 277, 1009 281, 1015 280, 1021 279',
  '1027 278, 1033 276, 1037 271, 1043 267, 1047 261, 1052 257',
  '1057 254, 1062 252, 1066 247, 1071 244, 1076 241, 1081 238',
  '1087 238, 1093 240, 1099 241, 1105 242, 1111 243, 1117 243',
  '1123 243, 1130 242, 1136 240, 1142 239, 1148 236, 1154 233',
  '1160 232, 1166 230, 1171 232, 1177 234, 1183 236, 1188 237',
  '1194 236, 1200 238, 1205 242, 1211 245, 1216 249, 1220 254',
  '1226 257, 1230 261, 1232 267, 1236 271, 1240 275, 1244 279',
  '1250 278, 1256 278, 1262 277, 1268 276, 1271 270, 1274 264',
  '1277 258, 1280 252, 1284 248, 1289 244, 1293 241, 1298 237',
  '1302 233, 1308 231, 1314 229, 1319 228, 1325 226, 1331 224',
  '1336 221, 1342 223, 1348 224, 1354 225, 1361 224, 1367 225',
  '1373 227, 1379 228, 1384 226, 1389 223, 1395 223, 1401 222',
  '1405 219, 1410 216, 1416 214, 1421 213, 1427 213, 1433 216',
  '1440 215, 1446 218, 1451 220, 1458 220, 1464 221, 1469 219',
  '1475 218, 1479 215, 1485 214, 1491 212, 1495 209, 1501 208',
  '1506 206, 1512 207, 1519 208, 1525 209, 1530 212, 1537 213',
  '1543 213, 1549 214, 1555 214, 1560 212, 1566 211, 1572 209',
  '1577 209, 1583 207, 1589 206, 1594 204, 1600 203',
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
  // Every sea in the box, coast to coast and out to its edges: the Sunset
  // Sea, the Shivering Sea, the Narrow Sea with the Stepstones, the Sea of
  // Dorne and the Summer Sea. It follows the coasts all round, so no seam
  // of it runs through open water.
  'the-seas': {
    kind: 'sea',
    shapes: [
      {
        points: ring(
          run('357 0, 1600 0, 1600 203'),
          back(ESSOS_NORTH),
          ESSOS_WEST,
          ESSOS_SOUTH,
          run('1600 800, 0 800, 0 0'),
          BEYOND_WEST,
          NORTH_WEST,
          RIVER_COAST,
          WEST_COAST,
          REACH_COAST,
          DORNE_SOUTH,
          back(DORNE_NORTH),
          back(STORM_COAST),
          back(CROWN_COAST),
          back(VALE_COAST),
          back(NORTH_EAST),
          BEYOND_EAST,
        ),
      },
    ],
    label: { at: { x: 451, y: 460 } },
  },
  'beyond-the-wall': land(
    { x: 204, y: 51 },
    ring(BEYOND_WEST, WALL, BEYOND_EAST),
  ),
  // The North with Skagos and Bear Island, and the Wall drawn as a line: a
  // strip as thin as the pen along its north edge.
  'the-north': land(
    { x: 204, y: 238 },
    ring(WALL, NORTH_EAST, back(NECK_SOUTH), back(NORTH_WEST)),
    // Skagos
    run(
      '361 102, 366 100, 370 98, 374 95, 378 99, 381 103, 385 107',
      '382 112, 381 117, 380 123, 373 124, 366 124, 361 119, 357 114',
      '359 108',
    ),
    // Bear Island
    run(
      '44 153, 50 150, 56 148, 60 153, 63 158, 58 163, 53 167, 48 165',
      '43 163, 44 158',
    ),
    // The Wall
    run('95 111, 288 106, 277 111, 95 116'),
  ),
  'the-vale': land(
    { x: 311, y: 426 },
    ring(VALE_COAST, back(VALE_SOUTH), back(VALE_WEST)),
  ),
  'the-riverlands': land(
    { x: 201, y: 443 },
    ring(
      NECK_SOUTH,
      VALE_WEST,
      RIVER_CROWN,
      back(RIVER_REACH),
      back(RIVER_WEST),
      back(RIVER_COAST),
    ),
  ),
  // Five islands in Ironman's Bay.
  'the-iron-islands': land(
    { x: 63, y: 388 },
    // Orkmont
    run(
      '71 409, 77 406, 83 404, 89 402, 93 405, 96 409, 100 412, 99 418',
      '97 423, 95 429, 89 430, 84 432, 78 434, 74 430, 70 426, 66 422',
      '70 416',
    ),
    // Great Wyk
    run(
      '109 415, 114 413, 119 412, 121 417, 124 422, 119 425, 114 427',
      '112 421',
    ),
    // Old Wyk
    run(
      '90 449, 95 447, 99 444, 104 443, 108 446, 112 451, 109 457',
      '106 463, 99 463, 92 463, 91 456',
    ),
    // Pyke
    run(
      '124 460, 130 458, 136 456, 139 461, 141 466, 135 469, 129 471',
      '128 465',
    ),
  ),
  'the-westerlands': land(
    { x: 150, y: 536 },
    ring(RIVER_WEST, back(WEST_REACH), back(WEST_COAST)),
  ),
  'the-crownlands': land(
    { x: 271, y: 528 },
    ring(VALE_SOUTH, CROWN_COAST, CROWN_STORM, CROWN_REACH, back(RIVER_CROWN)),
    // Dragonstone
    run(
      '409 517, 414 514, 420 512, 424 518, 427 523, 422 526, 419 531',
      '414 529, 409 528, 409 523',
    ),
    // Driftmark
    run(
      '390 534, 394 533, 398 531, 399 536, 402 540, 397 541, 393 543',
      '391 539',
    ),
  ),
  'the-stormlands': land(
    { x: 315, y: 630 },
    ring(back(CROWN_STORM), STORM_COAST, STORM_SOUTH, back(STORM_REACH)),
    // Tarth
    run(
      '400 611, 407 608, 414 606, 418 611, 422 616, 418 621, 415 626',
      '409 625, 402 625, 400 618',
    ),
  ),
  'the-reach': land(
    { x: 179, y: 613 },
    ring(
      RIVER_REACH,
      back(CROWN_REACH),
      STORM_REACH,
      back(REACH_SOUTH),
      back(REACH_COAST),
      WEST_REACH,
    ),
    // The Arbor
    run(
      '60 686, 67 684, 73 681, 76 686, 80 691, 75 697, 71 703, 66 701',
      '60 700, 60 693',
    ),
    // The Shield Islands, at the Mander’s mouth
    run('70 608, 77 604, 79 608, 80 613, 73 616, 71 612'),
    // The Shield Islands
    run('66 623, 73 620, 75 624, 77 628, 70 631, 68 627'),
  ),
  // Essos from Lorath to the Jade Sea, as one region, with its islands.
  'essos': land(
    { x: 1106, y: 460 },
    ring(ESSOS_WEST, ESSOS_SOUTH, back(ESSOS_NORTH)),
    // Ib
    run(
      '851 153, 857 151, 863 149, 868 146, 874 144, 879 142, 885 140',
      '891 140, 897 140, 903 142, 909 141, 915 142, 922 143, 928 143',
      '932 146, 938 148, 942 151, 947 155, 952 157, 957 160, 953 165',
      '950 170, 947 175, 943 179, 940 184, 934 185, 927 186, 921 188',
      '915 189, 909 190, 903 191, 897 192, 891 191, 885 188, 879 187',
      '873 185, 867 184, 861 182, 857 179, 853 175, 849 172, 844 169',
      '846 163, 849 158',
    ),
    // Lorath
    run(
      '545 283, 551 280, 557 277, 561 282, 563 288, 558 291, 551 293',
      '548 288',
    ),
    // Lorath
    run(
      '570 274, 576 272, 582 269, 584 274, 587 279, 581 281, 575 284',
      '572 279',
    ),
    // Tyrosh
    run(
      '516 649, 522 646, 528 643, 530 649, 533 654, 527 657, 521 659',
      '518 654',
    ),
    // Lys
    run(
      '555 694, 561 692, 567 691, 570 696, 572 701, 566 703, 560 706',
      '557 700',
    ),
    // Valyria
    run('669 791, 674 788, 679 786, 682 792, 684 797, 678 797, 672 798'),
    // Valyria
    run(
      '700 788, 706 786, 713 783, 717 788, 720 793, 713 794, 706 797',
      '704 792',
    ),
    // Valyria
    run(
      '727 774, 733 772, 739 771, 741 776, 742 781, 736 783, 730 785',
      '729 779',
    ),
    // The Isle of Cedars
    run(
      '911 694, 916 692, 922 690, 928 688, 932 691, 935 695, 940 698',
      '936 701, 932 705, 928 708, 923 708, 917 708, 912 706, 912 700',
    ),
    // The far side of the Jade Gates
    run(
      '1326 757, 1331 754, 1337 752, 1343 749, 1347 753, 1352 757',
      '1357 761, 1353 766, 1349 770, 1345 774, 1340 774, 1334 773',
      '1329 773, 1329 768, 1327 763',
    ),
  ),
  // Dorne behind the Red Mountains, with the Broken Arm reaching east and
  // the Stepstones off it.
  'dorne': land(
    { x: 306, y: 698 },
    ring(REACH_SOUTH, back(STORM_SOUTH), DORNE_NORTH, back(DORNE_SOUTH)),
    run(
      '492 691, 497 689, 500 686, 503 690, 504 694, 500 697, 495 700',
      '494 695',
    ),
    run('504 676, 511 672, 514 679, 507 683'),
  ),
}
