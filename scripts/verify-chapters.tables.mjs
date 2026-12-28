// The page table `./verify-chapters.mjs` reads: the wiki page of a record
// whose English name is not its page. Kept apart so the script stays
// readable as each arc adds its records here.

/**
 * Records whose English name is not their wiki page, by series. A list names
 * the pages of a paired record (two fish-men filed as one), whose chapter is
 * the later of the two.
 * @type {Record<string, Record<string, string | string[]>>}
 */
export const TITLES = {
  'one-piece': {
    'artificial-dragon-dragon-fruit': 'Artificial Devil Fruit',
    'cat-cat-fruit-ancient-model-sabre-tooth-tiger':
      'Neko Neko no Mi, Model: Saber Tiger',
    'dog-dog-fruit-mythical-model-nine-tailed-fox':
      'Inu Inu no Mi, Model: Kyubi no Kitsune',
    'egghead-island': 'Egghead',
    'fish-fish-fruit-mythical-model-azure-dragon': 'Uo Uo no Mi, Model: Seiryu',
    'kinemon': "Kin'emon",
    'kiwi-and-mozu': ['Kiwi', 'Mozu'],
    'lola': 'Lola (Zombie)',
    'ninjin-piiman-and-tamanegi': ['Ninjin', 'Piiman', 'Tamanegi'],
    'oimo-and-kashi': ['Oimo', 'Kashi'],
    'rock-and-scotch': ['Rock', 'Scotch'],
    'ryuma': 'Ryuma (Zombie)',
    'sodom-and-gomorrah': ['Sodom', 'Gomorrah'],
    'tsurujo': 'Tsurujo',
    'water-seven-arc': 'Water 7 Arc',
    'wolf-elbaph': 'Wolf (Elbaph)',
    // The factions (#2006), under the wiki's own spelling.
    'alabasta-kingdom': 'Arabasta Kingdom',
    'cp0': 'CP0',
    'cp9': 'CP9',
    'emperors': 'Four Emperors',
    'kozuki-family': 'Kouzuki Family',
    // No page of its own: the island's page describes the laboratory.
    'punk-hazard-laboratory': 'Punk Hazard',
    'supernovae': 'Super Rookie',
    // The East Blue saga's (#2009): the wiki's apostrophe is straight.
    'buggys-delivery': "Buggy's Delivery",
    // The Alabasta saga's (#2010). The rebels have no page of their own:
    // their leader's dates them.
    'alabasta-rebel-army': 'Koza',
    'black-drum-kingdom': 'Evil Black Drum Kingdom',
    'super-spot-billed-duck-squad': 'Super Spot-Billed Duck Troops',
    // The Water Seven saga's (#2012). The scholars have no page of their own:
    // their professor's dates them.
    'scholars-of-ohara': 'Clou D. Clover',
    // The Thriller Bark saga's (#2013).
    'thriller-bark-victims-association': "Thriller Bark Victim's Association",
    // The Summit War saga's (#2014): the people, on a page of their own.
    'kuja-tribe': 'Kuja',
    // The Dressrosa saga's (#2016). The brothers have no page of their own: the
    // elder's dates them. The kingdom is on the island's.
    'dressrosa-kingdom': 'Dressrosa',
    'funk-brothers': 'Kelly Funk',
    // The Wano saga's (#2017).
    'hyogoro-family': 'Hyougoro Family',
    // The Egghead saga's (#2018).
    'cp8': 'CP8',
    'ssg': 'SSG',
    // The Elbaph saga's (#2019). The royal family has no page of its own: the
    // prince's dates it.
    'elbaph-royal-family': 'Loki',
    // The Whole Cake Island saga's (#2420). The Emperors of the Underworld have
    // no page of their own: the Underworld's describes them.
    'inuarashi-musketeers': 'Inuarashi Musketeer Squad',
    'sheeps-house': "Sheep's House",
    'underworld-emperors': 'Underworld',
    'whale-forest-guardians': 'Guardians',
  },
  'hunter-x-hunter': {
    'beans': 'Mamen Beans',
    'shiso-tree': 'Greed Island Starting Point',
    'world-tree': 'World Trees',
    'gittarackur': 'Illumi Zoldyck',
    'illumi': 'Illumi Zoldyck',
    'killua': 'Killua Zoldyck',
    'hisoka': 'Hisoka Morow',
    'netero': 'Isaac Netero',
    'milluki': 'Milluki Zoldyck',
    'zeno': 'Zeno Zoldyck',
    'kalluto': 'Kalluto Zoldyck',
    'machi': 'Machi Komacine',
    'shizuku': 'Shizuku Murasaki',
    'feitan': 'Feitan Portor',
    'franklin': 'Franklin Bordeau',
    'nobunaga': 'Nobunaga Hazama',
    'phinks': 'Phinks Magcub',
    'bonolenov': 'Bonolenov Ndongo',
    'chrollo': 'Chrollo Lucilfer',
    // Kakin phase 5 (#1138): filed under the name said in chapters 401–420.
    'balsamilco': 'Balsamilco Might',
    'hinrigh': 'Hinrigh Biganduffno',
    'morena': 'Morena Prudo',
    'onior': 'Onior Longbao',
    // No page of its own: the Meteor City page describes the church (#1137).
    'all-faiths-church': 'Meteor City',
    // The wiki's arc titles say more than an arc's name may, since the name
    // is shown at every bookmark (#758): the archive's names are neutral.
    'election-arc': '13th Hunter Chairman Election arc',
    'kakin-arc': 'Succession Contest arc',
  },
  // A Game of Thrones record's English name is its Game of Thrones Wiki
  // page; this is its page on A Wiki of Ice and Fire, whose chapter pages
  // `verify:chapters` reads from the Firecrawl cache (#1009), where that
  // differs, as Robin Arryn's is Robert Arryn. A leading "the" and the case
  // are matched loosely (`linkKeyOf`), so "the Wall" needs no entry.
  'game-of-thrones': {
    'nymeria': 'Nymeria (direwolf)',
    'lady-direwolf': 'Lady (direwolf)',
    'robin-arryn': 'Robert Arryn',
    'robert-baratheon': 'Robert I Baratheon',
    'aemon': 'Aemon Targaryen (son of Maekar I)',
    'greatjon-umber': 'Jon Umber',
    'smalljon-umber': 'Jon Umber (son of Jon)',
    'eastwatch': 'Eastwatch-by-the-Sea',
    'hugh-of-the-vale': 'Hugh',
    'brienne-of-tarth': 'Brienne Tarth',
    'selyse-baratheon': 'Selyse Florent',
    'dagmer': 'Dagmer Cleftjaw',
    'ramsay-snow': 'Ramsay Bolton',
    'big-walder-frey': 'Walder Frey (son of Jammos)',
    'little-walder-frey': 'Walder Frey (son of Merrett)',
    'lord-of-bones': 'Rattleshirt',
    // Barristan Selmy in disguise: the chapter pages link "Arstan" to his
    // page (Daenerys V of A Clash of Kings, chapter 137). The floor this
    // gives (chapter 9, Barristan's own first link) is nominal: it cannot
    // tell an Arstan gate filed too early, which rests on that chapter.
    'arstan-whitebeard': 'Barristan Selmy',
    'strong-belwas': 'Belwas',
    // Jinglebell; the wiki's other Aegon Frey is an outlaw, son of Aenys.
    'aegon-frey': 'Aegon Frey (son of Stevron)',
    // #1752: the giant's page is his full name; the books' crow is the
    // wiki's lower-case page.
    'mag-the-mighty': 'Mag Mar Tun Doh Weg',
    'three-eyed-crow': 'Three-eyed crow',
    // #1845: the mate's page is his full name, the novice's is
    // disambiguated.
    'xhondo': 'Xhondo Dhoru',
    'pate': 'Pate (novice)',
    // #1849: the guide's page is his house name.
    'nimble-dick': 'Dick Crabb',
  },
}

