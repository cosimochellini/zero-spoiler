/**
 * Per series: a bookmark in the middle of the story, so a page shows revealed
 * and fogged content together, and the record of each kind to open, which has
 * to be open at that bookmark. `indexes` are its kinds with one page and no
 * record, and `pages` further pages to scan with the bookmark, such as a
 * region's page, which the sitemap lists under the places, with `?ep=N` for
 * one that needs a later bookmark. The sitemap has
 * to list every kind named here, so a page type that leaves it fails the
 * gate; add a kind here when a series gains one. A series
 * or a kind that is not listed is still scanned, the series with no bookmark
 * and the kind on its first record in the sitemap, and the gate says so.
 */
export const SAMPLES = {
  'one-piece': {
    ep: 500,
    characters: 'monkey-d-luffy',
    places: 'water-seven',
    fruits: 'gum-gum-fruit',
    // Open at ep 500 with every band and the stories (#2000).
    arcs: 'enies-lobby-arc',
    // Open at ep 500 with current and former members, and its ranks (#2008).
    factions: 'warlords',
    indexes: ['filler', 'ranks'],
    // One open at ep 500 with nobody to list, and the longest list of members,
    // named at ep 772 (#2008).
    pages: [
      'factions/five-elders',
      'factions/ninja-pirate-mink-samurai-alliance?ep=1000',
    ],
  },
  'hunter-x-hunter': {
    ep: 75,
    characters: 'gon-freecss',
    places: 'heavens-arena',
    abilities: 'battle-waltz',
    // Open at ep 75 with all three bands and the stories (#2001).
    arcs: 'yorknew-city-arc',
    // Open at ep 75 with current and former members (#2022).
    factions: 'phantom-troupe',
    indexes: ['ranks'],
    // Named at ep 136, so its page is the one under fog (#2022).
    pages: ['factions/zodiacs'],
  },
  'harry-potter': {
    // The last episode told: what the show has not told yet is under fog.
    ep: 2,
    characters: 'harry-potter',
    places: 'hogwarts',
    factions: 'slytherin',
  },
  'game-of-thrones': {
    ep: 35,
    characters: 'jon-snow',
    places: 'winterfell',
    // Open at ep 35, the whole season with its bands and stories (#2002).
    arcs: 'season-3',
    // Open at ep 35 with current and former members (#2032).
    factions: 'kingsguard',
    // Open with no body filed yet, so it says nothing is open (#2505).
    indexes: ['ranks'],
    // A region's page (#1921), open at the bookmark. The sitemap lists the
    // regions open with no bookmark (#1933), but not as a kind of its own.
    // The Iron Bank lists nobody, and the Faith Militant, named at ep 44, is
    // under fog (#2032).
    pages: [
      'places/regions/the-north',
      'factions/iron-bank',
      'factions/faith-militant',
    ],
  },
}
