import type { ArtId } from '~/data/series/game-of-thrones/art'
import type { Entity, Saga, Visual, Vocabulary } from '~/data/types'
import type { ThronesGroup } from '~/i18n/dictionaries/game-of-thrones/groups'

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
 * faction record (`./factions`), labelled in
 * `~/i18n/dictionaries/game-of-thrones/groups` (#2024). An affiliation is
 * still prose alone until each stage tags its members (#2026 to #2031).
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
