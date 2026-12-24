import type { SeriesArchive } from '~/data/types'

import { archivePage } from './endpoint.server'
import { factionBands, factionIndex, factionPage } from './factions.server'
import { handleOf } from './handle.server'
import { peekFaction } from './peek.server'

const factionIds = (archive: SeriesArchive): string[] =>
  archive.entities.flatMap(({ id, kind }) => (kind === 'faction' ? id : []))

/**
 * The factions' entries of `ENDPOINTS` (`./payloads.server`): their index and
 * a faction's own page (#2005), drawn as the arcs' are, its bands apart at
 * their own point.
 */
export const FACTION_ENDPOINTS = {
  loadFactions: archivePage({
    input: 'located',
    reads: 'page',
    page: (_, r) => factionIndex(r),
  }),
  loadFaction: archivePage({
    input: 'addressed',
    reads: 'page',
    keys: factionIds,
    page: ({ id }, r) => factionPage(id, r) ?? null,
  }),
  loadFactionBands: archivePage({
    input: 'addressed',
    reads: 'band',
    plain: true,
    keys: factionIds,
    page: ({ id }, r) => factionBands(id, r) ?? null,
  }),
  // Every handle, as the other lifts are asked: a reader's copy numbers its
  // own records, so a faction's handle in the whole archive is another's there.
  liftFaction: archivePage({
    input: 'handled',
    reads: 'cookie',
    keys: (archive) => archive.entities.map(({ id }) => handleOf(id, archive)),
    page: ({ handle }, r) => peekFaction(handle, r) ?? null,
  }),
}
