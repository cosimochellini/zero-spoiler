import type { ArtId } from '~/data/series/game-of-thrones/art'
import type {
  Affiliation,
  Entity,
  Saga,
  Story,
  Timeline,
  Visual,
  Vocabulary,
} from '~/data/types'
import type { ThronesGroup } from '~/i18n/dictionaries/game-of-thrones/groups'
import type { Source } from '~/lib/progress/spoiler'

/**
 * A Game of Thrones record, drawn by one of its own drawings: `art` is the
 * id of a drawing filed in `../art`.
 */
export interface ThronesEntity extends Entity {
  visual: Visual & { art: ArtId }
}

/**
 * Game of Thrones' words, labelled in `../placeWords`: what kind of place a
 * place is, and the realm it lies in, beyond the Wall or across the sea in
 * Essos. Only the words a filed place uses (#853): a realm with no place yet
 * comes with its first. Its groups are its houses and sworn bodies, each a
 * faction record (`./factions`), and the Iron Throne's small council and the
 * Lords Paramount, bodies of the ranks page alone (#2506, #2509), all
 * labelled in `~/i18n/dictionaries/game-of-thrones/groups` (#2024). An
 * affiliation is still prose alone until each stage tags its members (#2026
 * to #2031).
 */
export interface ThronesVocabulary extends Vocabulary {
  form:
    | 'bay'
    | 'camp'
    | 'castle'
    | 'city'
    | 'coast'
    | 'desert'
    | 'district'
    | 'forest'
    | 'fortress'
    | 'hill'
    | 'inn'
    | 'island'
    | 'lake'
    | 'market'
    | 'marsh'
    | 'mountain'
    | 'mountains'
    | 'open-sea'
    | 'order'
    | 'pass'
    | 'peninsula'
    | 'plain'
    | 'river'
    | 'ruin'
    | 'sept'
    | 'street'
    | 'town'
  group: ThronesGroup
  region:
    | 'beyond-the-wall'
    | 'dorne'
    | 'essos'
    | 'the-crownlands'
    | 'the-iron-islands'
    | 'the-north'
    | 'the-reach'
    | 'the-riverlands'
    | 'the-seas'
    | 'the-stormlands'
    | 'the-vale'
    | 'the-westerlands'
}

/**
 * One show season as a module (`Saga` in `~/data/types`): Game of Thrones
 * files no arcs, so each season is a stretch of its own, named "Season N",
 * and later holds the records first met along it, headed by `heading`.
 */
export interface ThronesSaga extends Saga<ThronesVocabulary> {
  entries: ThronesEntity[]
}

/**
 * A season's own dossiers, each with its chronicle once one is written. The
 * seventh and eighth stages (#2763) file their new cast's stories by id in
 * `season-N.chronicle.ts`, so a story reaches its dossier with no
 * `chronicle:` line, and a record with none yet keeps its dossier as filed.
 */
export function chronicled(
  stories: Partial<Record<string, Timeline<Story>>>,
  dossiers: ThronesSaga['dossiers'],
): ThronesSaga['dossiers'] {
  return Object.fromEntries(
    Object.entries(dossiers).map(([id, dossier]) => {
      const chronicle = stories[id]

      return [id, chronicle === undefined ? dossier : { ...dossier, chronicle }]
    }),
  )
}

/** The pair of a mutineer's role step (`mutineer`). */
export interface MutineerOptions {
  chapter: number
  episode: number
}

/**
 * A Craster's Keep mutineer's affiliation from the mutiny on: mutiny ends his
 * membership of the Night's Watch, as desertion does (owner, 2026-12-28,
 * #2028). Dated at his "Mutineer at Craster’s Keep" role step, in the one
 * medium that tells it.
 */
export function mutineer(
  { chapter, episode }: MutineerOptions,
  source: Source,
): Affiliation<ThronesVocabulary> {
  return {
    episode,
    chapter,
    source,
    formerFactions: ['nights-watch'],
    value: {
      it: 'Ammutinato, ex Guardiani della notte',
      en: 'Mutineer, formerly of the Night’s Watch',
    },
  }
}
