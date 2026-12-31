import type { OwnCopy } from '~/i18n/types'

/**
 * One Piece's own copy, in English: the keys every series words for itself
 * (`CommonKey`) and the words of the features no other series has (owner,
 * 2026-10-23). It stays on the server and reaches a reader with One Piece's
 * pages only. `OwnCopy` fails a common key left out and one that redefines a
 * shared key of `../en.ts`.
 */
export const onePieceEn = {
  'characters.bookLede':
    'Every character in the wiki, grouped by the arc they first appear in.',
  'dialog.saga': 'Arc · {name}',
  'onboarding.arcs': 'Arcs',
  'characters.sectionFogged': 'Arc under fog',
  // The search field's example: a character open at the first episode
  // and chapter, so it names no one a reader has not met (#2089).
  'characters.searchPlaceholder': 'Luffy',
  'kind.arc': 'Arc',
  // The factions' index and a faction's own page (#2005), in the series'
  // words.
  'kind.faction': 'Faction',
  'factions.title': 'Factions',
  'factions.pageTitle': 'Factions | {series} | Zero Spoiler',
  'factions.pageDescription':
    'The crews, organisations and alliances of One Piece. Each one is hidden until the episode or chapter that names it.',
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
  // With nobody to list: true whether or not a member is still to come.
  'faction.nobody': 'No members to show at this point of the story.',
  'ranks.faction': 'Who holds its ranks',
  // The arcs' index and an arc's own page (#1997), in the series' words.
  'arcs.title': 'Arcs',
  'arcs.pageTitle': 'Arcs | {series} | Zero Spoiler',
  'arcs.pageDescription':
    'One Piece arcs in story order, with the characters, places and devil fruits that first appear in each. Every arc is hidden until the episode where it starts.',
  'arcs.count':
    '{count} arcs, in story order. Each one opens at the episode where it starts.',
  'arcs.countOne': '1 arc. It opens at the episode where it starts.',
  // Not the name alone: most arcs share theirs with a place (#2000).
  'arc.pageTitle': '{name} | Arcs | {series} | Zero Spoiler',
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
  'arc.notFoundBody':
    'There is no arc at this address. The arcs page lists all of them.',
  'debut.also': 'Also first seen in this arc',
  'places.allSagas': 'All sagas',
  'places.arc': 'Arc',
  'places.saga': 'Saga',
  'chart.seeSaga': 'Your saga',
  'place.order': 'Stop {index} of {total}',
  'characters.count':
    '{count} characters, in the order they appear in the anime. Characters under fog do not show up in search.',
  'characters.featuredLede':
    'The Straw Hat crew and the other key characters of the story.',
  'character.chronicleLede':
    'What happens to them up to your bookmark, latest first. Each part starts at the episode where it takes place.',
  'credits.coverage':
    'This list covers the bounded review recorded on 20 October 2026 and the summary replacement reviewed on 22 October 2026. Other historical text, translations and illustrations remain unreviewed or unresolved. These references do not certify the rights in every entry.',
  'credits.otherTerms':
    'No general open-content license was established for AnimeFillerList or the official episode synopsis. Classification facts and citations do not grant permission to copy prose, images or an entire compilation. Official titles and One Piece material are not offered as project-owned content.',
  'credits.source.wiki-en':
    'English One Piece Wiki contributors: source revision',
  'credits.source.wiki-it':
    'Italian One Piece Wiki contributors: source revision',
  'credits.wikiEn': 'English One Piece Wiki',
  'credits.wikiIt': 'Italian One Piece Wiki',
  'credits.wikiTerms':
    'The English and Italian One Piece Wikis declare CC BY-SA 3.0 Unported for community text by default. Exceptions, imported material and images can have different terms. Fandom permits author attribution through links to the contributed articles.',
  'faq.animeA':
    'Both. You can count by anime episode, by season and episode, or by manga chapter. Every entry has an episode number and a chapter number. When the exact point is uncertain, the later one is used, so an entry is more likely to open late than early.',
  'faq.animeQ': 'Anime or manga?',
  'faq.bookmarkA':
    'In a cookie on this device, and, if you connect other devices under “More devices?”, in a record they share. The server reads it before it builds the page, so entries past your bookmark are not in the page you receive. Without a bookmark, this page carries the first four sagas for the dial and nothing past it. There is no account and no tracking.',
  'legal.credits':
    'One Piece was created by Eiichiro Oda. Anime credit: © Eiichiro Oda/Shueisha, Toei Animation.',
  'onboarding.lede':
    'Move the dial through the first four sagas. Entries up to that point open, and the ones after it stay under fog. Once you set your bookmark, every page of the wiki works this way.',
  'onboarding.places': 'Places and ships',
  'onboarding.tailTitle': 'After the first four sagas',
  'places.count':
    '{count} places, in the order the crew reaches them. Each one opens at the episode where it first appears.',
  'places.pageDescription':
    'One Piece places in the order the crew reaches them, each hidden until the episode where it first appears.',
  'site.description':
    'A One Piece wiki that hides every character, arc, place and devil fruit you have not reached yet. Set the episode or chapter you are on and read up to there.',

  'credits.source.official': 'ONE PIECE.com: official episode synopsis',
  'credits.fillerList': 'AnimeFillerList: classification reference',
  'credits.scope.filler': 'Release title and summary in the reviewed sample',
  'places.sea': 'Sea',
  'places.allSeas': 'All seas',
  'form.train': 'Sea train',

  'nav.fruits': 'Fruits',
  'nav.ranks': 'Ranks',

  'home.filler.title': 'Watch out for filler',
  'home.filler.link': 'See all filler',

  'footer.filler': 'Watching the anime?',
  'footer.fillerLink': 'See which episodes are filler',

  'dialog.filler': 'Filler',

  'character.ranks': 'Ranks',
  'character.devilFruit': 'Devil fruit',
  'character.bounty': 'Bounty',
  'character.bountyValue': '{amount} Berry',

  'ship.foggedName': 'A ship under fog',
  'ship.foggedTitle': 'A ship under fog | {series} | Zero Spoiler',
  'ship.foggedDescription.episode':
    'A One Piece ship, under fog until episode {threshold}. Set your bookmark to read about it.',
  'ship.foggedDescription.season':
    'A One Piece ship, under fog until {threshold}. Set your bookmark to read about it.',
  'ship.foggedDescription.chapter':
    'A One Piece ship, under fog until chapter {threshold}. Set your bookmark to read about it.',
  'ship.foggedDescription.film':
    'A One Piece ship, under fog until film {threshold}. Set your bookmark to read about it.',
  'ship.foggedDescription.book':
    'A One Piece ship, under fog until book {book}, chapter {chapter}. Set your bookmark to read about it.',
  'ship.drawingsLede':
    'Every drawing of this ship up to your bookmark, oldest first.',

  'filler.title': 'Filler episodes',
  'filler.count':
    '{episodes} episodes that are filler in whole or in part, and {unnumbered} films and specials. Each one opens at the episode where it airs.',
  'filler.pageTitle': 'Filler episodes | {series} | Zero Spoiler',
  'filler.pageDescription':
    'Which One Piece episodes are filler, mixed or recaps, the runs you can skip, and where the films and specials fit.',
  'filler.stripTitle': 'The whole series',
  'filler.stripLede': 'Every episode from 1 to {aired}, a hundred to a row.',
  'filler.stripLabel':
    'Episodes 1 to {aired}: {filler} filler, {mixed} mixed and {recap} recaps.',
  'filler.legendCanon': 'Canon',
  'filler.legendHere': 'Your bookmark',
  'filler.kind.filler': 'Filler',
  'filler.kind.mixed': 'Mixed',
  'filler.kind.recap': 'Recap',
  'filler.kind.film': 'Film',
  'filler.kind.special': 'Special',
  'filler.skipTitle': 'What you can skip',
  'filler.skipLede':
    'Pure filler and recaps, in runs. A mixed episode breaks a run, because skipping it loses part of the story.',
  'filler.skipCount': '{count} episodes',
  'filler.skipCountOne': '1 episode',
  'filler.episode': 'EP {value}',
  'filler.episodes': 'EP {first}–{last}',
  'filler.after': 'After {value}',
  'filler.catalogueTitle': 'Episode by episode',
  'filler.catalogueLede':
    'Grouped by the arc they air in. The entries after your bookmark are under fog.',
  'filler.countdown.next': 'The next filler is {count} episodes away.',
  'filler.countdown.nextOne': 'The next episode is filler.',
  'filler.countdown.inRun':
    'You are in a filler run. The canon picks up again at {resume}, {count} episodes away.',
  'filler.countdown.inRunOne':
    'You are in a filler run. The canon picks up again with the next episode.',
  'filler.countdown.none':
    'There is no filler ahead, up to episode {aired}, the last one aired.',
  'filler.countdown.span': 'Next run to skip: {span}.',
  'filler.countdown.label': 'Your episode and the five after it',
  'filler.countdown.here': 'your bookmark',
  'filler.cell.here': 'Now',
  'filler.cell.filler': 'Filler',
  'filler.cell.mixed': 'Mixed',
  'filler.cell.recap': 'Recap',
  'filler.cell.film': 'Film',
  'filler.cell.special': 'Special',
  'filler.entries': '{count} entries',
  'filler.entriesOne': '1 entry',

  'ships.title': 'Ships',
  'ships.builder': 'Designed by',
  'ships.launched': 'Received at',
  'ships.fate': 'Fate',
  'ships.ports': 'Places she reaches',

  'fruits.title': 'Devil fruits',
  'fruits.count':
    '{count} devil fruits, grouped by type and listed in the order the story names them. Fruits under fog do not show up in search.',
  'fruits.countSaga':
    '{count} devil fruits, grouped by saga and listed in the order the story names them. Fruits under fog do not show up in search.',
  'fruits.countFaction':
    '{count} devil fruits, grouped by the faction of the characters who ate them, as of your bookmark. A fruit appears under each of their factions. Fruits under fog do not show up in search.',
  'fruits.pageTitle': 'Devil fruits | {series} | Zero Spoiler',
  'fruits.pageDescription':
    'One Piece devil fruits, each hidden until the episode where it is first named.',
  'ranks.title': 'Ranks of the world',
  'ranks.lede':
    'The ranks of each group you have reached, and who holds them at your bookmark.',
  'ranks.pageTitle': 'Ranks of the world | {series} | Zero Spoiler',
  'ranks.pageDescription':
    'Who holds each rank in the One Piece world, each holder hidden until the chapter or episode that names them.',
  'ranks.none': 'Nothing on this page is open at your bookmark.',
  'ranks.vacant': 'Vacant',
  'ranks.unknown': 'Under fog',
  'ranks.ended': 'This group has been dissolved.',
  'ranks.fogged': 'Other groups under fog',
  'ranks.allFogged': 'Every group you have reached is under fog.',
  'fruits.searchLabel': 'Search devil fruits',
  'fruits.searchClear': 'Clear search',
  'fruits.searchPlaceholder': 'Gum-Gum, Luffy',
  'fruits.controls': 'Filters',
  'fruits.searchOpen': 'Search',
  'fruits.view.legend': 'Group by',
  'fruits.view.type': 'Type',
  'fruits.view.saga': 'Saga',
  'fruits.view.faction': 'Faction',
  'fruits.form.legend': 'Fruit type',
  'fruits.form.all': 'All',
  'fruits.shown': 'Showing {count} of {total} open fruits',
  'fruits.noMatch': 'No open fruit matches “{query}”.',
  'fruits.plate': 'Group {index}',
  'fruits.bandCount': '{count} fruits',
  'fruits.bandCountOne': '1 fruit',
  'fruits.lede.paramecia': 'Fruits that give the user a specific power.',
  'fruits.lede.zoan': 'Fruits that let the user turn into an animal.',
  'fruits.lede.logia': 'Fruits that let the user become an element.',
  'fruits.foggedTitle': '{count} under fog',
  'fruits.foggedTitleOne': '1 under fog',
  'fruits.foggedHint':
    'Their names are hidden, so search does not find them. Move your bookmark forward to see them.',
  'fruits.foggedHintUnset':
    'Their names are hidden, so search does not find them. Set your bookmark to see them.',
  'fruits.allOpen': 'Nothing of this type is under fog.',
  'fruits.albumFailed': 'The devil fruits could not be loaded.',
  'fruits.albumRetry': 'Try again',
  'fruits.marquee': '{saga}: {count} fruits so far',
  'fruits.marqueeOne': '{saga}: 1 fruit so far',
  'fruits.marqueeNone': 'No new fruit in this saga yet.',
  'fruits.marqueeLink': 'See the whole saga',
  'fruits.later': '{count} fruits from later sagas, under fog',
  'fruits.laterOne': '1 fruit from a later saga, under fog',
  'fruits.laterAllOpen': 'Nothing from a later saga is under fog here.',
  'fruits.noFaction': 'No faction yet',
  'fruits.noneFogged': 'Nothing is under fog here.',
  'fruits.lastFruit.episode':
    'The last one was the {name}, episode {threshold}.',
  'fruits.lastFruit.season': 'The last one was the {name}, {threshold}.',
  'fruits.lastFruit.chapter':
    'The last one was the {name}, chapter {threshold}.',
  'fruits.lastFruit.film': 'The last one was the {name}, film {threshold}.',
  'fruits.lastFruit.book':
    'The last one was the {name}, book {book}, chapter {chapter}.',
  'fruits.moreEaters': 'and {count} more characters who ate it',
  'fruits.moreEatersOne': 'and 1 more character who ate it',

  'fruit.opensAt.episode': 'First named in episode {threshold}',
  'fruit.opensAt.season': 'First named in {threshold}',
  'fruit.opensAt.chapter': 'First named in chapter {threshold}',
  'fruit.opensAt.film': 'First named in film {threshold}',
  'fruit.opensAt.book': 'First named in book {book}, chapter {chapter}',
  'fruit.foggedName': 'A fruit under fog',
  'fruit.foggedTitle': 'A fruit under fog | {series} | Zero Spoiler',
  'fruit.foggedDescription.episode':
    'A One Piece devil fruit first named in episode {threshold}. Set your bookmark to read this page.',
  'fruit.foggedDescription.season':
    'A One Piece devil fruit first named in {threshold}. Set your bookmark to read this page.',
  'fruit.foggedDescription.chapter':
    'A One Piece devil fruit first named in chapter {threshold}. Set your bookmark to read this page.',
  'fruit.foggedDescription.film':
    'A One Piece devil fruit first named in film {threshold}. Set your bookmark to read this page.',
  'fruit.foggedDescription.book':
    'A One Piece devil fruit first named in book {book}, chapter {chapter}. Set your bookmark to read this page.',
  'fruit.pageTitle': '{name} | {series} | Zero Spoiler',
  'fruit.back': 'All devil fruits',
  'fruit.form': 'Type',
  'fruit.eatersTitle': 'Who ate it',
  'fruit.eatersLede':
    'Characters who ate this fruit. Each one stays under fog until you reach them.',
  'fruit.eatersLoading': 'Loading characters…',
  'fruit.eatersNone': 'No character in the wiki has eaten it yet.',
  'fruit.siblingsTitle': 'Other fruits of this type',
  'fruit.siblingsLede':
    'The fruits of the same type named closest to this one.',
  'fruit.siblingsLoading': 'Loading fruits…',
  'fruit.siblingsNone': 'No other fruit of this type yet.',
  'fruit.looks': 'Drawings of this fruit',
  'fruit.look.power': 'Power',
  'fruit.look.real': 'Real fruit',
  'fruit.look.awakening': 'Awakening',
  'fruit.historyTitle': 'History',
  'fruit.historyLede': 'What happens to this fruit, up to your bookmark.',
  'fruit.history.named': 'First named in the {saga}',
  'fruit.history.eaten': '{name} eats it',
  'fruit.history.deceased': '{name} dies',
  'fruit.history.presumed-dead': '{name} is presumed dead',
  'fruit.sagaTitle': 'Other fruits of this saga',
  'fruit.sagaLede':
    'The open fruits first named in the same saga, closest to this one.',
  'fruit.notFoundTitle': 'Fruit not found',
  'fruit.notFoundBody':
    'There is no fruit at this address. The devil fruits page lists all of them.',

  'fruitForm.paramecia': 'Paramecia',
  'fruitForm.zoan': 'Zoan',
  'fruitForm.logia': 'Logia',

  'kind.ship': 'Ship',
  'kind.fruit': 'Devil fruit',
} as const satisfies OwnCopy
