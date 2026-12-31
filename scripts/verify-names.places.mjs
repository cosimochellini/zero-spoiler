// The places' rows of `./verify-names.tables.mjs`, which spreads them: kept
// apart for the file-length cap (#1244).

import { HARRY_POTTER_NAMES_KEPT } from './verify-names.harry-potter.mjs'

/** Italian Wikipedia's list of Hunter x Hunter's places. */
const GEOGRAPHY = 'Geografia di Hunter × Hunter'

/** Italian Wikipedia's list of the saga's places. */
const PLACES = 'Luoghi delle Cronache del ghiaccio e del fuoco'

/**
 * Places whose Italian page the English page does not link, or links
 * wrongly, by series; see `ITALIAN_TITLES`.
 * @type {Record<string, Record<string, string>>}
 */
export const PLACE_ITALIAN_TITLES = {
  'one-piece': {
    // The English page links no Italian page, or a missing one.
    'orange-town': 'Orange',
    'fish-man-district': 'Quartiere degli uomini-pesce',
    // The English page links the castle, not the island.
    'whole-cake-island': 'Whole Cake Island',
    // Sections of the island or country they belong to.
    'whisky-peak': 'Cactus#Whisky Peak',
    'upper-yard': 'Skypiea#Luoghi di Upper Yard',
    'angel-island': 'Skypiea#Luoghi di Angel Island',
    'flower-capital': 'Paese di Wa#Capitale fiorita',
  },
  'hunter-x-hunter': {
    'whale-island': `${GEOGRAPHY}#Isola Balena`,
    'dolle-harbor': `${GEOGRAPHY}#Porto di Doré`,
    'zaban-city': `${GEOGRAPHY}#Città di Zapan`,
    'republic-of-padokea': `${GEOGRAPHY}#Repubblica di Padokia`,
    'kukuroo-mountain': `${GEOGRAPHY}#Monte Kucruu`,
    'heavens-arena': `${GEOGRAPHY}#Arena Celeste`,
    'yorknew-city': `${GEOGRAPHY}#York Shin City`,
    'meteor-city': `${GEOGRAPHY}#Città delle Stelle Cadenti`,
    'republic-of-east-gorteau': `${GEOGRAPHY}#Repubblica del Golt Orientale`,
    'dark-continent': `${GEOGRAPHY}#Continente Oscuro`,
    'kakin-empire': `${GEOGRAPHY}#Cakin`,
  },
  'game-of-thrones': {
    'haunted-forest': `${PLACES}#Foresta Stregata`,
    'winterfell': `${PLACES}#Grande Inverno`,
    'pentos': `${PLACES}#Pentos`,
    'kings-landing': `${PLACES}#Approdo del Re`,
    'the-wall': `${PLACES}#La Barriera`,
    'castle-black': "Guardiani della notte#Castello Nero (''Castle Black'')",
    'dothraki-sea': `${PLACES}#Mare Dothraki`,
    'red-keep': `${PLACES}#La Fortezza Rossa`,
    'vaes-dothrak': `${PLACES}#Vaes Dothrak`,
    'the-eyrie': `${PLACES}#Nido dell'Aquila`,
    'the-twins': `${PLACES}#Le Torri Gemelle`,
    'great-sept-of-baelor': `${PLACES}#Il Grande Tempio di Baelor`,
    'riverrun': `${PLACES}#Delta delle Acque`,
    'moles-town': `${PLACES}#Città della Talpa`,
    'moat-cailin': `${PLACES}#Moat Cailin`,
    'bear-island': `${PLACES}#Isola dell'Orso`,
    'pyke': `${PLACES}#Pyke`,
    'white-harbor': `${PLACES}#Porto Bianco`,
    'casterly-rock': `${PLACES}#Castel Granito`,
    'lannisport': `${PLACES}#Lannisport`,
    'harrenhal': `${PLACES}#Harrenhal`,
    'braavos': `${PLACES}#Braavos`,
    'lys': `${PLACES}#Lys`,
    'qohor': `${PLACES}#Qohor`,
    'myr': `${PLACES}#Myr`,
    'tyrosh': `${PLACES}#Tyrosh`,
    'volantis': `${PLACES}#Volantis`,
    'valyria': `${PLACES}#Valyria`,
    'asshai': `${PLACES}#Asshai`,
    'narrow-sea': `${PLACES}#Mare Stretto`,
    'the-citadel': `${PLACES}#La Cittadella`,
    'dragonstone': `${PLACES}#Roccia del Drago`,
    'the-arbor': `${PLACES}#Arbor`,
    'mountains-of-the-moon': `${PLACES}#Montagne della Luna`,
    'red-waste': `${PLACES}#Desolazione Rossa`,
    'storms-end': `${PLACES}#Capo Tempesta`,
    'guildhall-of-the-alchemists': `${PLACES}#Il Palazzo dell'Ordine degli Alchimisti`,
    'fist-of-the-first-men': `${PLACES}#Pugno dei Primi Uomini`,
    'blackwater-bay': `${PLACES}#Baia delle Acque Nere`,
    'torrhens-square': `${PLACES}#Piazza di Torrhen`,
    'dreadfort': `${PLACES}#Forte Terrore`,
    'flea-bottom': `${PLACES}#Il Fondo delle Pulci`,
    'highgarden': `${PLACES}#Alto Giardino`,
    'tarth': `${PLACES}#Tarth`,
    'lorath': `${PLACES}#Lorath`,
    'summer-isles': `${PLACES}#Isole dell'Estate`,
    'oldtown': `${PLACES}#Vecchia Città`,
    'astapor': `${PLACES}#Astapor`,
    'yunkai': `${PLACES}#Yunkai`,
    'meereen': `${PLACES}#Meereen`,
    'karhold': `${PLACES}#Karhold`,
    'last-hearth': `${PLACES}#Ultimo Focolare`,
    // The fourth stage's places (#1743).
    'sunspear': `${PLACES}#Lancia del Sole`,
    // #1838: the fifth stage's places.
    'hardhome': `${PLACES}#Aspra Dimora`,
    'rhoyne': `${PLACES}#Rhoyne`,
    // #1941: the sixth stage's places.
    'chroyane': `${PLACES}#Chroyane`,
    // #2551: the seventh stage's places.
    'dragonpit': `${PLACES}#La Fossa del Drago`,
  },
}

