/**
 * Per series: a bookmark in the middle of the story, so a page shows revealed
 * and fogged content together, and the record of each kind to open, which has
 * to be open at that bookmark. `indexes` are its kinds with one page and no
 * record, and `pages` further pages to scan with the bookmark, such as a
 * region's page, which the sitemap lists under the places. The sitemap has
 * to list every kind named here, so a page type that leaves it fails the
 * gate; add a kind here when a series gains one. A series
 * or a kind that is not listed is still scanned, the series with no bookmark
 * and the kind on its first record in the sitemap, and the gate says so.
 */
export const SAMPLES = {
  'one-piece': {
    ep: 800,
    characters: 'monkey-d-luffy',
    places: 'water-seven',
    fruits: 'gum-gum-fruit',
    // Open at ep 800 with every band and the stories (#2000).
    arcs: 'enies-lobby-arc',
    // Open from ep 772, with a long list of members (#2008).
    factions: 'ninja-pirate-mink-samurai-alliance',
    indexes: ['filler', 'ranks'],
    // Open at ep 800 with nobody to list (#2008).
    pages: ['factions/five-elders'],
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
  'game-of-thrones': {
    ep: 35,
    characters: 'jon-snow',
    places: 'winterfell',
    // Open at ep 35, the whole season with its bands and stories (#2002).
    arcs: 'season-3',
    // A region's page (#1921), open at the bookmark. The sitemap lists the
    // regions open with no bookmark (#1933), but not as a kind of its own.
    pages: ['places/regions/the-north'],
  },
}
