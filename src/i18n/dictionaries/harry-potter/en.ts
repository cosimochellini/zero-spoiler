import type { OwnCopy } from '~/i18n/types'

/**
 * Harry Potter's own copy, in English: the keys every series words for
 * itself (`CommonKey`) and no other. A stretch of the story is a story, the
 * one word that is true of a book, a film and a season. It stays on the
 * server and reaches a reader with Harry Potter's pages only.
 */
export const harryPotterEn = {
  'characters.bookLede':
    'Every character in the wiki, grouped by the story they first appear in.',
  // Blank: the wiki files two stories so far, and the dialog would name the last
  // for every number past it. The line keeps its height.
  'dialog.saga': '',
  'onboarding.arcs': 'Stories',
  'characters.sectionFogged': 'Story under fog',
  'characters.searchPlaceholder': 'Hagrid',
  'kind.arc': 'Story',
  'kind.faction': 'House',
  'factions.title': 'Houses',
  'factions.pageTitle': 'Houses | {series} | Zero Spoiler',
  'factions.pageDescription':
    'The school houses and the characters in each one. A house is hidden until the chapter, film or episode that names it.',
  'factions.count':
    '{count} houses. Each one opens at the chapter, film or episode that names it.',
  'factions.countOne':
    '1 house. It opens at the chapter, film or episode that names it.',
  'faction.foggedName': 'A house under fog',
  'faction.foggedTitle': 'A house under fog | {series} | Zero Spoiler',
  'faction.foggedDescription.episode':
    'A {series} house first named in episode {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.season':
    'A {series} house first named in {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.chapter':
    'A {series} house first named in chapter {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.film':
    'A {series} house first named in film {threshold}. Set your bookmark to read this page.',
  'faction.foggedDescription.book':
    'A {series} house first named in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'faction.back': 'All houses',
  'faction.pageTitle': '{name} | Houses | {series} | Zero Spoiler',
  'faction.notFoundTitle': 'House not found',
  'faction.notFoundBody':
    'There is no house at this address. The houses page lists all of them.',
  'faction.nobody': 'No members to show at this point of the story.',
  'arcs.title': 'Stories',
  'arcs.pageTitle': 'Stories | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'The Harry Potter stories in order, with the characters and places that first appear in each.',
  'arcs.count': '{count} stories, in order. Each one opens where it starts.',
  'arcs.countOne': '1 story. It opens where it starts.',
  'arc.foggedName': 'A story under fog',
  'arc.foggedTitle': 'A story under fog | {series} | Zero Spoiler',
  'arc.foggedDescription.episode':
    'A {series} story that starts in episode {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.season':
    'A {series} story that starts in {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.chapter':
    'A {series} story that starts in chapter {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.film':
    'A {series} story that starts in film {threshold}. Set your bookmark to read this page.',
  'arc.foggedDescription.book':
    'A {series} story that starts in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'arc.back': 'All stories',
  'home.arcLink': 'Story page',
  'arc.notFoundTitle': 'Story not found',
  'arc.pageTitle': '{name} | {series} | Zero Spoiler',
  'arc.notFoundBody':
    'There is no story at this address. The stories page lists all of them.',
  'debut.also': 'Also first seen in this story',
  'places.allSagas': 'All stories',
  'places.arc': 'Story',
  'places.saga': 'Story',
  'chart.seeSaga': 'Your story',
  'place.order': 'Place {index} of {total}',
  'characters.count':
    '{count} characters, in the order they appear. Characters under fog do not show up in search.',
  'characters.featuredLede': 'The key characters of the story.',
  'character.chronicleLede':
    'What happens to them up to your bookmark, latest first. Each part starts at the chapter, film or episode where it takes place.',
  'credits.coverage':
    'No documented source review covers Harry Potter yet, so none of the references below are for it. Harry Potter’s chapter, film and episode numbers are checked against the Harry Potter Wiki, and its Italian names against Italian Wikipedia.',
  'credits.otherTerms':
    'Facts and citations taken from a source do not grant permission to copy its prose, images or an entire compilation. Official titles and Harry Potter material are not offered as project-owned content.',
  'credits.source.wiki-en': 'Harry Potter Wiki contributors: source revision',
  'credits.source.wiki-it': 'Italian Wikipedia contributors: source revision',
  'credits.wikiEn': 'Harry Potter Wiki',
  'credits.wikiIt': 'Italian Wikipedia',
  'credits.wikiTerms':
    'The Harry Potter Wiki declares CC BY-SA 3.0 Unported for community text by default, and Italian Wikipedia declares CC BY-SA 4.0. Exceptions, imported material and images can have different terms. Both permit author attribution through links to the contributed articles.',
  'faq.animeA':
    'All three. You can count by book and chapter, by film, or by season and episode. A film counts once you have finished it. An entry that your books, films or episodes have not told stays hidden, even when another version has told it. When the exact point is uncertain, the later one is used, so an entry is more likely to open late than early.',
  'faq.animeQ': 'Books, films or show?',
  'faq.bookmarkA':
    'In a cookie on this device, and, if you connect other devices under “More devices?”, in a record they share. The server reads it before it builds the page, so entries past your bookmark are not in the page you receive. Without a bookmark, this page carries the first story for the dial and nothing past it. There is no account and no tracking.',
  'legal.credits':
    'Harry Potter is a series of books by J. K. Rowling, adapted into films by Warner Bros. and into a show by HBO. Harry Potter characters, names and related indicia are © and ™ Warner Bros. Entertainment Inc. All rights reserved.',
  'onboarding.lede':
    'Move the dial through the first story. Entries up to that point open, and the ones after it stay under fog. Once you set your bookmark, every page of the wiki works this way.',
  'onboarding.places': 'Places',
  'onboarding.tailTitle': 'After the first story',
  'places.count':
    '{count} places, grouped by region. Each one opens at the chapter, film or episode that names it.',
  'places.pageDescription':
    'Harry Potter places, grouped by region, each hidden until the chapter, film or episode that names it.',
  'site.description':
    'A Harry Potter wiki that hides every character and place you have not reached yet. Set the chapter, film or episode you are on and read up to there.',
} as const satisfies OwnCopy
