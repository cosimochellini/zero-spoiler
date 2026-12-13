import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 6 of the show and *A Dance with Dragons*: the sixth stage (#1937),
 * episodes 51 to 60 and site chapters 272 to 344 (the book's prologue to its
 * epilogue, the whole book). It finishes the books; seasons 7 and 8 are
 * later, show-only stages. No records filed yet; each cast group's filing
 * child (#1940) adds its new characters here. A character an earlier season
 * filed keeps its dossier and its new dated steps in the module that filed
 * it. Chapters are site chapters: A Dance with Dragons' prologue is chapter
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
    // #1947: the Wall. Every new record is the books' alone (A Dance with
    // Dragons' Jon chapters); its episode only orders it, as the header
    // says. Logs hold what the gate chapter and the chapters before it tell
    // (A Wiki of Ice and Fire, the chapter pages and each character's page).
    //
    // Books only: Jon VII (307) and Jon VIII (311). Jon finds him in the
    // weirwood grove north of the Wall with a band of wildlings, Leathers
    // talks them into coming back to Castle Black, and Jon speaks with him
    // through Leathers (A Wiki of Ice and Fire, Chapters 35 and 39 and Wun
    // Weg Wun Dar Wun).
    'wun-weg-wun-dar-wun': {
      role: {
        it: 'Gigante condotto a Castello Nero da Jon Snow',
        en: 'Giant brought to Castle Black by Jon Snow',
      },
      log: {
        it: 'Jon Snow lo trova con un gruppo di bruti nel boschetto di alberi-diga a nord della Barriera, e Leathers convince il gruppo a tornare con i Guardiani a Castello Nero. Il gigante parla soltanto l’Antica Lingua. Leathers lo chiama Wun Wun, e Jon parla con il gigante ogni volta che può, tramite Leathers.',
        en: 'Jon Snow finds him with a band of wildlings in the weirwood grove north of the Wall, and Leathers talks the band into coming back to Castle Black with the Watch. The giant speaks only the Old Tongue. Leathers calls him Wun Wun, and Jon talks with the giant as often as he can, through Leathers.',
      },
      status: [
        { episode: 56, chapter: 311, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 56,
          chapter: 311,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
    },
    // Books only: Jon V (293), Jon VII (307) and Jon VIII (311). One of the
    // wildlings Jon takes from Mole's Town, he swears his vows at the
    // weirwood grove and calms the band found there in the Old Tongue; Jon
    // makes him master-at-arms over Bowen Marsh's objection (A Wiki of Ice
    // and Fire, Chapters 35 and 39 and Leathers).
    'leathers': {
      role: {
        it: 'Maestro d’armi di Castello Nero',
        en: 'Master-at-arms of Castle Black',
      },
      log: {
        it: 'Ha combattuto per Mance Rayder sotto la Barriera, ed è uno dei bruti che Jon Snow porta da Città della Talpa a Castello Nero. Presta giuramento nel boschetto di alberi-diga a nord della Barriera, dove calma in Antica Lingua un gruppo di bruti che ha con sé un gigante. Jon nomina Leathers maestro d’armi di Castello Nero, nonostante le proteste di Bowen Marsh.',
        en: 'He fought for Mance Rayder beneath the Wall, and is one of the wildlings Jon Snow brings from Mole’s Town to Castle Black. He swears his vows in the weirwood grove north of the Wall, where he calms a band of wildlings with a giant among them in the Old Tongue. Jon makes Leathers master-at-arms of Castle Black, over Bowen Marsh’s objection.',
      },
      status: [
        { episode: 56, chapter: 311, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 56,
          chapter: 311,
          source: 'chapter',
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Books only: Jon IX (316) and Jon X (321). She flees to Castle Black
    // from the marriage her great-uncle Arnolf has made for her with his son
    // Cregan, warns Jon of the Karstarks' plan to betray Stannis, and weds
    // Sigorn, the match Jon makes for her, with Melisandre presiding (A Wiki
    // of Ice and Fire, Chapters 44 and 49 and Alys Karstark).
    'alys-karstark': {
      role: {
        it: 'Figlia di Rickard Karstark, moglie di Sigorn',
        en: 'Rickard Karstark’s daughter, wife of Sigorn',
      },
      log: {
        it: 'Arriva a Castello Nero su un cavallo morente, in fuga dal prozio Arnolf, che vuole darla in sposa al figlio Cregan per prendersi Karhold. Avverte Jon Snow che i Karstark hanno promesso a Roose Bolton di tradire Stannis Baratheon. Quando Cregan la segue fino alla Barriera, Jon lo fa chiudere in una cella di ghiaccio. Jon combina il matrimonio di Alys con Sigorn, Magnar di Thenn, e Melisandre li sposa a Castello Nero.',
        en: 'She rides to Castle Black on a dying horse, fleeing her great-uncle Arnolf, who means to marry her to his son Cregan and take Karhold. She warns Jon Snow that the Karstarks have promised Roose Bolton to betray Stannis Baratheon. When Cregan follows her to the Wall, Jon has him locked in an ice cell. Jon arranges Alys’s marriage to Sigorn, Magnar of Thenn, and Melisandre weds them at Castle Black.',
      },
      status: [
        { episode: 57, chapter: 321, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 321,
          source: 'chapter',
          value: { it: 'Casa Karstark', en: 'House Karstark' },
        },
      ],
    },
    // Books only: Jon V (293) and Jon X (321). The Thenns refuse Jon's offer
    // at Mole's Town; Jon weds him to Alys Karstark, and he leaps the
    // burning trench with her (A Wiki of Ice and Fire, Chapters 21 and 49
    // and Sigorn).
    'sigorn': {
      role: {
        it: 'Magnar di Thenn, marito di Alys Karstark',
        en: 'Magnar of Thenn, husband of Alys Karstark',
      },
      log: {
        it: 'È il figlio di Styr, e alla morte del padre nell’attacco a Castello Nero è diventato Magnar di Thenn. A Città della Talpa Sigorn e i suoi Thenn rifiutano di servire i Guardiani della notte. Jon Snow combina il matrimonio di Sigorn con Alys Karstark, e Melisandre li sposa a Castello Nero: Sigorn salta con la sposa sopra un fossato in fiamme.',
        en: 'He is Styr’s son, and became Magnar of Thenn when his father died in the attack on Castle Black. At Mole’s Town Sigorn and his Thenns refuse to serve the Night’s Watch. Jon Snow arranges Sigorn’s marriage to Alys Karstark, and Melisandre weds them at Castle Black: Sigorn leaps across a burning trench with his bride.',
      },
      status: [
        { episode: 57, chapter: 321, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 321,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
    },
    // Books only: Jon IX (316) and Jon X (321). He rides in with Queen
    // Selyse, draws his sword when the giant laughs, and thinks he would
    // have made Alys Karstark a better husband; his lands were lost when he
    // followed Stannis north (A Wiki of Ice and Fire, Chapters 44 and 49 and
    // Patrek of King's Mountain).
    'patrek-of-kings-mountain': {
      role: {
        it: 'Cavaliere al servizio della regina Selyse',
        en: 'Knight in Queen Selyse’s service',
      },
      log: {
        it: 'Ha perso le sue terre nel sud per seguire Stannis Baratheon a nord, e arriva a Castello Nero con la regina Selyse. Quando Wun Wun ride, Patrek sguaina la spada, e Jon Snow gli dice di non farlo mai contro un gigante. Patrek pensa che sarebbe stato per Alys Karstark un marito migliore di Sigorn.',
        en: 'He lost his lands in the south when he followed Stannis Baratheon north, and rides to Castle Black with Queen Selyse. When Wun Wun laughs, Patrek draws his sword, and Jon Snow tells him never to draw on a giant. Patrek thinks he would have made Alys Karstark a better husband than Sigorn.',
      },
      status: [
        { episode: 57, chapter: 321, source: 'chapter', value: 'alive' },
        // Jon XIII (341): Wun Wun tears off his sword arm and smashes him
        // against Hardin's Tower (A Wiki of Ice and Fire, Chapter 69 and
        // Patrek of King's Mountain). "The Broken Man" (57), which lists the
        // chapter, orders it.
        { episode: 57, chapter: 341, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 321,
          source: 'chapter',
          value: { it: 'Uomini della regina', en: 'Queen’s men' },
        },
      ],
    },
    // Books only: Jon XII (330) and Jon XIII (341). He crosses the Wall with
    // Tormund's people and swears to Jon with his three daughters; Queen
    // Selyse dresses him in Stannis's clothes, hails him King of the
    // Wildlings and betroths his daughters to her knights, and Tormund
    // scoffs (A Wiki of Ice and Fire, Chapters 58 and 69 and Gerrick
    // Kingsblood).
    'gerrick-kingsblood': {
      role: {
        it: 'Bruto che la regina Selyse proclama Re dei bruti',
        en: 'Wildling hailed by Queen Selyse as King of the Wildlings',
      },
      log: {
        it: 'Passa la Barriera con la gente di Tormund, e suo figlio è tra gli ostaggi che Jon Snow pretende. Si dice discendente di Raymun Barbarossa, re oltre la Barriera. Presta giuramento a Jon insieme alle sue tre figlie, e Jon presenta le ragazze alla regina Selyse. La regina veste Gerrick con gli abiti del marito, lo chiama Re dei bruti e promette le figlie in spose ad Axell Florent e ad altri due cavalieri. Tormund ride della pretesa di Gerrick.',
        en: 'He crosses the Wall with Tormund’s people, and his son is among the hostages Jon Snow demands. He claims descent from Raymun Redbeard, a King-Beyond-the-Wall. He swears his oath to Jon with his three daughters, and Jon presents the girls to Queen Selyse. The queen dresses Gerrick in her husband’s clothes, calls him King of the Wildlings and betroths his daughters to Axell Florent and two other knights. Tormund laughs at Gerrick’s claim.',
      },
      status: [
        { episode: 57, chapter: 341, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 341,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
    },
  },
  entries: [
    // #1947: the Wall, A Dance with Dragons' Jon chapters. Each record is
    // the books' alone. Its gate is the first chapter where a quoted line
    // says its name; its episode, the season-6 episode whose "In the books"
    // list names the chapter or, where none does, the one at the same point
    // of the stage (51 + 10 × (chapter − 272) ÷ 73, rounded down), only
    // orders it: 56 for Jon VIII (311), 57 for Jon X (321) and for Jon XIII
    // (341), which "The Broken Man" (57) lists. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-wall.md`.
    //
    // Books: Jon VIII (site chapter 311), Jon to Othell Yarwyck: "His name
    // is Wun Weg Wun Dar Wun, Leathers tells me." (A Wiki of Ice and Fire,
    // Wun Weg Wun Dar Wun, quotes, citing Chapter 39). He is first seen,
    // unnamed in the quotes read, in Jon VII (307) (owner check). Show:
    // seasons 5 and 6 show him (48 to 59), but no page read has his name
    // said aloud, so the show side stays pending (owner check). Italian:
    // the name is kept; Italian Wikipedia has no section for him.
    {
      id: 'wun-weg-wun-dar-wun',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 56,
      revealedAtChapter: 311,
      name: { it: 'Wun Weg Wun Dar Wun', en: 'Wun Weg Wun Dar Wun' },
      summary: {
        it: 'Un gigante che arriva a Castello Nero con un gruppo di bruti.',
        en: 'A giant who comes to Castle Black with a band of wildlings.',
      },
      visual: { art: 'wun-weg-wun-dar-wun', tint: 'ice' },
    },
    // Books: Jon VIII (site chapter 311), Bowen Marsh to Jon: "Is it true
    // that you mean to replace Emmett with this savage Leathers as our
    // master-at-arms?" (A Wiki of Ice and Fire, Leathers, quotes, citing
    // Chapter 39). He is first seen in Jon VII (307), named there in
    // narration on the pages read (owner check). The show has no Leathers.
    // Italian: the name is kept; the Mondadori form is not checked.
    {
      id: 'leathers',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 56,
      revealedAtChapter: 311,
      name: { it: 'Leathers', en: 'Leathers' },
      summary: {
        it: 'Un bruto che presta il giuramento dei Guardiani della notte e ne addestra le reclute.',
        en: 'A wildling who swears the Night’s Watch’s vows and trains its recruits.',
      },
      visual: { art: 'leathers', tint: 'sand' },
    },
    // Books: Jon X (site chapter 321), Melisandre at the wedding: "Alys, do
    // you swear to share your fire with Sigorn" (A Wiki of Ice and Fire,
    // Alys Karstark, quotes, citing Chapter 49). She arrives in Jon IX
    // (316), where no quote read says her name (owner check); earlier books
    // only mention her. The show names an Alys Karstark in season 7, past
    // the stage, so the record is the books' alone for now (owner check).
    // Italian: the name is kept.
    {
      id: 'alys-karstark',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 321,
      name: { it: 'Alys Karstark', en: 'Alys Karstark' },
      summary: {
        it: 'La figlia di Rickard Karstark, fuggita a Castello Nero per sottrarsi a un matrimonio.',
        en: 'Rickard Karstark’s daughter, who flees to Castle Black to escape a marriage.',
      },
      visual: { art: 'alys-karstark', tint: 'ivory' },
    },
    // Books: Jon X (site chapter 321), Melisandre: "Sigorn, will you share
    // your fire with Alys" (A Wiki of Ice and Fire, Sigorn, quotes, citing
    // Chapter 49). He is seen at Mole's Town in Jon V (293) and speaks to
    // Jon in Jon IV (289), with no quoted naming read (owner check). The
    // show has no Sigorn. Italian: the name is kept.
    {
      id: 'sigorn',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 321,
      name: { it: 'Sigorn', en: 'Sigorn' },
      summary: {
        it: 'Il figlio di Styr e nuovo Magnar di Thenn.',
        en: 'Styr’s son, the new Magnar of Thenn.',
      },
      visual: { art: 'sigorn', tint: 'ice' },
    },
    // Books: Jon X (site chapter 321), Axell Florent to Jon: "Ser Patrek
    // feels he would have made a better match for Lady Alys." (A Wiki of Ice
    // and Fire, Patrek of King's Mountain, quotes, citing Chapter 49). He
    // arrives with Queen Selyse in Jon IX (316), where no quote read says
    // his name (owner check). The show has no Patrek. Italian: "Patrek della
    // Montagna del Re", as Italian Wikipedia's Jon Snow page writes it; the
    // Mondadori form is not checked.
    {
      id: 'patrek-of-kings-mountain',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 321,
      name: {
        it: 'Patrek della Montagna del Re',
        en: 'Patrek of King’s Mountain',
      },
      summary: {
        it: 'Un cavaliere tra gli uomini della regina giunti a Castello Nero con la regina Selyse.',
        en: 'A knight among the queen’s men who come to Castle Black with Queen Selyse.',
      },
      visual: { art: 'patrek-of-kings-mountain', tint: 'blue' },
    },
    // Books: Jon XIII (site chapter 341), Axell Florent to Queen Selyse:
    // "Gerrick of House Redbeard, King of the Wildlings." (A Wiki of Ice and
    // Fire, Gerrick Kingsblood, quotes, citing Chapter 69). He crosses the
    // Wall in Jon XII (330), with no quoted naming read (owner check). The
    // show has no Gerrick. Italian: the name is kept; the Mondadori form is
    // not checked.
    {
      id: 'gerrick-kingsblood',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 341,
      name: { it: 'Gerrick Kingsblood', en: 'Gerrick Kingsblood' },
      summary: {
        it: 'Un bruto che si dice discendente di Raymun Barbarossa, re oltre la Barriera.',
        en: 'A wildling who claims descent from Raymun Redbeard, a King-Beyond-the-Wall.',
      },
      visual: { art: 'gerrick-kingsblood', tint: 'red' },
    },
  ],
}

/**
 * The log entry of every season-6 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_5_PLACES` has season 5's. Empty until the
 * stage's places are filed (#1941).
 */
export const SEASON_6_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