// The reviewed first-use pins. See the scene evidence in the Nen inventory.
export const ABILITY_SCENES = {
  'battle-waltz': [29, 49],
  'tornado-top': [30, 50],
  'shotgun-blues': [34, 58],
  'tiger-bite-fist': [31, 53],
  'aura-burst': [34, 59],
  'nen-stitches': [32, 55],
  'bungee-gum': [32, 54],
  'texture-surprise': [32, 54],
  'eleven-black-children': [39, 67],
  'instant-lover': [39, 68],
  'great-hiker': [40, 68],
  'dowsing-chain': [40, 68],
  'lovely-ghostwriter': [41, 71],
  'double-machine-gun': [43, 73],
  'blinky': [43, 73],
  'big-bang-impact': [44, 76],
  'chain-jail': [44, 77],
  'fun-fun-cloth': [45, 77],
  'emperor-time': [47, 83],
  'holy-chain': [47, 84],
  'judgment-chain': [47, 84],
  'skill-hunter': [51, 97],
  'indoor-fish': [51, 97],
  'dragon-head': [52, 99],
  'dragon-lance': [52, 99],
  'black-voice': [53, 98],
  'gallery-fake': [53, 100],
  'memory-bomb': [56, 112],
  'scissor-hands': [63, 137],
  'little-flower': [64, 142],
  'countdown-bomb': [64, 143],
  'rock': [65, 145],
  'paper': [65, 145],
  'fourteen-devils': [69, 161],
  'magical-esthetician': [72, 171],
  'lightning-palm': [73, 178],
  // Chimera Ant, chapters 186–222 (#2095).
  'crazy-slots': [76, 193],
  'red-arrow': [79, 190],
  'orange-arrow': [80, 190],
  'thunderbolt': [81, 191],
  'scissors': [82, 193],
  'silent-waltz': [83, 196],
  'doctor-blythe': [86, 200],
  'piano-massage': [86, 201],
  'hide-and-seek': [86, 202],
  'deep-purple': [86, 202],
  'hakoware': [90, 210],
  'hotel-rafflesia': [90, 212],
  // Chimera Ant, chapters 223–260 (#2146).
  'queen-shot': [96, 224],
  'battle-cantabile-prologue': [96, 225],
  'ripper-cyclotron': [96, 226],
  'dance-of-the-serpents-bite': [96, 226],
  'autopilot': [96, 227],
  'battle-cantabile-jupiter': [96, 227],
  'love-shower': [97, 227],
  'pain-packer': [97, 229],
  'rising-sun': [97, 229],
  'fleadom': [100, 236],
  'satellite-dragonflies': [100, 237],
  'super-eye': [100, 237],
  'living-dead-dolls': [101, 238],
  'perfect-plan': [102, 242],
  'gods-accomplice': [102, 243],
  'rental-pod': [104, 248],
  'scream': [106, 251],
  'inamura': [107, 253],
  'tornave': [107, 253],
  'big-wall': [107, 254],
  // Chimera Ant, chapters 261–318 (#2147).
  'dragon-dive': [111, 263],
  'terpsichora': [111, 264],
  'hundred-type-guanyin-bodhisattva': [111, 264],
  'smoky-jail': [113, 270],
  'spiritual-message': [113, 270],
  'missileman': [115, 276],
  'whirlwind': [119, 281],
  'speed-of-lightning': [119, 281],
  'beelzebub': [120, 284],
  'first-hand': [122, 288],
  'third-hand': [122, 290],
  'ninety-ninth-hand': [125, 291],
  'black-widow': [124, 293],
  'zero-hand': [126, 297],
  'wink-blue': [128, 301],
  // Election (#2096).
  'needle-people': [142, 328],
  'riders-high': [142, 328],
  // Kakin, chapters 340–370 (#2097): the first two shown in the Election,
  // the rest manga-only at episode 148.
  'cross-game': [138, 321],
  'priest-staff': [139, 321],
  'the-sun-and-moon': [148, 351],
  'double-face': [148, 351],
  'order-stamp': [148, 352],
  'convert-hands': [148, 352],
  'steal-chain': [148, 361],
  'stealth-dolphin': [148, 361],
  'secret-window': [148, 366],
  'little-eye': [148, 361],
  // Kakin, chapters 371–383 (#2162), manga-only at episode 148.
  'the-touch': [148, 368],
  'hanzo-skill-4': [148, 372],
  'benjamin-baton': [148, 373],
  'cats-name': [148, 373],
  'air-blow': [148, 373],
  'magical-worm': [148, 374],
  'contagion': [148, 378],
  'predator': [148, 381],
  'stand-by-me': [148, 381],
  'culdcept': [148, 382],
  'grimmel-the-dissonance': [148, 382],
  'without-you': [148, 383],
  'laplace-devil': [148, 385],
  'erigeron': [148, 388],
  'bloody-mary': [148, 390],
  'body-and-soul': [148, 390],
  'biohazard': [148, 390],
  'fistful-of-weapons': [148, 391],
  'la-vie-en-rose': [148, 392],
  'sweet-home': [148, 399],
  'lsdf': [148, 399],
  'moonlight-act': [148, 401],
  'metamorphosen': [148, 405],
  'love-dial-6700': [148, 406],
  'combo-master': [148, 415],
}

