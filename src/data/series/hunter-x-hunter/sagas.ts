import { chapterOne } from './records/chapter-one'
import { chimeraAnt } from './records/chimera-ant'
import { election } from './records/election'
import {
  CHIMERA_ANT_FACTIONS,
  HUNTER_EXAM_FACTIONS,
  KAKIN_FACTIONS,
  YORKNEW_CITY_FACTIONS,
} from './records/factions'
import { finalPhase } from './records/final-phase'
import { greedIsland } from './records/greed-island'
import { heavensArena } from './records/heavens-arena'
import { hunterExam } from './records/hunter-exam'
import { kakin } from './records/kakin'
import type { HunterSaga } from './records/saga'
import { yorknewCity } from './records/yorknew-city'
import { zoldyck } from './records/zoldyck'

/** The arcs in the order the story reaches them, one module each. */
export const sagas: HunterSaga[] = [
  {
    ...hunterExam,
    entries: [
      ...hunterExam.entries,
      ...chapterOne.entries,
      ...finalPhase.entries,
      ...zoldyck.entries,
      ...HUNTER_EXAM_FACTIONS,
    ],
    dossiers: {
      ...hunterExam.dossiers,
      ...chapterOne.dossiers,
      ...finalPhase.dossiers,
      ...zoldyck.dossiers,
    },
  },
  heavensArena,
  {
    ...yorknewCity,
    entries: [...yorknewCity.entries, ...YORKNEW_CITY_FACTIONS],
  },
  greedIsland,
  { ...chimeraAnt, entries: [...chimeraAnt.entries, ...CHIMERA_ANT_FACTIONS] },
  election,
  { ...kakin, entries: [...kakin.entries, ...KAKIN_FACTIONS] },
]
