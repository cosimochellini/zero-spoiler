import type { OwnCopy } from '~/i18n/types'

/**
 * Hunter x Hunter's own copy, in English: the keys every series words for
 * itself (`CommonKey`), its own features and the ranks page, which it
 * shares with One Piece in the same words. It stays on the
 * server and reaches a reader with Hunter x Hunter's pages only. Its sources
 * are the English Hunter x Hunter Wiki and Italian Wikipedia (#725).
 */
export const hunterXHunterEn = {
  // The Nen type row (#922): the six categories of Water Divination, and the
  // state of a Nen user whose type the story has not told yet.
  'character.nen': 'Nen type',
  'nen.conjurer': 'Conjurer',
  'nen.emitter': 'Emitter',
  'nen.enhancer': 'Enhancer',
  'nen.manipulator': 'Manipulator',
  'nen.specialist': 'Specialist',
  'nen.transmuter': 'Transmuter',
  'nen.unknown': 'Not yet known',
  // Nen abilities (#923): the kind, the page and an ability's own page. No
  // ability's name is here: they reach a page with their records only.
  'nav.abilities': 'Abilities',
  'kind.ability': 'Ability',
  'character.abilities': 'Abilities',
  'abilities.title': 'Nen abilities',
  'abilities.count':
    '{count} Nen abilities, grouped by Nen type and listed in the order the story shows them. Abilities under fog do not show up in search.',
  'abilities.countOne':
    '1 Nen ability, grouped by Nen type. Abilities under fog do not show up in search.',
  'abilities.pageTitle': 'Nen abilities | {series} | Zero Spoiler',
  'abilities.pageDescription':
    'Hunter x Hunter Nen abilities, grouped by Nen type, each hidden until the episode where it is first shown.',
  'abilities.searchLabel': 'Search abilities',
  'abilities.searchClear': 'Clear search',
  'abilities.searchPlaceholder': 'Ability or character',
  'abilities.searchOpen': 'Search',
  'abilities.controls': 'Filters',
  'abilities.typeLegend': 'Nen type',
  'abilities.all': 'All',
  'abilities.shown': 'Showing {count} of {total} open abilities',
  'abilities.noMatch': 'No open ability matches “{query}”.',
  'abilities.noType': 'Type not told',
  'abilities.noTypeLede':
    'Abilities the story shows before it tells their Nen type.',
  'abilities.bandCount': '{count} abilities',
  'abilities.bandCountOne': '1 ability',
  'abilities.foggedTitle': '{count} under fog',
  'abilities.foggedTitleOne': '1 under fog',
  'abilities.foggedHint':
    'Their names and Nen types are hidden, so search does not find them. Move your bookmark forward to see them.',
  'abilities.foggedHintUnset':
    'Their names and Nen types are hidden, so search does not find them. Set your bookmark to see them.',
  'abilities.allOpen': 'No ability is under fog.',
  'abilities.moreUsers': 'and {count} more characters who use it',
  'abilities.moreUsersOne': 'and 1 more character who uses it',
  // The ranks page (#1441), worded as One Piece's. No group's name is here:
  // they are in `./groups`, sent with their bodies only.
  'nav.ranks': 'Ranks',
  'character.ranks': 'Ranks',
  'ranks.title': 'Ranks of the world',
  'ranks.lede':
    'The ranks of each group you have reached, and who holds them at your bookmark.',
  'ranks.pageTitle': 'Ranks of the world | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Who holds each rank in the Hunter x Hunter world, each holder hidden until the chapter or episode that names them.',
  'ranks.none': 'Nothing on this page is open at your bookmark.',
  'ranks.vacant': 'Vacant',
  'ranks.unknown': 'Under fog',
  'ranks.ended': 'This group has been dissolved.',
  'ranks.fogged': 'Other groups under fog',
  'ranks.allFogged': 'Every group you have reached is under fog.',
  'ability.opensAt.episode': 'First shown in episode {threshold}',
  'ability.opensAt.season': 'First shown in {threshold}',
  'ability.opensAt.chapter': 'First shown in chapter {threshold}',
  'ability.opensAt.film': 'First shown in film {threshold}',
  'ability.opensAt.book': 'First shown in book {book}, chapter {chapter}',
  'ability.foggedName': 'An ability under fog',
  'ability.foggedTitle': 'An ability under fog | {series} | Zero Spoiler',
  'ability.foggedDescription.episode':
    'A Hunter x Hunter Nen ability first shown in episode {threshold}. Set your bookmark to read this page.',
  'ability.foggedDescription.season':
    'A Hunter x Hunter Nen ability first shown in {threshold}. Set your bookmark to read this page.',
  'ability.foggedDescription.chapter':
    'A Hunter x Hunter Nen ability first shown in chapter {threshold}. Set your bookmark to read this page.',
  'ability.foggedDescription.film':
    'A Hunter x Hunter Nen ability first shown in film {threshold}. Set your bookmark to read this page.',
  'ability.foggedDescription.book':
    'A Hunter x Hunter Nen ability first shown in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'ability.pageTitle': '{name} | {series} | Zero Spoiler',
  'ability.back': 'All Nen abilities',
  'ability.usersTitle': 'Who uses it',
  'ability.usersLede': 'The characters you have reached who use this ability.',
  'ability.usersNone': 'No character you have reached uses it.',
  'ability.notFoundTitle': 'Ability not found',
  'ability.notFoundBody':
    'There is no ability at this address. The Nen abilities page lists all of them.',
  'characters.bookLede':
    'Every character in the wiki, grouped by the arc they first appear in.',
  'dialog.saga': 'Arc · {name}',
  'onboarding.arcs': 'Arcs',
  'characters.sectionFogged': 'Arc under fog',
  // The search field's example: a character open at the first episode
  // and chapter, so it names no one a reader has not met (#2089).
  'characters.searchPlaceholder': 'Gon',
  'kind.arc': 'Arc',
  // The factions' index and a faction's own page (#2005), in the series'
  // words.
  'kind.faction': 'Faction',
  'factions.title': 'Factions',
  'factions.pageTitle': 'Factions | {series} | Zero Spoiler',
  'factions.pageDescription':
    'The families, gangs and associations of Hunter x Hunter. Each one is hidden until the episode or chapter that names it.',
  'factions.count':
    '{count} factions. Each one opens at the episode or chapter that names it.',
  'factions.countOne':
    '1 faction. It opens at the episode or chapter that names it.',
  'faction.foggedName': 'A faction under fog',
  'faction.foggedTitle': 'A faction under fog | {series} | Zero Spoiler',
  'faction.foggedDescription.episode':
    'A {series} faction first named in episode {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.season':
    'A {series} faction first named in {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.chapter':
    'A {series} faction first named in chapter {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.film':
    'A {series} faction first named in film {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.book':
    'A {series} faction first named in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'faction.back': 'All factions',
  'faction.pageTitle': '{name} | Factions | {series} | Zero Spoiler',
  'faction.notFoundTitle': 'Faction not found',
  'faction.notFoundBody':
    'There is no faction at this address. The factions page lists all of them.',
  'ranks.faction': 'Who holds its ranks',
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Arcs',
  'arcs.pageTitle': 'Arcs | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Hunter x Hunter arcs in story order, with the characters, places and Nen abilities that first appear in each. Every arc is hidden until the episode or chapter where it starts.',
  // "Or chapter": Kakin is told by the manga alone (#2001).
  'arcs.count':
    '{count} arcs, in story order. Each one opens at the episode or chapter where it starts.',
  'arcs.countOne': '1 arc. It opens at the episode or chapter where it starts.',
  'arc.foggedName': 'An arc under fog',
  'arc.foggedTitle': 'An arc under fog | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'A {series} arc that starts in episode {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.season':
    'A {series} arc that starts in {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.chapter':
    'A {series} arc that starts in chapter {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.film':
    'A {series} arc that starts in film {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.book':
    'A {series} arc that starts in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'arc.back': 'All arcs',
  // The home's link to the page of the arc the reader is in (#2003).
  'home.arcLink': 'Arc page',
  'arc.notFoundTitle': 'Arc not found',
  'arc.pageTitle': '{name} | Arcs | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'There is no arc at this address. The arcs page lists all of them.',
  'debut.also': 'Also first seen in this arc',
  'places.allSagas': 'All sagas',
  'places.arc': 'Arc',
  'places.saga': 'Saga',
  'chart.seeSaga': 'Your saga',
  // A world with no route and no map has places, not stops (#2076).
  'place.order': 'Place {index} of {total}',
  'characters.count':
    '{count} characters, in the order they appear in the anime. Characters under fog do not show up in search.',
  'characters.featuredLede': 'The key characters of the story.',
  'character.chronicleLede':
    'What happens to them up to your bookmark, latest first. Each part starts at the episode where it takes place.',
  'credits.coverage':
    'No documented source review covers Hunter x Hunter yet, so none of the references below are for it. Hunter x Hunter’s episode and chapter numbers are checked against the English Hunter x Hunter Wiki, and its Italian names against Italian Wikipedia.',
  'credits.otherTerms':
    'Facts and citations taken from a source do not grant permission to copy its prose, images or an entire compilation. Official titles and Hunter x Hunter material are not offered as project-owned content.',
  'credits.source.wiki-en':
    'English Hunter x Hunter Wiki contributors: source revision',
  'credits.source.wiki-it': 'Italian Wikipedia contributors: source revision',
  'credits.wikiEn': 'English Hunter x Hunter Wiki',
  'credits.wikiIt': 'Italian Wikipedia',
  'credits.wikiTerms':
    'The English Hunter x Hunter Wiki declares CC BY-SA 3.0 Unported for community text by default, and Italian Wikipedia declares CC BY-SA 4.0. Exceptions, imported material and images can have different terms. Both permit author attribution through links to the contributed articles.',
  'faq.animeA':
    'Both. You can count by anime episode, by season and episode, or by manga chapter. Every entry has an episode number and a chapter number. When the exact point is uncertain, the later one is used, so an entry is more likely to open late than early.',
  'faq.animeQ': 'Anime or manga?',
  'faq.bookmarkA':
    'In a cookie on this device, and, if you connect other devices under “More devices?”, in a record they share. The server reads it before it builds the page, so entries past your bookmark are not in the page you receive. Without a bookmark, this page carries the Hunter Exam for the dial and nothing past it. There is no account and no tracking.',
  'legal.credits':
    'Hunter x Hunter was created by Yoshihiro Togashi. Credit for the 2011 anime: © POT (Yoshihiro Togashi) 1998-2011 © VAP・NTV・Madhouse/Shueisha for episodes 1–100, and © POT (Yoshihiro Togashi) 1998-2011 © VAP・NTV・Madhouse for episodes 101–148.',
  'onboarding.lede':
    'Move the dial through the Hunter Exam. Entries up to that point open, and the ones after it stay under fog. Once you set your bookmark, every page of the wiki works this way.',
  'onboarding.places': 'Places',
  'onboarding.tailTitle': 'After the Hunter Exam',
  'places.count':
    '{count} places, grouped by region. Each one opens at the episode where it first appears.',
  'places.pageDescription':
    'Hunter x Hunter places, grouped by region, each hidden until the episode where it first appears.',
  'site.description':
    'A Hunter x Hunter wiki that hides every character, arc and place you have not reached yet. Set the episode or chapter you are on and read up to there.',
} as const satisfies OwnCopy
