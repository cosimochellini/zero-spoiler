import type { OwnCopy } from '~/i18n/types'

/**
 * Game of Thrones' own copy, in English: the keys every series words for
 * itself (`CommonKey`), and none of One Piece's features. Its two media are
 * the show and the books (#848). It stays on the server and reaches a reader
 * with Game of Thrones' pages only. Its sources are A Wiki of Ice and Fire,
 * the Game of Thrones Wiki and Italian Wikipedia (#725).
 */
export const gameOfThronesEn = {
  'characters.bookLede':
    'Every character in the wiki, grouped by the season they first appear in.',
  // Blank: the dialog names the last heading at or below the number, and
  // only the seasons with records have one, so every number past the last
  // of them would read its name (#856); a chapter would read a season's
  // name too (#1456). The line keeps its height.
  'dialog.saga': '',
  'onboarding.arcs': 'Seasons',
  'characters.sectionFogged': 'Season under fog',
  // The search field's example: a character open at the first episode
  // and chapter, so it names no one a reader has not met (#2089).
  'characters.searchPlaceholder': 'Waymar Royce',
  'kind.arc': 'Season',
  // The factions' index and a faction's own page (#2005, #2032). Faction,
  // not House: seven of the eighteen are bodies, such as the Iron Bank.
  'kind.faction': 'Faction',
  'factions.title': 'Factions',
  'factions.pageTitle': 'Factions | {series} | Zero Spoiler',
  'factions.pageDescription':
    'The houses of Game of Thrones and other groups, such as the Night’s Watch. Each one is hidden until the episode or chapter that names it.',
  'factions.count':
    '{count} houses and other groups. Each one opens at the episode or chapter that names it.',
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
  // With nobody to list: the Iron Bank has no member, and the Golden Company
  // none in the show. True whether or not a member is still to come.
  'faction.nobody': 'No members to show at this point of the story.',
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Seasons',
  'arcs.pageTitle': 'Seasons | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'Game of Thrones seasons in order, with the characters and places that first appear in each. Every season is hidden until the episode where it starts.',
  'arcs.count':
    '{count} seasons of the show, in order. Each one opens at the episode where it starts.',
  'arcs.countOne':
    '1 season of the show. It opens at the episode where it starts.',
  'arc.foggedName': 'A season under fog',
  'arc.foggedTitle': 'A season under fog | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'A {series} season that starts in episode {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.season':
    'A {series} season that starts in {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.chapter':
    'A {series} season that starts in chapter {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.film':
    'A {series} season that starts in film {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.book':
    'A {series} season that starts in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'arc.back': 'All seasons',
  // The home's link to the page of the arc the reader is in (#2003).
  'home.arcLink': 'Season page',
  // On the home and the bookmark dialog at the show's last episode; the
  // books are not finished, so a book reader is never told this (#2662).
  'showEnd.note': 'You have reached the end of the show.',
  'arc.notFoundTitle': 'Season not found',
  'arc.pageTitle': '{name} | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'There is no season at this address. The seasons page lists all of them.',
  'debut.also': 'Also first seen in this season',
  'places.allSagas': 'All seasons',
  'places.arc': 'Season',
  'places.saga': 'Season',
  // The map's zoom back to the reader's own season (#1736).
  'chart.seeSaga': 'Your season',
  // A place's page: a world with no route has places, not stops, and its
  // map frames the place with what lies around it (#1737).
  'place.order': 'Place {index} of {total}',
  'place.mapAround':
    'Where this place lies, with the regions and places around it up to your bookmark.',
  // The places page's map counts places too (#1810).
  'chart.fogPlaces': '{count} places under fog',
  'chart.fogPlacesOne': '1 place under fog',
  // The world map names regions alone, each a link to its own page, which
  // names its places (#1921).
  'chart.regionOpen': '{name}, map of the region',
  'region.pageTitle': '{name} | {series} | Zero Spoiler',
  'region.pageDescription':
    '{name}: the region’s map and its places up to your bookmark.',
  // The ranks page (#2505), worded as One Piece's and Hunter x Hunter's,
  // episode first as the rest of this copy. No group's name is here: they
  // are in `./groups`, sent with their bodies only.
  'nav.ranks': 'Ranks',
  'character.ranks': 'Ranks',
  'ranks.title': 'Ranks of the world',
  'ranks.lede':
    'The ranks of each group you have reached, and who holds them at your bookmark.',
  'ranks.pageTitle': 'Ranks of the world | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Who holds each rank in the Game of Thrones world, each holder hidden until the episode or chapter that names them.',
  'ranks.none': 'Nothing on this page is open at your bookmark.',
  'ranks.vacant': 'Vacant',
  'ranks.unknown': 'Under fog',
  'ranks.ended': 'This group has been dissolved.',
  'ranks.fogged': 'Other groups under fog',
  'ranks.allFogged': 'Every group you have reached is under fog.',
  'ranks.faction': 'Who holds its ranks',
  'characters.count':
    '{count} characters, in the order they appear in the show. Characters under fog do not show up in search.',
  'characters.featuredLede': 'The key characters of the story.',
  // The two media: a story starts at an episode or at a chapter (#1360).
  'character.chronicleLede':
    'What happens to them up to your bookmark, latest first. Each part starts at the episode or chapter where it takes place.',
  'credits.coverage':
    'No documented source review covers Game of Thrones yet, so none of the references below are for it. Game of Thrones’ chapter numbers are checked against A Wiki of Ice and Fire, its episode numbers against the Game of Thrones Wiki, and its Italian names against Italian Wikipedia.',
  'credits.otherTerms':
    'Facts and citations taken from a source do not grant permission to copy its prose, images or an entire compilation. Official titles and Game of Thrones material are not offered as project-owned content.',
  'credits.source.wiki-en':
    'A Wiki of Ice and Fire contributors: source revision',
  'credits.source.wiki-it': 'Italian Wikipedia contributors: source revision',
  'credits.wikiEn': 'A Wiki of Ice and Fire',
  'credits.wikiIt': 'Italian Wikipedia',
  'credits.wikiShow': 'Game of Thrones Wiki',
  'credits.wikiTerms':
    'A Wiki of Ice and Fire and the Game of Thrones Wiki declare CC BY-SA 3.0 Unported for community text by default, and Italian Wikipedia declares CC BY-SA 4.0. Exceptions, imported material and images can have different terms. All three permit author attribution through links to the contributed articles.',
  'faq.animeA':
    'Both. You can count by show episode, by season and episode, or by book and chapter. Every entry has an episode number and a chapter number. An entry that appears in only one of the two stays hidden from someone who counts by the other. When the exact point is uncertain, the later one is used, so an entry is more likely to open late than early.',
  'faq.animeQ': 'Show or books?',
  'faq.bookmarkA':
    'In a cookie on this device, and, if you connect other devices under “More devices?”, in a record they share. The server reads it before it builds the page, so entries past your bookmark are not in the page you receive. Without a bookmark, this page carries the first season and the first book for the dial and nothing past them. There is no account and no tracking.',
  'legal.credits':
    'Game of Thrones is an HBO series based on A Song of Ice and Fire by George R. R. Martin. © Home Box Office, Inc. All rights reserved.',
  'onboarding.lede':
    'Move the dial through the first season and the first book. Entries up to that point open, and the ones after it stay under fog. Once you set your bookmark, every page of the wiki works this way.',
  'onboarding.places': 'Places',
  'onboarding.tailTitle': 'After the first season',
  'places.count':
    '{count} places, grouped by region. Each one opens at the episode where it first appears.',
  'places.pageDescription':
    'Game of Thrones places, grouped by region, each hidden until the episode where it first appears.',
  'site.description':
    'A Game of Thrones wiki that hides every character and place you have not reached yet. Set the episode you are on or the chapter you are reading and read up to there.',
} as const satisfies OwnCopy
