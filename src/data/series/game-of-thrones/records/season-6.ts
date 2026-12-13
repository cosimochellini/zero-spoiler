import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 6 of the show and *A Dance with Dragons*: the sixth stage (#1937),
 * episodes 51 to 60 and site chapters 272 to 344 (the book's prologue to its
 * epilogue, the whole book). It finishes the books; seasons 7 and 8 are
 * later, show-only stages. Its places are filed (#1941); each cast group's
 * filing child (#1940) adds its new characters here. A character an earlier
 * season filed keeps its dossier and its new dated steps in the module that
 * filed it. Chapters are site chapters: A Dance with Dragons' prologue is chapter
 * 272, so its chapter N (prologue 0) is 272 + N, and its epilogue is 344.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season6: ThronesSaga = {
  name: { it: 'Stagione 6', en: 'Season 6' },
  heading: {
    id: 'season-6',
    summary: {
      it: 'La sesta stagione della serie e il quinto libro, A Dance with Dragons.',
      en: 'The show’s sixth season and the fifth book, A Dance with Dragons.',
    },
    visual: { art: 'season-6', tint: 'vermilion' },
  },
  dossiers: {
    // #1949: Winterfell and the North. The show's records (Wolkan, Harald
    // Karstark, Lyanna Mormont) are the show's alone: no chapter tells them,
    // so chapter 344 only orders them. The books' records (Wylla Manderly,
    // Barbrey Dustin, Arnolf Karstark) are the books' alone; each one's
    // episode only orders it, as the entries below say. Logs hold what the
    // gate and the scenes before it tell (Game of Thrones Wiki, the season-6
    // episode and character pages; A Wiki of Ice and Fire, the chapter and
    // character pages).
    //
    // Show only: "The Red Woman" (51) and "Home" (52). He tends Myranda's
    // body with Ramsay, announces the birth of Lady Walda's son, and Ramsay
    // orders him to send ravens saying Roose was poisoned by his enemies
    // (Game of Thrones Wiki, Wolkan, "The Red Woman" and "Home").
    'wolkan': {
      role: {
        it: 'Maestro al servizio di Casa Bolton',
        en: 'Maester in House Bolton’s service',
      },
      log: {
        it: 'È il maestro dei Bolton. A Grande Inverno prepara con Ramsay Bolton la sepoltura di Myranda. Annuncia a Roose Bolton che lady Walda ha dato alla luce un maschio, e poco dopo Ramsay gli ordina di mandare corvi a tutte le case del Nord: Roose Bolton è morto, avvelenato dai suoi nemici.',
        en: 'He is the Boltons’ maester. At Winterfell he sees to Myranda’s burial with Ramsay Bolton. He tells Roose Bolton that Lady Walda has given birth to a boy, and soon after Ramsay orders him to send ravens to every house in the North: Roose Bolton is dead, poisoned by his enemies.',
      },
      status: [
        { episode: 52, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 52,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
    },
    // Show only: "Home" (52) and "Oathbreaker" (53). He turned from the
    // Starks when Robb beheaded his father, counsels the Boltons against
    // Jon Snow, stands by while Ramsay kills Roose, and is at Winterfell when
    // the Smalljon brings Rickon and Osha (Game of Thrones Wiki, Harald
    // Karstark, "Home" and "Oathbreaker"). His death at the Battle of the
    // Bastards is told only in season 7, so no status step is filed.
    'harald-karstark': {
      role: {
        it: 'Lord di Karhold, alleato dei Bolton',
        en: 'Lord of Karhold, sworn to the Boltons',
      },
      log: {
        it: 'È il figlio di Rickard Karstark e il nuovo capo di Casa Karstark. Ha voltato le spalle agli Stark quando Robb Stark ha fatto decapitare Rickard, e ora sta con i Bolton. A Grande Inverno consiglia di non lasciare vivo Jon Snow, e non muove un dito quando Ramsay Bolton uccide Roose Bolton. È presente quando Smalljon Umber offre a Ramsay l’alleanza degli Umber.',
        en: 'He is Rickard Karstark’s son and the new head of House Karstark. He turned his back on the Starks when Robb Stark had Rickard beheaded, and now stands with the Boltons. At Winterfell he warns against leaving Jon Snow alive, and does nothing when Ramsay Bolton kills Roose Bolton. He is there when Smalljon Umber offers Ramsay the Umbers’ alliance.',
      },
      status: [
        { episode: 53, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Karstark', en: 'House Karstark' },
        },
      ],
    },
    // Show only: "The Broken Man" (57). She rules Bear Island after her
    // mother Maege fell fighting for Robb Stark, questions Jon, Sansa and
    // Davos, then pledges her sixty-two fighting men (Game of Thrones Wiki,
    // Lyanna Mormont and "The Broken Man").
    'lyanna-mormont': {
      role: { it: 'Lady dell’Isola dell’Orso', en: 'Lady of Bear Island' },
      log: {
        it: 'È una bambina di dieci anni e governa l’Isola dell’Orso da quando sua madre, Maege Mormont, è morta combattendo per Robb Stark. Jon Snow, Sansa Stark e Davos Seaworth vanno da lei a chiedere uomini contro Ramsay Bolton. Lyanna li mette alla prova con domande dure, poi promette i sessantadue combattenti che le restano.',
        en: 'She is a girl of ten who has ruled Bear Island since her mother, Maege Mormont, died fighting for Robb Stark. Jon Snow, Sansa Stark and Davos Seaworth come to ask her for men against Ramsay Bolton. Lyanna questions them hard, then pledges the sixty-two fighting men she has left.',
      },
      status: [
        { episode: 57, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Mormont', en: 'House Mormont' },
        },
      ],
    },
    // Books only: Davos III (291) and Davos IV (301). Betrothed to Little
    // Walder Frey under the terms of White Harbor's pardon, she speaks up for
    // Stannis before the court, refuses the match and recalls the Manderlys'
    // oaths to the Starks until her mother leads her out; Lord Wyman later
    // tells Davos how brave she was (A Wiki of Ice and Fire, Chapters 19 and
    // 29 and Wylla Manderly).
    'wylla-manderly': {
      role: {
        it: 'Nipote di lord Wyman Manderly',
        en: 'Granddaughter of Lord Wyman Manderly',
      },
      log: {
        it: 'È promessa sposa a Little Walder Frey, secondo i patti che hanno riportato Porto Bianco nella pace del re. Quando Davos Seaworth chiede a lord Wyman Manderly di schierarsi con Stannis Baratheon, Wylla prende la parola davanti a tutta la corte per Stannis. Dice che non sposerà Little Walder e ricorda i giuramenti dei Manderly agli Stark, finché sua madre non la porta via dalla sala. Più tardi lord Wyman dice a Davos che Wylla è stata coraggiosa.',
        en: 'She is betrothed to Little Walder Frey under the terms that brought White Harbor back into the king’s peace. When Davos Seaworth asks Lord Wyman Manderly to side with Stannis Baratheon, Wylla speaks up for Stannis before the whole court. She says she will not marry Little Walder and recalls the Manderlys’ oaths to the Starks, until her mother takes her from the hall. Later Lord Wyman tells Davos that Wylla was brave.',
      },
      status: [
        { episode: 60, chapter: 301, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 60,
          chapter: 301,
          source: 'chapter',
          value: { it: 'Casa Manderly', en: 'House Manderly' },
        },
      ],
    },
    // Books only: Reek III (304). She hosts the Boltons at Barrowton and
    // will not have Ramsay at Barrow Hall; Roose says she holds Ned Stark to
    // blame for her husband's death, which keeps Barrowton loyal, and that
    // she was fond of his late son Domeric, whose death she lays at
    // Ramsay's door. Roose brings Theon to her at Barrow Hall (A Wiki of Ice
    // and Fire, Chapter 32 and Barbrey Dustin).
    'barbrey-dustin': {
      role: {
        it: 'Lady di Città delle Tombe, vedova di lord Dustin',
        en: 'Lady of Barrowton, widow of Lord Dustin',
      },
      log: {
        it: 'Ospita i Bolton a Città delle Tombe, ma non vuole Ramsay Bolton nella sua sala. Voleva bene a Domeric, il figlio legittimo di Roose Bolton, e accusa Ramsay della morte di Domeric. Ritiene Eddard Stark responsabile della morte di suo marito, e per questo Città delle Tombe sta con i Bolton. Roose le porta Theon Greyjoy, e lei chiede a Roose se Theon sia impazzito.',
        en: 'She hosts the Boltons at Barrowton, but will not have Ramsay Bolton in her hall. She was fond of Domeric, Roose Bolton’s trueborn son, and blames Ramsay for Domeric’s death. She holds Eddard Stark to blame for her husband’s death, and that keeps Barrowton loyal to the Boltons. Roose brings Theon Greyjoy to her, and she asks Roose whether Theon has gone mad.',
      },
      status: [
        { episode: 55, chapter: 304, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 304,
          source: 'chapter',
          value: { it: 'Casa Dustin', en: 'House Dustin' },
        },
      ],
    },
    // Books only: Reek III (304), Jon IX (316) and The Sacrifice (334).
    // Castellan of Karhold while his great-nephew Harrion is a Lannister
    // captive, he is the one northern lord to declare for Stannis; Roose
    // counts on him to turn on Stannis at Winterfell, and his great-niece
    // Alys warns Jon of it. He joins the snowbound king at the crofters'
    // village with his men and swears to take Winterfell (A Wiki of Ice and
    // Fire, Chapters 32, 44 and 62 and Arnolf Karstark).
    'arnolf-karstark': {
      role: { it: 'Castellano di Karhold', en: 'Castellan of Karhold' },
      log: {
        it: 'È lo zio di Rickard Karstark e governa Karhold mentre l’erede di Rickard è prigioniero dei Lannister. È l’unico signore del Nord a dichiararsi per Stannis Baratheon, ma Roose Bolton conta su di lui perché tradisca il re a Grande Inverno. Raggiunge con i suoi uomini l’esercito di Stannis, bloccato dalla neve in un villaggio di contadini, e giura che prenderanno Grande Inverno.',
        en: 'He is Rickard Karstark’s uncle and holds Karhold while Rickard’s heir is a captive of the Lannisters. He is the one northern lord to declare for Stannis Baratheon, but Roose Bolton counts on him to betray the king at Winterfell. He brings his men to Stannis’s host, snowbound at a crofters’ village, and swears that they will take Winterfell.',
      },
      status: [
        { episode: 54, chapter: 334, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 334,
          source: 'chapter',
          value: { it: 'Casa Karstark', en: 'House Karstark' },
        },
      ],
    },
    // #1949 end.
  },
  entries: [
    // #1941: the sixth stage's places. Each is a place a scene of the stage
    // is set in for the first time, gated at the chapter whose scene is set
    // there (the 2026-11-13 rule: a point-of-view character's close-third
    // narration names it). Season 6 visits no new place it names on screen
    // (the Tower of Joy, the three-eyed raven's cave, Runestone and Sea
    // Dragon Point are never named aloud), so every one is the books' alone
    // (`source: 'chapter'`), and its episode, the season-6 episode that
    // adapts its chapter or the one at the same point of the stage, only
    // orders it. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-places.md`.
    //
    // Tyrion III (site chapter 280): Haldon and Duck ride with Tyrion to the
    // Little Rhoyne at Ghoyan Drohe, where the Shy Maid waits (A Wiki of Ice
    // and Fire, Chapter 8, synopsis: Tyrion's narration, owner check).
    // Tyrion II (277), the Place row's road toward it and the Mentions
    // list, is the lower point. Episode 52 adapts Tyrion II.
    {
      id: 'ghoyan-drohe',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 280,
      name: { it: 'Ghoyan Drohe', en: 'Ghoyan Drohe' },
      summary: {
        it: 'Una città in rovina sulle rive di un affluente del Rhoyne, a Essos.',
        en: 'A ruined city on the banks of a branch of the Rhoyne, in Essos.',
      },
      visual: { art: 'ghoyan-drohe', tint: 'teal' },
    },
    // Davos I (site chapter 281): Davos is brought before Lord Godric
    // Borrell in his castle at Sisterton, on Sweetsister (A Wiki of Ice and
    // Fire, Chapter 9, Place row and synopsis: his narration, owner check).
    // No episode adapts it; 52 is the stage's episode at the same point.
    {
      id: 'sisterton',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 281,
      name: { it: 'Sisterton', en: 'Sisterton' },
      summary: {
        it: 'Un porto su una delle Tre Sorelle, isole tra il Nord e la Valle di Arryn.',
        en: 'A port town on one of the Three Sisters, islands between the North and the Vale.',
      },
      visual: { art: 'sisterton', tint: 'sand' },
    },
    // Tyrion V (site chapter 290): the Shy Maid drifts through the Sorrows
    // past the ruins of Chroyane, and stone men attack it (A Wiki of Ice and
    // Fire, Chapter 18, Place row and synopsis: Tyrion's narration, owner
    // check). The show moves the stone men to Valyria (45); 53 is the
    // stage's episode at the same point.
    {
      id: 'chroyane',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 53,
      revealedAtChapter: 290,
      name: { it: 'Chroyane', en: 'Chroyane' },
      summary: {
        it: 'Una città in rovina sul Rhoyne, spesso avvolta nella foschia.',
        en: 'A ruined city on the Rhoyne, often shrouded in mist.',
      },
      visual: { art: 'chroyane', tint: 'ice' },
    },
    // Tyrion VI (site chapter 294): the Shy Maid is docked at Selhorys, and
    // Haldon takes Tyrion into the town (A Wiki of Ice and Fire, Chapter
    // 22, Place row and synopsis: Tyrion's narration, owner check). Tyrion
    // V (290) lists it only under Mentions, the lower point. 54 is the
    // stage's episode at the same point.
    {
      id: 'selhorys',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 294,
      name: { it: 'Selhorys', en: 'Selhorys' },
      summary: {
        it: 'Una città murata sul Rhoyne, governata da Volantis.',
        en: 'A walled town on the Rhoyne, ruled from Volantis.',
      },
      visual: { art: 'selhorys', tint: 'ocher' },
    },
    // The Lost Lord (site chapter 296): Griff's party reaches the Golden
    // Company's camp at Volon Therys (A Wiki of Ice and Fire, Chapter 24,
    // Place row and synopsis: the narration, owner check). Tyrion V (290)
    // lists it only under Mentions, the lower point. 54 is the stage's
    // episode at the same point.
    {
      id: 'volon-therys',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 296,
      name: { it: 'Volon Therys', en: 'Volon Therys' },
      summary: {
        it: 'Una città sul Rhoyne, l’ultima tappa prima di Volantis.',
        en: 'A town on the Rhoyne, the last stop before Volantis.',
      },
      visual: { art: 'volon-therys', tint: 'yellow' },
    },
    // Jaime I (site chapter 320): Jaime arrives at Raventree Hall, besieged
    // by Lord Jonos Bracken, and parleys with Lord Tytos inside, then rides
    // to the village of Pennytree, where Brienne finds him (A Wiki of Ice
    // and Fire, Chapter 48, Place row and synopsis: Jaime's narration,
    // owner check). Episode 58 adapts the chapter's meeting with Brienne.
    // The show names neither: the Blackwoods' rising (56) names the house,
    // not the castle.
    {
      id: 'raventree-hall',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 320,
      name: { it: 'Raventree Hall', en: 'Raventree Hall' },
      summary: {
        it: 'Un castello delle Terre dei Fiumi, sede dei Blackwood.',
        en: 'A castle in the Riverlands, the seat of the Blackwoods.',
      },
      visual: { art: 'raventree-hall', tint: 'lavender' },
    },
    {
      id: 'pennytree',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 320,
      name: { it: 'Pennytree', en: 'Pennytree' },
      summary: {
        it: 'Un villaggio delle Terre dei Fiumi, che prende il nome da una vecchia quercia piena di monete.',
        en: 'A village in the Riverlands, named for an old oak studded with pennies.',
      },
      visual: { art: 'pennytree', tint: 'orange' },
    },
    // The Iron Suitor (site chapter 328): Victarion's fleet lies at anchor
    // off the Isle of Cedars (A Wiki of Ice and Fire, Chapter 56, Place row
    // and synopsis: his narration, owner check). Daenerys III (288) lists
    // it only under Mentions, the lower point. Episode 57 adapts the
    // chapter.
    {
      id: 'isle-of-cedars',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 328,
      name: { it: 'Isola dei Cedri', en: 'the Isle of Cedars' },
      summary: {
        it: 'Un’isola all’imbocco della Baia degli Schiavisti, deserta da quando Valyria è caduta.',
        en: 'An island at the mouth of Slaver’s Bay, deserted since the fall of Valyria.',
      },
      visual: { art: 'isle-of-cedars', tint: 'green' },
    },
    // The Griffin Reborn (site chapter 333): the Golden Company lands at
    // Cape Wrath and takes Griffin's Roost (A Wiki of Ice and Fire, Chapter
    // 61, Place row and synopsis: Jon Connington's narration, owner check).
    // Lower points: Tyrion V (290) under Mentions, and The Lost Lord (296),
    // whose synopsis names it only as the lord's old title; the gate takes
    // the scene. 59 is the stage's episode at the same point.
    {
      id: 'griffins-roost',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 59,
      revealedAtChapter: 333,
      name: { it: 'Posatoio del Grifone', en: 'Griffin’s Roost' },
      summary: {
        it: 'Un castello delle Terre della Tempesta, sede della casa Connington.',
        en: 'A castle in the Stormlands, the seat of House Connington.',
      },
      visual: { art: 'griffins-roost', tint: 'azure' },
    },
    // #1941 end.
    // #1949: Winterfell and the North. A show record's gate is the first
    // episode whose quoted line says its name; no chapter tells it, so 344
    // only orders it. A book record's gate is the first chapter where a
    // quoted line says its name; its episode, the season-6 episode whose "In
    // the books" list first names the chapter or, where none does, the one
    // at the same point of the stage (51 + 10 × (chapter − 272) ÷ 73,
    // rounded down), only orders it. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-north.md`.
    //
    // Show: "Home" (episode 52), Ramsay to him: "Maester Wolkan, send ravens
    // to all the northern houses." (Game of Thrones Wiki, "Home", quotes).
    // He is first seen in "The Red Woman" (51), named only in the synopsis
    // (owner check). The books have no Wolkan.
    {
      id: 'wolkan',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 52,
      revealedAtChapter: 344,
      name: { it: 'Wolkan', en: 'Wolkan' },
      summary: {
        it: 'Il maestro al servizio dei Bolton a Grande Inverno.',
        en: 'The maester who serves the Boltons at Winterfell.',
      },
      visual: { art: 'wolkan', tint: 'ocher' },
    },
    // Show: "Oathbreaker" (episode 53), Smalljon Umber to him: "And you,
    // Lord Karstark, your people share blood with the Starks, don't they?"
    // (Game of Thrones Wiki, Harald Karstark, quotes). No line read says
    // "Harald": the surname with his title is the signal (owner check). He
    // is first seen in "Home" (52), named only in the synopsis. The books
    // have no Harald; their Karstarks are other people.
    {
      id: 'harald-karstark',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 53,
      revealedAtChapter: 344,
      name: { it: 'Harald Karstark', en: 'Harald Karstark' },
      summary: {
        it: 'Il figlio di Rickard Karstark, nuovo signore di Karhold.',
        en: 'Rickard Karstark’s son, the new lord of Karhold.',
      },
      visual: { art: 'harald-karstark', tint: 'ice' },
    },
    // Show: "The Broken Man" (episode 57), Jon Snow to her: "I served under
    // your uncle at Castle Black, Lady Lyanna." (Game of Thrones Wiki,
    // Lyanna Mormont, quotes). Stannis reads her name aloud in "The House
    // of Black and White" (42), where she is only a letter. The books only
    // mention her.
    {
      id: 'lyanna-mormont',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 57,
      revealedAtChapter: 344,
      name: { it: 'Lyanna Mormont', en: 'Lyanna Mormont' },
      summary: {
        it: 'La giovanissima lady dell’Isola dell’Orso.',
        en: 'The young lady of Bear Island.',
      },
      visual: { art: 'lyanna-mormont', tint: 'green' },
    },
    // Books: Davos IV (site chapter 301), Lord Wyman to Davos: "Wylla. Did
    // you see how brave she was?" (A Wiki of Ice and Fire, Wylla Manderly,
    // quotes, citing Chapter 29). She speaks in the court in Davos III
    // (291), where no quote read says her name (owner check). "The Winds of
    // Winter" (60) is the first episode to list Davos IV. The show has no
    // Wylla. Italian: the name is kept.
    {
      id: 'wylla-manderly',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 60,
      revealedAtChapter: 301,
      name: { it: 'Wylla Manderly', en: 'Wylla Manderly' },
      summary: {
        it: 'Una nipote di lord Wyman Manderly, a Porto Bianco.',
        en: 'A granddaughter of Lord Wyman Manderly, at White Harbor.',
      },
      visual: { art: 'wylla-manderly', tint: 'green' },
    },
    // Books: Reek III (site chapter 304), Roose to Ramsay: "Lady Barbrey is
    // a woman who knows how to nurse a grievance." (A Wiki of Ice and Fire,
    // Barbrey Dustin, quotes, citing Chapter 32). No season-6 episode lists
    // Reek III; 55 is at the same point of the stage. The show has no
    // Barbrey. Italian: the name is kept.
    {
      id: 'barbrey-dustin',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 55,
      revealedAtChapter: 304,
      name: { it: 'Barbrey Dustin', en: 'Barbrey Dustin' },
      summary: {
        it: 'La vedova che governa Città delle Tombe.',
        en: 'The widow who rules Barrowton.',
      },
      visual: { art: 'barbrey-dustin', tint: 'lavender' },
    },
    // Books: The Sacrifice (site chapter 334), Ser Justin Massey to him:
    // "Your courage is admirable, Lord Karstark" (A Wiki of Ice and Fire,
    // Arnolf Karstark, quotes, citing Chapter 62). No line read says
    // "Arnolf" while he is on the page (owner check): he sits with Ramsay at
    // the Dreadfort in Reek I (284) unrecognised, and Stannis names him in
    // Jon I (275) while he is away. "Book of the Stranger" (54) is the first
    // episode to list The Sacrifice. The show has no Arnolf. Italian: the
    // name is kept.
    {
      id: 'arnolf-karstark',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 334,
      name: { it: 'Arnolf Karstark', en: 'Arnolf Karstark' },
      summary: {
        it: 'Lo zio di Rickard Karstark, castellano di Karhold.',
        en: 'Rickard Karstark’s uncle, the castellan of Karhold.',
      },
      visual: { art: 'arnolf-karstark', tint: 'ivory' },
    },
    // #1949 end.
  ],
}

/**
 * The log entry of every season-6 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_5_PLACES` has season 5's (#1941).
 */
export const SEASON_6_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  // #1941: the sixth stage's places. A cast group filed later adds its own
  // characters to `filedHere`.
  'ghoyan-drohe': {
    form: 'ruin',
    region: 'essos',
    landmark: {
      it: 'Archi spezzati di un’antica città in riva all’acqua',
      en: 'Broken arches of an old city at the water’s edge',
    },
    log: {
      it: 'Tyrion Lannister ci viene portato da Pentos, e sale su una barca che lo aspetta sul fiume.',
      en: 'Tyrion Lannister is brought here from Pentos, and boards a boat that is waiting for him on the river.',
    },
    filedHere: [],
  },
  'sisterton': {
    form: 'town',
    region: 'the-vale',
    landmark: {
      it: 'Un tozzo castello di pietra sopra strade di fango e capanne dal tetto di paglia',
      en: 'A squat stone castle above mud streets and thatched hovels',
    },
    log: {
      it: 'Davos Seaworth viene portato qui davanti al signore dell’isola, che lo lascia proseguire per Porto Bianco.',
      en: 'Davos Seaworth is brought here before the island’s lord, who lets him go on to White Harbor.',
    },
    filedHere: [],
  },
  'chroyane': {
    form: 'ruin',
    region: 'essos',
    landmark: {
      it: 'Un ponte spezzato e le torri di un palazzo nella foschia',
      en: 'A broken bridge and a palace’s towers in the mist',
    },
    log: {
      it: 'La barca di Tyrion Lannister passa tra le sue rovine nella foschia, e alcuni uomini di pietra saltano a bordo.',
      en: 'Tyrion Lannister’s boat drifts past its ruins in the mist, and stone men leap aboard.',
    },
    filedHere: [],
  },
  'selhorys': {
    form: 'town',
    region: 'essos',
    landmark: {
      it: 'Mura cittadine con una porta sopra le banchine del fiume',
      en: 'A town wall with a gate above the river quays',
    },
    log: {
      it: 'La barca che porta Tyrion Lannister attracca qui, e Tyrion entra in città per avere notizie di Daenerys Targaryen.',
      en: 'The boat carrying Tyrion Lannister docks here, and Tyrion goes into the town for news of Daenerys Targaryen.',
    },
    filedHere: [],
  },
  'volon-therys': {
    form: 'town',
    region: 'essos',
    landmark: {
      it: 'Tende di mercenari sotto uno stendardo di drappo d’oro, fuori dalle mura',
      en: 'Sellsword tents under a cloth-of-gold banner, outside the walls',
    },
    log: {
      it: 'La Compagnia Dorata è accampata fuori città, e i passeggeri della barca da cui è caduto Tyrion Lannister la raggiungono qui.',
      en: 'The Golden Company is camped outside the town, and the passengers of the boat Tyrion Lannister fell from join it here.',
    },
    filedHere: [],
  },
  'raventree-hall': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Un enorme albero-diga morto sopra mura coperte di muschio',
      en: 'A huge dead weirwood above mossy walls',
    },
    log: {
      it: 'Jaime Lannister ci arriva per porre fine all’assedio dei Bracken, e il signore del castello si arrende a lui.',
      en: 'Jaime Lannister comes here to end the Brackens’ siege, and the lord of the castle yields to him.',
    },
    filedHere: [],
  },
  'pennytree': {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Una grande quercia con monete di rame inchiodate al tronco',
      en: 'A great oak with copper pennies nailed to its trunk',
    },
    log: {
      it: 'Jaime Lannister si ferma qui sulla via del ritorno da Raventree Hall, e Brienne di Tarth lo trova.',
      en: 'Jaime Lannister stops here on his way back from Raventree Hall, and Brienne of Tarth finds him.',
    },
    filedHere: [],
  },
  'isle-of-cedars': {
    form: 'island',
    region: 'essos',
    landmark: {
      it: 'Cedri e piramidi a gradoni in rovina sulla riva',
      en: 'Cedars and ruined step pyramids on the shore',
    },
    log: {
      it: 'La flotta di Victarion Greyjoy si raduna al largo dell’isola, diretta a Meereen.',
      en: 'Victarion Greyjoy’s fleet gathers off the island on its way to Meereen.',
    },
    filedHere: [],
  },
  'griffins-roost': {
    form: 'castle',
    region: 'the-stormlands',
    landmark: {
      it: 'Un castello su una scogliera sopra il mare',
      en: 'A castle on a cliff above the sea',
    },
    log: {
      it: 'La Compagnia Dorata sbarca nei dintorni e prende il castello di sorpresa, con poche perdite.',
      en: 'The Golden Company lands nearby and takes the castle by surprise, with few losses.',
    },
    filedHere: [],
  },
  // #1941 end.
}