/**
 * Place names kept after a hand check found no Italian page or section to
 * read them from; see `NAMES_KEPT`.
 * @type {Record<string, string>}
 */
export const PLACE_NAMES_KEPT = {
  ...HARRY_POTTER_NAMES_KEPT,
  // Hunter x Hunter. No section of their own in the Italian
  // geography page; dub unviewed (#1021).
  'doli-city': 'Doli City',
  'pata-city': 'Pata City',
  'tri-orb-hotel': 'Tri-Orb Hotel',
  // Game of Thrones. Italian Wikipedia's places page names Eastwatch and the
  // Neck in its prose (under La Barriera and Westeros), not in a section.
  'eastwatch': 'Forte Orientale',
  'the-neck': 'Incollatura',
  // The Trident, its Red Fork and the Tumblestone are named in the prose of
  // the page's Riverlands sections. The Fingers, the Golden Tooth and the Gods
  // Eye are not on the page: the books' Italian forms, the dub's unconfirmed
  // (owner, #1249).
  'the-trident': 'Tridente',
  'red-fork': 'Forca Rossa',
  'tumblestone': 'Tumblestone',
  'the-fingers': 'Dita',
  'golden-tooth': 'Dente d’Oro',
  'gods-eye': 'Occhio degli Dei',
  // Named in the page's text, with no section of their own.
  'qarth': 'Qarth',
  'mother-of-mountains': 'Madre di tutte le Montagne',
  // Horn Hill is not on the page: the books' Italian form, the dub's
  // unconfirmed (owner, #1249).
  'horn-hill': 'Collina del Corno',
  // Named in the page's text, with no section of their own.
  'green-fork': 'Forca Verde',
  'western-market': 'Mercato Occidentale',
  'womb-of-the-world': 'Grembo del Mondo',
  // Not on the places page: the Street of Steel is "strada dell'Acciaio" in
  // Italian Wikipedia's character and House Baratheon pages. The Street of the
  // Sisters is not named there; it takes the same "Strada" the page gives every
  // named road (owner, #1252).
  'street-of-steel': 'Strada dell’Acciaio',
  'street-of-the-sisters': 'Strada delle Sorelle',
  // The books' Italian form, the dub's unconfirmed (owner, #1252).
  // Named as "Porte della Luna" in the prose of Italian Wikipedia's pages on
  // the characters and on House Arryn, not on the places page.
  'gates-of-the-moon': 'Porte della Luna',
  'whispering-wood': 'Bosco dei Sussurri',
  // One Piece: the Italian wiki's Erbaf page (revision 372881) names the
  // kingdom and the level in its prose, not in a section.
  'warland': 'Warland',
  'sun-world': 'Regno del Sole',
  // Hunter x Hunter. Italian Wikipedia names the Greed Island capital only
  // inside the Greed Island paragraph of `Geografia di Hunter × Hunter`
  // (revision 153230604), and List's entry in `Personaggi di Hunter × Hunter`
  // says the same (#1233).
  'limeiro': 'Riimeilo',
  // Italian Wikipedia names these only in prose (2026-11-13): Super's
  // entry and the Kakin entries of `Personaggi di Hunter × Hunter`, Rippo's
  // and Ging's entries of `Associazione Hunter`, and the York Shin City,
  // Federazione di Mitene and Repubblica del Golt Orientale sections of
  // `Geografia di Hunter × Hunter`.
  'zevil-island': 'Isola di Zebir',
  'trick-tower': 'Torre di Lotta',
  'southernpiece-auction-house': 'Sazan Piece',
  'republic-of-rokario': 'Repubblica di Rokario',
  'peijin': 'Peijin',
  'world-tree': 'Albero del Mondo',
  'black-whale': 'Black Whale',
  // Named so in the 2011 dub's title of episode 79, "Le ombre della NGL".
  'ngl': 'NGL',
  // Italian chapter titles and summaries of `Capitoli di Hunter × Hunter`.
  'antokiba': 'Antokiba',
  'masadora': 'Masadora',
  'soufrabi': 'Soufrabi',
  'aiai': 'Aiai',
  // No Italian page names them; dub unviewed. The palace's name joins the
  // chapter summaries' "palazzo reale" to Geografia's "Golt Orientale".
  'royal-palace-of-east-gorteau': 'Palazzo reale del Golt Orientale',
  'd2-manufacturing-plant': 'Fabbrica di D²',
  'chimera-ant-nest': 'Nido delle formichimere',
  'milsy-wetlands': 'Palude di Numere',
  'visca-forest-preserve': 'Riserva forestale di Visca',
  'split-mountain': 'Monte Spaccato',
  'hotel-beitacle': 'Hotel Beitacle',
  'lingon-airport': 'Aeroporto di Lingon',
  'cemetery-building': 'Cemetery Building',
  'shiso-tree': 'Albero Shiso',
  'dorias': 'Dorias',
  'mandai-city': 'Mandai City',
  'luonton-city': 'Luonton',
  'parasta-airport': 'Aeroporto di Parasta',
  'swardani-city': 'Swardani',
  'all-faiths-church': 'All-Faiths Church',
  'uga-forest': 'Uga Forest',
  // Game of Thrones: Italian Wikipedia names these only in prose or in a
  // bullet (`Luoghi delle Cronache del ghiaccio e del fuoco`, the Houses'
  // and characters' pages); `accampamento Lannister` is no proper name.
  'inn-at-the-crossroads': 'Locanda all’Incrocio',
  'darry': 'Darry',
  'lannister-camp': 'Accampamento Lannister',
  'lhazar': 'Lhazar',
  'wolfswood': 'Foresta del Lupo',
  'kingswood': 'Bosco del Re',
  'bloody-gate': 'Porta Insanguinata',
  // No Italian Wikipedia mention: the Italian Game of Thrones Wiki's page
  // "Città dell'Inverno" (revision 56441).
  'winter-town': 'Città dell’Inverno',
  // The second stage's visited places (#1469) with no section of their own:
  // Craster's Keep is "la fortezza di Craster" in Italian Wikipedia's season
  // 3 and 4 episode lists; the Skirling Pass is "Passo Skirling" in its Lo
  // scontro dei re page; Vaes Tolorro and the House of the Undying ("Casa
  // degli Eterni") are in its Jorah Mormont and Daenerys Targaryen pages;
  // Lordsport, the Stony Shore, Bitterbridge and Oxcross are the Italian Game
  // of Thrones Wiki's pages. The same wiki keeps Whitetree in English (its
  // Albero-Diga, Bedwyck and Craster pages, #1618). The Garden of Bones is
  // assumed, the dub's or the books' form unconfirmed.
  'crasters-keep': 'Fortezza di Craster',
  'skirling-pass': 'Passo Skirling',
  'vaes-tolorro': 'Vaes Tolorro',
  'house-of-the-undying': 'Casa degli Eterni',
  'lordsport': 'Lordsport',
  'stony-shore': 'Costa Pietrosa',
  'bitterbridge': 'Ponte Amaro',
  'oxcross': 'Oxcross',
  'whitetree': 'Whitetree',
  'garden-of-bones': 'Giardino delle Ossa',
  // The second stage's named-only places (#1476) with no section of their
  // own: Deepwood Motte, Seagard and Ashemark are the Italian Game of Thrones
  // Wiki's pages, and the Crag is "Crag" in its Casa Westerling page.
  'deepwood-motte': 'Deepwood Motte',
  'seagard': 'Seagard',
  'ashemark': 'Ashemark',
  'the-crag': 'Crag',
  // The third stage's places (#1630) with no section of their own: the
  // Shadow Tower, the Bay of Seals and the Milkwater (Fiumelatte) are named
  // in the prose of Italian Wikipedia's places page; the rest are the Italian
  // Game of Thrones Wiki's pages, Maidenpool and Mummer's Ford kept in
  // English there. The hollow hill is assumed: no Italian page names it.
  'shadow-tower': 'Torre delle Ombre',
  'bay-of-seals': 'Baia delle Foche',
  'milkwater': 'Fiumelatte',
  'nightfort': 'Forte della Notte',
  'inn-of-the-kneeling-man': 'Locanda dell’Uomo in Ginocchio',
  'maidenpool': 'Maidenpool',
  'high-heart': 'Cuore Alto',
  'acorn-hall': 'Sala delle Ghiande',
  'stoney-sept': 'Tempio di Pietra',
  'hollow-hill': 'la collina cava',
  'queenscrown': 'Corona della Regina',
  'oldstones': 'Vecchie Pietre',
  'lord-harroways-town': 'Città di Lord Harroway',
  'mummers-ford': 'Mummer’s Ford',
  'castamere': 'Castamere',
  // The fourth stage's places (#1743) with no section of their own: Naath is
  // the Italian Game of Thrones Wiki's page ("Isola di Naath" in Italian
  // Wikipedia's prose), Barrowton is its "Città delle Tombe", and the
  // Saltpans are assumed: no Italian page names them.
  'naath': 'Naath',
  'barrowton': 'Città delle Tombe',
  'saltpans': 'Saltpans',
  // #1838: the fifth stage's places with no section of their own: each is
  // the Italian Game of Thrones Wiki's page (Castel Stokeworth its
  // Stokeworth page's "detto anche", Shandystone its Arianne Martell page),
  // the Greenblood Italian Wikipedia's Personaggi page (its Dalt entry).
  // All are kept by owner ruling (#2111: 2026-12-16, and 2026-12-25 for Castel
  // Stokeworth, Hammerhorn, Sussurri and Isola Silenziosa), not checked
  // against a printed Mondadori edition.
  'house-of-black-and-white': 'Casa del Bianco e del Nero',
  'water-gardens': 'Giardini dell’Acqua',
  'castle-stokeworth': 'Castel Stokeworth',
  'pebbleton': 'Pebbleton',
  'hammerhorn': 'Hammerhorn',
  'old-wyk': 'Vecchia Wyk',
  'ten-towers': 'Dieci Torri',
  'duskendale': 'Duskendale',
  'the-whispers': 'Sussurri',
  'shandystone': 'Shandystone',
  'greenblood': 'Sangue Verde',
  'hayford': 'Hayford',
  'shield-islands': 'Isole Scudo',
  'quiet-isle': 'Isola Silenziosa',
  // #1838: Sow's Horn is the Italian Game of Thrones Wiki's Casa Hogg page's
  // form.
  'sows-horn': 'Corno di Scrofa',
  // #1941: the sixth stage's places with no section of their own, each the
  // Italian Game of Thrones Wiki's page (Sisterton its Scudo di Sisterton
  // page, Selhorys its Qavo Nogarys page, the Isle of Cedars its Ghozai
  // page). All are kept by owner ruling (#2111: 2026-12-16, and 2026-12-25 for
  // Raventree Hall and Posatoio del Grifone), not checked against a printed
  // Mondadori edition.
  'ghoyan-drohe': 'Ghoyan Drohe',
  'sisterton': 'Sisterton',
  'selhorys': 'Selhorys',
  'volon-therys': 'Volon Therys',
  'raventree-hall': 'Raventree Hall',
  'pennytree': 'Pennytree',
  'isle-of-cedars': 'Isola dei Cedri',
  'griffins-roost': 'Posatoio del Grifone',
}
