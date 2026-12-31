import type { Locale } from '~/i18n/locales'

/** Harry Potter's groups: the four houses, each a faction record. */
export type PotterGroup =
  'gryffindor' | 'hufflepuff' | 'ravenclaw' | 'slytherin'

/**
 * The name of every house, its faction record's own, in both locales.
 * Server-only, and not part of the series' copy, which every page ships. The
 * Italian follows the dub of the films.
 */
export const HARRY_POTTER_GROUPS: Record<
  Locale,
  Record<PotterGroup, string>
> = {
  en: {
    gryffindor: 'Gryffindor',
    hufflepuff: 'Hufflepuff',
    ravenclaw: 'Ravenclaw',
    slytherin: 'Slytherin',
  },
  it: {
    gryffindor: 'Grifondoro',
    hufflepuff: 'Tassorosso',
    ravenclaw: 'Corvonero',
    slytherin: 'Serpeverde',
  },
}