/**
 * Records whose page on A Wiki of Ice and Fire no chapter page links, kept at
 * their chapter after a hand check of that chapter's page. The value is the
 * chapter checked, so a record moved since falls back to the rule.
 * @type {Record<string, number>}
 */
export const CHAPTER_KEPT = {
  // #2024: Game of Thrones' bodies the chapter pages list only among their
  // terms, which the check does not read. The City Watch opens where
  // Catelyn's and Littlefinger's stories print it (Catelyn IV, chapter 19;
  // owner, 2026-12-28); Littlefinger counts the Iron Bank among the crown's
  // creditors in Eddard IV (chapter 21), and Cersei promises to restore the
  // Faith Militant in Cersei VI of A Feast for Crows (chapter 254).
  'city-watch': 19,
  'iron-bank': 21,
  'faith-militant': 254,
  // #2006: Zoro joins in chapter 6. The wiki's page gives no first chapter; it
  // says that the crew is first called so in chapter 212.
  'straw-hat-pirates': 6,
  // The wiki has no page for the camp. Tyrion VIII of A Game of Thrones
  // (chapter 63) crosses the Lannister host's camp by the Green Fork, where
  // Bronn has found him Podrick and Shae.
  'lannister-camp': 63,
  // #1941: Jaime I of A Dance with Dragons (chapter 320) links Pennytree from
  // its Place row and synopsis, which the check does not read, and its page
  // lists characters only; Jaime rides to the village there.
  'pennytree': 320,
}

