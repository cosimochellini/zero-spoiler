import type { ArtId } from '~/data/series/harry-potter/art'
import type { Entity, Saga, Visual, Vocabulary } from '~/data/types'
import type { PotterGroup } from '~/i18n/dictionaries/harry-potter/groups'

/** A Harry Potter record, drawn by one of its own drawings (`../art`). */
export interface PotterEntity extends Entity {
  visual: Visual & { art: ArtId }
}

/** Harry Potter's words, labelled in `../placeWords`; its groups are houses. */
export interface PotterVocabulary extends Vocabulary {
  form:
    | 'archive'
    | 'atrium'
    | 'bank'
    | 'bathroom'
    | 'building'
    | 'bus'
    | 'campsite'
    | 'carriage'
    | 'cave'
    | 'chamber'
    | 'classroom'
    | 'corridor'
    | 'courtroom'
    | 'dungeon'
    | 'forest'
    | 'graveyard'
    | 'greenhouse'
    | 'hall'
    | 'hill'
    | 'hospital'
    | 'house'
    | 'hut'
    | 'infirmary'
    | 'kitchen'
    | 'lake'
    | 'library'
    | 'maze'
    | 'ministry'
    | 'office'
    | 'pitch'
    | 'platform'
    | 'prison'
    | 'pub'
    | 'room'
    | 'school'
    | 'shop'
    | 'stadium'
    | 'station'
    | 'street'
    | 'tomb'
    | 'tower'
    | 'train'
    | 'tree'
    | 'vessel'
    | 'village'
  group: PotterGroup
  region:
    | 'devon'
    | 'elsewhere'
    | 'hogsmeade-area'
    | 'london'
    | 'school-grounds'
    | 'surrey'
}

/** One story as a module: a book, its film and its season of the show. */
export interface PotterSaga extends Saga<PotterVocabulary> {
  entries: PotterEntity[]
}

/**
 * The gate numbers of what the show has not told yet. `untold` keeps it from
 * the show's reader, and the season's last episode only orders it.
 */
export const NOT_SHOWN = { episode: 8, untold: 'episode' } as const
