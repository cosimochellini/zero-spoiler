// The titles `./verify-chapters.thrones.mjs` alone reads.

/**
 * Other titles A Wiki of Ice and Fire's chapter pages link a page by, by the
 * page's title: the wiki's redirects, which the Firecrawl cache cannot ask
 * for, so each is added here when a chapter page shows it.
 * @type {Record<string, string[]>}
 */
export const BOOK_ALIASES = {
  // His name before his legitimisation, linked from Bran II of A Clash of
  // Kings (chapter 90) on.
  'Ramsay Bolton': ['Ramsay Snow'],
  // Jon V of A Clash of Kings links `Lord_of_Bones` (chapter 117).
  'Rattleshirt': ['Lord of Bones'],
  // His epithet, linked from chapter 289.
  'Jon Umber': ['Greatjon Umber'],
  // Linked so from chapter 99; A Game of Thrones links `Hugh`.
  'Hugh': ['Hugh of the Vale'],
  // Arya I of A Clash of Kings lists `Lommy` (chapter 75), a redirect.
  'Lommy Greenhands': ['Lommy'],
  // Catelyn X of A Game of Thrones (chapter 64) is set in the wood: its
  // infobox names the place, which this does not read, and its Events list
  // links the battle fought there.
  'the Whispering Wood': ['Battle in the Whispering Wood'],
}

/**
 * A Game of Thrones record's page on the Game of Thrones Wiki where its
 * English name is another page: a namesake's, or one that redirects to one.
 * @type {Record<string, string>}
 */
export const SHOW_TITLES = {
  'nymeria': 'Nymeria (direwolf)',
  // `Aggo` is a disambiguation page; this is Daenerys's bloodrider.
  'aggo': 'Aggo (The North Remembers)',
  'viserys-targaryen': 'Viserys Targaryen (son of Aerys II)',
  'asha-greyjoy': 'Yara Greyjoy',
  'ramsay-snow': 'Ramsay Bolton',
  'qhorin-halfhand': 'Qhorin',
  // #1639: the show renamed the Yunkish envoy.
  'grazdan-mo-eraz': 'Razdal mo Eraz',
  // #1635: the wiki titles her by her married name.
  'roslin-frey': 'Roslin Tully',
  // #1668: `The Wall`, `The Red Keep` and `The Citadel` are the pages of
  // Histories & Lore shorts, `Eastwatch` an episode's.
  'the-wall': 'Wall',
  'red-keep': 'Red Keep',
  'the-citadel': 'Citadel',
  'eastwatch': 'Eastwatch-by-the-Sea',
  // No page of its own: the guild's page dates its first scene, Tyrion's
  // visit to Hallyne at the guildhall.
  'guildhall-of-the-alchemists': "Alchemists' Guild",
  // #1752: the giant's page is his full name. `Three-Eyed Raven` is the
  // wiki's page for the title, first cited in season 6; the man Bran meets
  // in "The Children" has the page of the name both media give him only
  // later, past the stage.
  'mag-the-mighty': 'Mag Mar Tun Doh Weg',
  'three-eyed-crow': 'Brynden Rivers',
  // #1846: the wiki titles her by her married name.
  'walda-frey': 'Walda Bolton',
  // #1838: `The House of Black and White` is the episode's page.
  'house-of-black-and-white': 'House of Black and White',
}