/**
 * Records kept below the wiki's first chapter after a hand check found the
 * wiki late, as `EPISODE_KEPT` keeps an episode. The value is the chapter
 * checked, so a record moved since falls back to the rule.
 * @type {Record<string, number>}
 */
export const CHAPTER_LATE = {
  // #2024: Game of Thrones' factions. The chapter pages list the Night's Watch
  // and the Kingsguard among their terms, which the check does not read, and
  // list Houses Frey, Bolton and Martell later than their synopses name them.
  // The Watch's rangers argue in the prologue (chapter 1); the Kingsguard and
  // House Bolton open at the gates of Jaime (Eddard I, chapter 5) and Roose
  // Bolton (Bran VI, chapter 54), whose records print their names there.
  // Tywin tells Tyrion that only the Freys and the Mallisters still stand
  // against him (Tyrion VII, chapter 57), and Varys tells Eddard that the
  // Martells lust for vengeance (Eddard XV, chapter 59).
  'nights-watch': 1,
  'kingsguard': 5,
  'house-frey': 57,
  'house-bolton': 54,
  'house-martell': 59,
  // #2024: the wiki dates both from A Dance with Dragons; the synopses name
  // the Sand Snakes in The Captain of the Guards (chapter 228) and the Golden
  // Company in The Soiled Knight (chapter 239) of A Feast for Crows.
  'sand-snakes': 228,
  'golden-company': 239,
  // #2006: Koby tells Luffy that he wants to join the Marines in chapter 2;
  // the wiki dates the first sight of them, chapter 3.
  'marines': 2,
  // #2017: Holdem calls Shutenmaru their leader in chapter 917; the wiki dates
  // the first sight of them, chapter 921.
  'mt-atama-thieves': 917,
  // The officers call Miss Wednesday the princess of Alabasta in chapter 110;
  // the wiki dates Igaram's mention of it, chapter 113.
  'alabasta-kingdom': 110,
  // An officer says in chapter 98 that the scaffold is the World Government's;
  // the wiki dates a later sight, chapter 142.
  'world-government': 98,
  // #2010: Mr. 3 names the crew in chapter 118 and Dalton tells of the kingdom
  // in chapter 133; the wiki dates later sights, chapters 129 and 142.
  'giant-warrior-pirates': 118,
  'drum-kingdom': 133,
  // #2014: Sengoku names Ace's old crew in chapter 551; the wiki dates the first
  // sight of it, chapter 552.
  'spade-pirates': 551,
  // #2016: Dagama comes from there in chapter 704; the wiki dates the first
  // sight of the kingdom, chapter 823.
  'prodence-kingdom': 704,
  // #2018: Rosward calls Kuma the former king of the country in chapter 908;
  // Brannew tells the Marines of the SSG in chapter 957; Lucci tells of the lost
  // CP8 ship in chapter 1068. The wiki dates the first sight of each, chapters
  // 1095, 1059 and 1076.
  'sorbet-kingdom': 908,
  'ssg': 957,
  'cp8': 1068,
  // #2420: chapter 584 (episode 496) names the kingdom and chapter 815
  // (episode 765) the army; the wiki dates the first sight of each, chapters
  // 585 and 825.
  'goa-kingdom': 584,
  'germa-66': 815,
}

