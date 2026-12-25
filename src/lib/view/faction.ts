/**
 * Who a character stands with, as a group the pages can sort by: the closed
 * vocabulary behind the prose of an affiliation entry, which says the same
 * thing in its own words, and the id of a body of power (`PowerBody`). The
 * labels live on the server (`~/i18n/dictionaries/one-piece/factions`) and
 * reach a page with the fruit album's groups and the power page's bodies only.
 *
 * A group has an id when the story names it and a filed character belongs to
 * it, or when it is a body of power. A fruit eater in none of them is
 * `independent`, which never sits next to another id: a crew not filed, a
 * former member, a prisoner, a vague line. A tag is never more specific than
 * the prose of its entry: Teach's "Former Warlord" is `independent`, even though
 * the reader knows his crew.
 */
export type Faction =
  | 'alabasta-kingdom'
  | 'alabasta-rebel-army'
  | 'alvida-pirates'
  | 'arlong-pirates'
  | 'baroque-works'
  | 'beasts-pirates'
  | 'bellamy-pirates'
  | 'big-mom-pirates'
  | 'black-cat-pirates'
  | 'black-drum-kingdom'
  | 'blackbeard-pirates'
  | 'bliking-pirates'
  | 'buggy-pirates'
  | 'buggys-delivery'
  | 'cp0'
  | 'cp9'
  | 'cross-guild'
  | 'donquixote-pirates'
  | 'drum-kingdom'
  | 'emperors'
  | 'five-elders'
  | 'foxy-pirates'
  | 'franky-family'
  | 'galley-la'
  | 'giant-warrior-pirates'
  | 'gods-army'
  | 'independent'
  | 'knights-of-god'
  | 'kozuki-family'
  | 'krieg-pirates'
  | 'kuja-pirates'
  | 'kurozumi-family'
  | 'marines'
  | 'masira-pirates'
  | 'nefertari-family'
  | 'nine-red-scabbards'
  | 'ninja-pirate-mink-samurai-alliance'
  | 'punk-hazard-laboratory'
  | 'red-hair-pirates'
  | 'revolutionary-army'
  | 'roger-pirates'
  | 'rolling-pirates'
  | 'rumbar-pirates'
  | 'saruyama-alliance'
  | 'scholars-of-ohara'
  | 'shandia'
  | 'shoujou-pirates'
  | 'straw-hat-grand-fleet'
  | 'straw-hat-pirates'
  | 'super-spot-billed-duck-squad'
  | 'supernovae'
  | 'sword'
  | 'thriller-bark-pirates'
  | 'thriller-bark-victims-association'
  | 'toms-workers'
  | 'tontatta'
  | 'usopp-pirates'
  | 'warlords'
  | 'white-berets'
  | 'whitebeard-pirates'
  | 'world-government'
