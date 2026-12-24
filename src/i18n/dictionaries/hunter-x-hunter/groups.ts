import type { Locale } from '~/i18n/locales'

/**
 * Hunter x Hunter's groups, each a faction record (#2020). Five of them are
 * also the bodies of the ranks page (#1441).
 */
export type HunterGroup =
  | 'cha-r-family'
  | 'chimera-ants'
  | 'heil-ly-family'
  | 'hunter-association'
  | 'nostrade-family'
  | 'phantom-troupe'
  | 'shadow-beasts'
  | 'ten-dons'
  | 'xi-yu-family'
  | 'zodiacs'
  | 'zoldyck-family'

/**
 * The name of every Hunter x Hunter group, its faction record's own, in
 * both locales. Server-only, and not part of the series' copy, which every
 * page ships: some name a group the reader meets late ("Chimera Ants"). The
 * faction pages and a character's links to them print the record's name, once
 * its gate is reached. The ranks page sends a body's name only once the body
 * is met and a seat of it is held or vacant (`powerPage`), and a character's
 * page only with a seat they hold. The Italian follows the 2011 dub, as the records' own prose
 * does (#452).
 */
export const HUNTER_X_HUNTER_GROUPS: Record<
  Locale,
  Record<HunterGroup, string>
> = {
  en: {
    'hunter-association': 'Hunter Association',
    'zoldyck-family': 'Zoldyck family',
    'phantom-troupe': 'Phantom Troupe',
    'ten-dons': 'Ten Dons',
    'chimera-ants': 'Chimera Ants',
    'nostrade-family': 'Nostrade family',
    'shadow-beasts': 'Shadow Beasts',
    'zodiacs': 'Zodiacs',
    'xi-yu-family': 'Xi-Yu Family',
    'heil-ly-family': 'Heil-Ly Family',
    'cha-r-family': 'Cha-R Family',
  },
  it: {
    'hunter-association': 'Associazione Hunter',
    'zoldyck-family': 'Famiglia Zoldick',
    'phantom-troupe': 'Brigata Fantasma',
    'ten-dons': 'Dieci Anziani',
    'chimera-ants': 'Formichimere',
    'nostrade-family': 'Famiglia Nostrad',
    'shadow-beasts': 'Bestie dell’Ombra',
    'zodiacs': 'Zodiaco',
    'xi-yu-family': 'Famiglia Xi-Yu',
    'heil-ly-family': 'Famiglia Heil-Ly',
    'cha-r-family': 'Famiglia Cha-R',
  },
}