/**
 * Records kept below the wiki's first episode after a hand check found the
 * wiki late: it dates a first appearance the archive has an earlier, named
 * sighting for. A Game of Thrones record is also kept where its page gives
 * no first episode at all. The value is the episode checked, so a record
 * moved since falls back to the rule.
 * @type {Record<string, number>}
 */
export const EPISODE_KEPT = {
  // #2024: Game of Thrones' factions. Each house page's first citation dates
  // a later scene. Lysa's letter accuses the Lannisters in episode 1; the
  // rest open at the gates of the records that print their names: Jaime's
  // (the Kingsguard) and Theon's (episode 1), Lysa's and Loras's (episode
  // 5), Walder Frey's (episode 9) and Roose Bolton's (episode 14).
  'house-lannister': 1,
  'kingsguard': 1,
  'house-greyjoy': 1,
  'house-arryn': 5,
  'house-tyrell': 5,
  'house-frey': 9,
  'house-bolton': 14,
  // #2024: the Watch brings Catelyn to Littlefinger in episode 3, where his
  // story prints its name (owner, 2026-12-28); the wiki dates a later scene.
  'city-watch': 3,
  // #2006: the same scenes as in `CHAPTER_LATE`; the wiki gives episodes 78
  // and 91.
  'alabasta-kingdom': 65,
  'world-government': 52,
  // #2010: Mr. 3 names the crew in episode 71 (chapter 118) and Dalton tells of
  // the kingdom in episode 80 (chapter 133); the wiki dates later sights.
  'giant-warrior-pirates': 71,
  'drum-kingdom': 80,
  // #2014: Sengoku names Ace's old crew in episode 460; the wiki dates the first
  // sight of it, episode 461.
  'spade-pirates': 460,
  // #2016: Dagama comes from there in episode 633 (chapter 704); the wiki dates
  // the first sight of the kingdom, episode 778.
  'prodence-kingdom': 633,
  // #2018: Kuma is its former king, a slave at Mary Geoise, in episode 888
  // (chapter 908); the wiki dates the first sight of the country, episode 1129.
  'sorbet-kingdom': 888,
  // #2420: Pekoms tells of the army in episode 765 (chapter 815); the wiki
  // dates the first sight of it, episode 783.
  'germa-66': 765,
  // Momonga's men recall the stories about the crew in episode 410 (chapter
  // 516); the wiki dates the first sight of it, episode 415.
  'kuja-pirates': 410,
  // Episode 1's opening narration names him over his execution (chapter 1,
  // page 1); the wiki dates his first flashback, episode 48.
  'gold-roger': 1,
  // Pouf names him in episode 86 (chapter 202), before he hatches; the wiki
  // dates his first sight, episode 88 (#1021).
  'menthuthuyoupi': 86,
  // Kurapika names the Troupe to the captain in episode 1 (chapter 2); the
  // wiki dates its members' first sight, episode 41 (#2020).
  'phantom-troupe': 1,
  // The tour to Kukuroo Mountain names the family in episode 22 (chapter
  // 39); the wiki dates their silhouettes, episode 24 (#2020).
  'zoldyck-family': 22,
  // Game of Thrones (#1668). A place page's first episode is the citation on
  // its opening name (`firstEpisodeOf`), which often dates a later sight;
  // each of these opens at its first scene or naming, as its record's
  // comment cites, and "the page" is its Game of Thrones Wiki page.
  // "Winter Is Coming": Tyrion at the brothel in the winter town, which the
  // page cites; its opening name cites season 7.
  'winter-town': 1,
  // "The Kingsroad": the royal party stops at the inn, which the page cites;
  // its opening names cite season 7.
  'inn-at-the-crossroads': 2,
  // "The Kingsroad": the khalasar rides into the grass sea, the first scene
  // set there; the page's opening name cites season 2.
  'dothraki-sea': 2,
  // "Lord Snow": Ned meets Jaime in the throne room, the first scene set in
  // the castle; the page's opening name cites episode 4.
  'red-keep': 3,
  // "A Golden Crown": Robert hunts in the Kingswood, which the page cites;
  // its opening name cites season 2.
  'kingswood': 6,
  // "Baelor": Ned's confession on the steps. The page cites "You Win or You
  // Die" (episode 7) for the name Sept of Baelor; its opening name cites
  // season 6.
  'great-sept-of-baelor': 9,
  // "Winter Is Coming": Jorah says he is from Bear Island, which the page
  // cites; its opening name cites season 5.
  'bear-island': 1,
  // "Cripples, Bastards, and Broken Things": Thorne speaks of Eastwatch,
  // and the page cites the episode for that name; its opening name cites
  // episode 12.
  'eastwatch': 4,
  // "Cripples, Bastards, and Broken Things": Viserys tells Doreah the
  // Targaryens flew from Valyria (the page's season 1 section); its opening
  // name, Old Valyria, cites episode 10.
  'valyria': 4,
  // "The North Remembers": the ranging arrives at the keep; the page's
  // opening name cites season 3.
  'crasters-keep': 11,
  // "What Is Dead May Never Die": Colen calls her Brienne of Tarth, and the
  // episode's page lists Tarth; the place page's opening name cites season 3.
  'tarth': 13,
  // "The North Remembers": the episode's page lists Oldtown among the places
  // mentioned; the place page's opening name cites season 5.
  'oldtown': 11,
  // "The Climb": Lothar names her in his father's terms ("Roslin."); the
  // wiki dates her first sight, episode 29.
  'roslin-frey': 26,
  // These pages give no first episode.
  // "Winter Is Coming": the cold open, the rangers find the dead wildlings;
  // the page's picture is from that episode.
  'haunted-forest': 1,
  // "A Golden Crown": wildlings waylay Bran, which the page cites.
  'wolfswood': 6,
  // "You Win or You Die": Tywin skins a stag in his tent; the wiki has no
  // page for the camp.
  'lannister-camp': 7,
  // "The Pointy End": the raid on a Lhazareen village, which the page cites.
  'lhazar': 8,
  // "The Wolf and the Lion": Barristan fought Ned at the Trident; the page's
  // opening name cites a Histories & Lore short.
  'the-trident': 5,
  // "The Wolf and the Lion": "Ser Marlon of Tumblestone", whose epithet
  // names it (owner); the page cites only a map.
  'tumblestone': 5,
  // "You Win or You Die": a trader cries Tyrosh pear brandy, which the page
  // cites.
  'tyrosh': 7,
  // "Lord Snow": Aemon's reports from the Citadel, which the page cites.
  'the-citadel': 3,
  // "You Win or You Die": Ned sends a messenger to Dragonstone, which the
  // page cites.
  'dragonstone': 7,
  // "The Night Lands": Theon lands at Lordsport, which the page cites.
  'lordsport': 12,
  // "Garden of Bones" opens on the field of Robb's night attack, which the
  // page cites.
  'oxcross': 14,
}
