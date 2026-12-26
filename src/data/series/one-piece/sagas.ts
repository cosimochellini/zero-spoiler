import { dossiersOf } from '~/data/dated'

import { alabasta } from './records/alabasta'
import { dressrosa } from './records/dressrosa'
import { eastBlue } from './records/east-blue'
import { egghead } from './records/egghead'
import { elbaf } from './records/elbaf'
import { ELBAF_GROUPS } from './records/elbaf.factions'
import {
  ALABASTA_FACTIONS,
  DRESSROSA_FACTIONS,
  EAST_BLUE_FACTIONS,
  EGGHEAD_FACTIONS,
  FISH_MAN_ISLAND_FACTIONS,
  SKYPIEA_FACTIONS,
  SUMMIT_WAR_FACTIONS,
  THRILLER_BARK_FACTIONS,
  WANO_FACTIONS,
  WATER_SEVEN_FACTIONS,
  WHOLE_CAKE_FACTIONS,
} from './records/factions'
import { fishManIsland } from './records/fish-man-island'
import type { OnePieceDossier, OnePieceSaga } from './records/saga'
import { skypiea } from './records/skypiea'
import { summitWar } from './records/summit-war'
import { thrillerBark } from './records/thriller-bark'
import { wano } from './records/wano'
import { waterSeven } from './records/water-seven'
import { wholeCake } from './records/whole-cake'

/**
 * The twelve sagas as they are filed, before the archive is assembled.
 *
 * Every record here carries its two thresholds as written. The devil fruits
 * are not among them: a fruit's thresholds are read off its eaters' dossiers
 * and the chapter table, which is built from this module, so `entities.ts`
 * adds the fruits after it. Nothing here may import the assembled archive.
 */

/** The sagas in the order the anime reaches them. */
export const sagas: OnePieceSaga[] = [
  { ...eastBlue, entries: [...eastBlue.entries, ...EAST_BLUE_FACTIONS] },
  { ...alabasta, entries: [...alabasta.entries, ...ALABASTA_FACTIONS] },
  { ...skypiea, entries: [...skypiea.entries, ...SKYPIEA_FACTIONS] },
  { ...waterSeven, entries: [...waterSeven.entries, ...WATER_SEVEN_FACTIONS] },
  {
    ...thrillerBark,
    entries: [...thrillerBark.entries, ...THRILLER_BARK_FACTIONS],
  },
  { ...summitWar, entries: [...summitWar.entries, ...SUMMIT_WAR_FACTIONS] },
  {
    ...fishManIsland,
    entries: [...fishManIsland.entries, ...FISH_MAN_ISLAND_FACTIONS],
  },
  { ...dressrosa, entries: [...dressrosa.entries, ...DRESSROSA_FACTIONS] },
  { ...wholeCake, entries: [...wholeCake.entries, ...WHOLE_CAKE_FACTIONS] },
  { ...wano, entries: [...wano.entries, ...WANO_FACTIONS] },
  { ...egghead, entries: [...egghead.entries, ...EGGHEAD_FACTIONS] },
  { ...elbaf, entries: [...elbaf.entries, ...ELBAF_GROUPS] },
]

/**
 * Every character's dossier, merged from the sagas. Each saga files the
 * dossiers of the characters it introduces, beside their records, so the two
 * are written and reviewed together; a character filed in two throws
 * (`dossiersOf`), and the data tests hold that every character has one.
 */
export const CHARACTER_DOSSIERS: Record<string, OnePieceDossier> =
  dossiersOf(sagas)
