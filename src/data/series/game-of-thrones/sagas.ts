import {
  SEASON_1_FACTIONS,
  SEASON_2_FACTIONS,
  SEASON_3_FACTIONS,
  SEASON_5_FACTIONS,
} from './records/factions'
import type { ThronesSaga } from './records/saga'
import { season1 } from './records/season-1'
import { season2 } from './records/season-2'
import { season3 } from './records/season-3'
import { season4 } from './records/season-4'
import { season5 } from './records/season-5'
import { season6 } from './records/season-6'
import { season7 } from './records/season-7'
import { season8 } from './records/season-8'

/**
 * The show's seasons in order, one module each. A faction joins the season of
 * its earlier stage (`./records/factions`).
 */
export const sagas: ThronesSaga[] = [
  { ...season1, entries: [...season1.entries, ...SEASON_1_FACTIONS] },
  { ...season2, entries: [...season2.entries, ...SEASON_2_FACTIONS] },
  { ...season3, entries: [...season3.entries, ...SEASON_3_FACTIONS] },
  season4,
  { ...season5, entries: [...season5.entries, ...SEASON_5_FACTIONS] },
  season6,
  season7,
  season8,
]
