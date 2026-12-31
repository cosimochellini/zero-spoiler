import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'
import { season6Chronicles } from './season-6.chronicle'
import { season6Relationships } from './season-6.relationships'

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
 *
 * A book-only record's episode only orders it: it is the episode that
 * adapts the record's gate chapter (the Game of Thrones Wiki's "In the
 * books" lists), so 50 for Cersei II (337).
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
    // #1945: King's Landing, the Faith and the queen's trial.
    // The gate texts hold what both media tell at her gates: the show's 51
    // has her keep the imprisoned Queen Margaery and demand a confession
    // (Game of Thrones Wiki, Unella and "The Red Woman"); the books' 326 has
    // her among the septas who keep the imprisoned Queen Cersei awake until
    // she confesses (A Wiki of Ice and Fire, Chapter 54 and Unella). "A
    // queen" is true at both.
    'unella': {
      relationships: season6Relationships.unella, // #1963
      chronicle: season6Chronicles.unella, // #1972
      role: { it: 'Septa della Fede', en: 'Septa of the Faith' },
      log: {
        it: 'È una septa della Fede al servizio del Grande Tempio di Baelor, ad Approdo del Re. Sorveglia una regina rinchiusa nelle celle del tempio e le ripete che prima di tutto deve confessare i propri peccati.',
        en: 'She is a septa of the Faith who serves at the Great Sept of Baelor in King’s Landing. She guards a queen held in the sept’s cells and tells her that before anything else she must confess her sins.',
      },
      status: [
        { episode: 51, chapter: 326, value: 'alive' },
        // The show alone: after the Great Sept burns, Cersei has her chained
        // in the Red Keep's dungeons and leaves her to Ser Gregor, in "The
        // Winds of Winter" (episode 60). The books leave her at the Great
        // Sept; chapter 344, the epilogue the episode adapts, only orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 326,
          value: { it: 'Fede dei Sette', en: 'Faith of the Seven' },
        },
      ],
    },
    // Books only: his log is Cersei II's (chapter 337), where he lifts Cersei
    // at the end of her walk and Qyburn presents him as the newest knight of
    // the Kingsguard and her champion, sworn to silence (A Wiki of Ice and
    // Fire, Chapter 65 and Robert Strong; Ice and Fire Wiki, Robert Strong).
    // Nothing on the page says who he might be: the epilogue's suspicions
    // are only Kevan's thoughts.
    'robert-strong': {
      relationships: season6Relationships['robert-strong'], // #1963
      chronicle: season6Chronicles['robert-strong'], // #1972
      role: {
        it: 'Cavaliere della Guardia reale, campione della regina',
        en: 'Knight of the Kingsguard, the queen’s champion',
      },
      log: {
        it: 'È un cavaliere gigantesco, alto quasi due metri e mezzo, in un’armatura bianca, con il volto sempre nascosto dall’elmo. Alla fine della sua espiazione la regina Cersei crolla nel cortile della Fortezza Rossa, e lui la solleva. Qyburn lo presenta alla regina come il nuovo cavaliere della Guardia reale e il campione che combatterà per lei al processo. Ha fatto voto di silenzio, dice Qyburn, finché i nemici del re non saranno morti.',
        en: 'He is a giant knight, some eight feet tall, in white armour, his face always hidden by his helm. At the end of her walk of atonement Queen Cersei collapses in the Red Keep’s yard, and he lifts her up. Qyburn presents him to the queen as the newest knight of the Kingsguard and the champion who will fight for her at her trial. He has sworn a vow of silence, Qyburn says, until the king’s enemies are dead.',
      },
      status: [
        { episode: 50, chapter: 337, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 337,
          source: 'chapter',
          factions: ['kingsguard'],
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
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
      relationships: season6Relationships['wun-weg-wun-dar-wun'], // #1964
      chronicle: season6Chronicles['wun-weg-wun-dar-wun'], // #1973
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
      relationships: season6Relationships.leathers, // #1964
      chronicle: season6Chronicles.leathers, // #1973
      role: {
        it: 'Maestro d’armi di Castello Nero',
        en: 'Master-at-arms of Castle Black',
      },
      log: {
        it: 'È uno dei bruti che Jon Snow porta da Città della Talpa a Castello Nero. Presta giuramento nel boschetto di alberi-diga a nord della Barriera, dove calma in Antica Lingua un gruppo di bruti che ha con sé un gigante. Jon nomina Leathers maestro d’armi di Castello Nero, nonostante le proteste di Bowen Marsh.',
        en: 'He is one of the wildlings Jon Snow brings from Mole’s Town to Castle Black. He swears his vows in the weirwood grove north of the Wall, where he calms a band of wildlings with a giant among them in the Old Tongue. Jon makes Leathers master-at-arms of Castle Black, over Bowen Marsh’s objection.',
      },
      status: [
        { episode: 56, chapter: 311, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 56,
          chapter: 311,
          source: 'chapter',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Books only: Jon VI (300) and Melisandre I (303). Known as Black Jack
    // Bulwer, he leads the rangers who take Sam, Aemon and Gilly toward
    // Eastwatch, then one of Jon's three rangings; his head comes back on a
    // spear (A Wiki of Ice and Fire, Jack Bulwer and Chapters 28 and 31).
    'jack-bulwer': {
      relationships: season6Relationships['jack-bulwer'], // #2508
      chronicle: season6Chronicles['jack-bulwer'], // #2508
      role: {
        it: 'Primo Ranger dei Guardiani della notte',
        en: 'First Ranger of the Night’s Watch',
      },
      log: {
        it: 'Lo chiamano Black Jack Bulwer. Guida i ranger che scortano Samwell Tarly, maestro Aemon e Gilly da Castello Nero verso Forte Orientale. Il lord comandante Jon Snow lo manda poi oltre la Barriera con altri due uomini, a capo di una delle tre perlustrazioni che fa partire insieme.',
        en: 'He is known as Black Jack Bulwer. He leads the rangers who escort Samwell Tarly, Maester Aemon and Gilly from Castle Black toward Eastwatch. Lord Commander Jon Snow then sends him beyond the Wall with two other men, at the head of one of three rangings he sends out together.',
      },
      status: [
        { episode: 54, chapter: 300, source: 'chapter', value: 'alive' },
        // Melisandre I (303): his head is found on a spear north of Castle
        // Black, his eyes gone.
        { episode: 55, chapter: 303, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 300,
          source: 'chapter',
          factions: ['nights-watch'],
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
      relationships: season6Relationships['alys-karstark'], // #1964
      chronicle: season6Chronicles['alys-karstark'], // #1973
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
      relationships: season6Relationships.sigorn, // #1964
      chronicle: season6Chronicles.sigorn, // #1973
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
      relationships: season6Relationships['patrek-of-kings-mountain'], // #1964
      chronicle: season6Chronicles['patrek-of-kings-mountain'], // #1973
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
      relationships: season6Relationships['gerrick-kingsblood'], // #1964
      chronicle: season6Chronicles['gerrick-kingsblood'], // #1973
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
    // #1953: Braavos. Show only: her log is "The Door"'s (episode 55).
    // Jaqen gives Arya the task of killing her; Arya watches her play Queen
    // Cersei, and backstage hears that the actress alone of the company
    // drinks rum (Game of Thrones Wiki, Lady Crane and "The Door"). No Dance
    // chapter tells these scenes, so chapter 344 orders every entry.
    'lady-crane': {
      relationships: season6Relationships['lady-crane'], // #1967
      role: {
        it: 'Attrice di una compagnia teatrale di Braavos',
        en: 'Actress in a company of players in Braavos',
      },
      log: {
        it: 'È un’attrice di una compagnia teatrale di Braavos, e interpreta la regina Cersei in uno spettacolo sulla corte di Approdo del Re. Jaqen affida ad Arya il compito di ucciderla. Arya la osserva sul palco e dietro le quinte. In tutta la compagnia, solo l’attrice beve rum.',
        en: 'She is an actress in a company of players in Braavos, and on stage she plays Queen Cersei in a play about the court of King’s Landing. Jaqen gives Arya the task of killing her. Arya watches the actress on stage and backstage. Of the whole company, only the actress drinks rum.',
      },
      status: [
        { episode: 55, chapter: 344, source: 'episode', value: 'alive' },
        // "No One" (episode 58): the waif, come for Arya, kills her in her
        // rooms the morning after the actress shelters Arya (Game of
        // Thrones Wiki, Lady Crane and "No One").
        { episode: 58, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
      chronicle: season6Chronicles['lady-crane'], // #1976
    },
    // #1949: Winterfell and the North. The show's records (Wolkan, Harald
    // Karstark, Lyanna Mormont) are the show's alone: no chapter tells them,
    // so chapter 344 only orders them. The books' records (Wylla Manderly,
    // Barbrey Dustin, Arnolf Karstark) are the books' alone; each one's
    // episode only orders it, as the entries below say. Logs hold what the
    // gate and the scenes before it tell (Game of Thrones Wiki, the season-6
    // episode and character pages; A Wiki of Ice and Fire, the chapter and
    // character pages).
    //
    // Show only: "The Red Woman" (51). He asks Ramsay whether to bury
    // Myranda's body or burn it (Game of Thrones Wiki, Wolkan and "The Red
    // Woman"). The log holds no more: "Home" (52) is past his gate.
    'wolkan': {
      chronicle: season6Chronicles.wolkan, // #1974
      relationships: season6Relationships.wolkan, // #1965
      // His service ends with the Boltons, beaten at Winterfell in "Battle of
      // the Bastards" (59) (#1985). He has no scene after "Home" (52) in the
      // season, so nothing is told of what he does next.
      role: [
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Maestro al servizio di Casa Bolton',
            en: 'Maester in House Bolton’s service',
          },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Maestro al servizio di Casa Bolton fino alla sua sconfitta',
            en: 'Maester in House Bolton’s service until its defeat',
          },
        },
        // Stage 7 (#2550), the show's alone: he brings Jon his letters at
        // Winterfell, "Dragonstone" (episode 61). Chapter 344 only orders it.
        // His affiliation stays "Formerly of House Bolton" (#2573).
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Maestro di Grande Inverno, al servizio di Jon Snow',
            en: 'Maester of Winterfell, serving Jon Snow',
          },
        },
        // Stage 8 (#2633), the show's alone: he crowns Sansa Queen in the North at
        // Winterfell, "The Iron Throne" (episode 73; Game of Thrones Wiki, Wolkan).
        // Chapter 344 only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Maestro di Grande Inverno, al servizio della regina Sansa',
            en: 'Maester of Winterfell, serving Queen Sansa',
          },
        },
      ],
      log: {
        it: 'È il maestro dei Bolton a Grande Inverno. Dopo la morte di Myranda chiede a Ramsay Bolton se seppellirla o bruciarla, ma Ramsay ha altri piani per il corpo.',
        en: 'He is the Boltons’ maester at Winterfell. After Myranda’s death he asks Ramsay Bolton whether to bury her or burn her, but Ramsay has other plans for the body.',
      },
      status: [
        { episode: 51, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          factions: ['house-bolton'],
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          formerFactions: ['house-bolton'],
          value: {
            it: 'Un tempo di Casa Bolton',
            en: 'Formerly of House Bolton',
          },
        },
      ],
    },
    // Show only: "Home" (52) and "Oathbreaker" (53). He turned from the
    // Starks when Robb beheaded his father, counsels the Boltons against
    // Jon Snow, stands by while Ramsay kills Roose, and is at Winterfell when
    // the Smalljon brings Rickon and Osha (Game of Thrones Wiki, Harald
    // Karstark, "Home" and "Oathbreaker"). He dies in "Battle of the
    // Bastards" (59), the show's alone: he leads the Bolton cavalry, which
    // Ramsay's own archers shoot into, and is killed in the press (Game of
    // Thrones Wiki, Harald Karstark and "Battle of the Bastards", Deaths).
    // Chapter 344 orders it.
    'harald-karstark': {
      chronicle: season6Chronicles['harald-karstark'], // #1974
      relationships: season6Relationships['harald-karstark'], // #1965
      role: [
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lord di Karhold, alleato dei Bolton',
            en: 'Lord of Karhold, sworn to the Boltons',
          },
        },
        {
          episode: 59,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lord di Karhold, caduto combattendo per i Bolton',
            en: 'Lord of Karhold, fallen fighting for the Boltons',
          },
        },
      ],
      log: {
        it: 'È il figlio di Rickard Karstark e il nuovo capo di Casa Karstark. Ha voltato le spalle agli Stark quando Robb Stark ha fatto decapitare Rickard, e ora sta con i Bolton. A Grande Inverno consiglia di non lasciare vivo Jon Snow, e non muove un dito quando Ramsay Bolton uccide Roose Bolton. È presente quando Smalljon Umber offre a Ramsay l’alleanza degli Umber.',
        en: 'He is Rickard Karstark’s son and the new head of House Karstark. He turned his back on the Starks when Robb Stark had Rickard beheaded, and now stands with the Boltons. At Winterfell he warns against leaving Jon Snow alive, and does nothing when Ramsay Bolton kills Roose Bolton. He is there when Smalljon Umber offers Ramsay the Umbers’ alliance.',
      },
      status: [
        { episode: 53, chapter: 344, source: 'episode', value: 'alive' },
        { episode: 59, chapter: 344, source: 'episode', value: 'deceased' },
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
      chronicle: season6Chronicles['lyanna-mormont'], // #1974
      relationships: season6Relationships['lyanna-mormont'], // #1965
      role: { it: 'Lady dell’Isola dell’Orso', en: 'Lady of Bear Island' },
      log: {
        it: 'È una bambina di dieci anni e governa l’Isola dell’Orso da quando sua madre, Maege Mormont, è morta combattendo per Robb Stark. Jon Snow, Sansa Stark e Davos Seaworth vanno da lei a chiedere uomini contro Ramsay Bolton. Lyanna li mette alla prova con domande dure, poi promette i sessantadue combattenti che le restano.',
        en: 'She is a girl of ten who has ruled Bear Island since her mother, Maege Mormont, died fighting for Robb Stark. Jon Snow, Sansa Stark and Davos Seaworth come to ask her for men against Ramsay Bolton. Lyanna questions them hard, then pledges the sixty-two fighting men she has left.',
      },
      status: [
        { episode: 57, chapter: 344, source: 'episode', value: 'alive' },
        // Stage 8 (#2633), the show's alone: a wight giant crushes her as she
        // stabs it in the eye, "The Long Night" (episode 70). Chapter 344 only
        // orders it.
        { episode: 70, chapter: 344, source: 'episode', value: 'deceased' },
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
      chronicle: season6Chronicles['wylla-manderly'], // #1974
      relationships: season6Relationships['wylla-manderly'], // #1965
      role: {
        it: 'Nipote di lord Wyman Manderly',
        en: 'Granddaughter of Lord Wyman Manderly',
      },
      log: {
        it: 'È promessa sposa a Piccolo Walder Frey, secondo i patti che hanno riportato Porto Bianco nella pace del re. Quando Davos Seaworth chiede a lord Wyman Manderly di schierarsi con Stannis Baratheon, Wylla prende la parola davanti a tutta la corte per Stannis. Dice che non sposerà Piccolo Walder e ricorda i giuramenti dei Manderly agli Stark, finché sua madre non la porta via dalla sala. Più tardi lord Wyman dice a Davos che Wylla è stata coraggiosa.',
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
    // will not have Ramsay at Barrow Hall; Roose says she was fond of his
    // late son Domeric, whose death she lays at Ramsay's door. Roose brings
    // Theon to her at Barrow Hall (A Wiki of Ice and Fire, Chapter 32 and
    // Barbrey Dustin). Her grudge against Eddard Stark is not in the log:
    // the cached Reek III page does not tell it, and the Ice and Fire Wiki
    // cites it to The Turncloak (313). No role or affiliation step fits
    // it, so it is left to the North's chronicle (owner check: A Wiki of
    // Ice and Fire's Barbrey page, not cached, cites it to Chapter 32).
    'barbrey-dustin': {
      chronicle: season6Chronicles['barbrey-dustin'], // #1974
      relationships: season6Relationships['barbrey-dustin'], // #1965
      role: {
        it: 'Lady di Città delle Tombe, vedova di lord Dustin',
        en: 'Lady of Barrowton, widow of Lord Dustin',
      },
      log: {
        it: 'Ospita i Bolton a Città delle Tombe, ma non vuole Ramsay Bolton nella sua sala. Voleva bene a Domeric, il figlio legittimo di Roose Bolton, e accusa Ramsay della morte di Domeric. Roose le porta Theon Greyjoy, e lei chiede a Roose se Theon sia impazzito.',
        en: 'She hosts the Boltons at Barrowton, but will not have Ramsay Bolton in her hall. She was fond of Domeric, Roose Bolton’s trueborn son, and blames Ramsay for Domeric’s death. Roose brings Theon Greyjoy to her, and she asks Roose whether Theon has gone mad.',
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
    // Books only. Jon I (275): Stannis, who has had no homage from the
    // north save the Karstarks', names him to Jon. Reek I (284): he sits
    // with Ramsay and Hother Umber at the Dreadfort and knows Theon for
    // Stark's ward. Reek III (304): Roose tells Ramsay the Karstarks mean to
    // betray Stannis. The Sacrifice (334): he joins the snowbound king at
    // the crofters' village with his men (A Wiki of Ice and Fire, Chapters
    // 3, 12, 32 and 62 and Arnolf Karstark). The log holds what 284 tells;
    // the rest are role steps, each ordered as its record is.
    'arnolf-karstark': {
      chronicle: season6Chronicles['arnolf-karstark'], // #1974
      relationships: season6Relationships['arnolf-karstark'], // #1965
      role: [
        {
          episode: 53,
          chapter: 284,
          source: 'chapter',
          value: { it: 'Castellano di Karhold', en: 'Castellan of Karhold' },
        },
        // No season-6 episode lists Reek III: 55, at the same point of the
        // stage, orders it.
        {
          episode: 55,
          chapter: 304,
          source: 'chapter',
          value: {
            it: 'Castellano di Karhold, in segreto alleato dei Bolton contro Stannis Baratheon',
            en: 'Castellan of Karhold, secretly allied with the Boltons against Stannis Baratheon',
          },
        },
        // "Book of the Stranger" (54) is the first episode to list The
        // Sacrifice.
        {
          episode: 54,
          chapter: 334,
          source: 'chapter',
          value: {
            it: 'Castellano di Karhold, al campo di Stannis Baratheon e in segreto alleato dei Bolton',
            en: 'Castellan of Karhold, in Stannis Baratheon’s camp and secretly allied with the Boltons',
          },
        },
      ],
      log: {
        it: 'È lo zio di Rickard Karstark e governa Karhold. Stannis Baratheon conta sui Karstark, l’unica casa del Nord che gli abbia reso omaggio. Alla Forte Terrore siede con Ramsay Bolton e Hother Umber, e riconosce in Theon Greyjoy il pupillo degli Stark.',
        en: 'He is Rickard Karstark’s uncle and holds Karhold. Stannis Baratheon counts on the Karstarks, the one northern house to have done him homage. At the Dreadfort he sits with Ramsay Bolton and Hother Umber, and knows Theon Greyjoy for the Starks’ ward.',
      },
      status: [
        { episode: 53, chapter: 284, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 53,
          chapter: 284,
          source: 'chapter',
          value: { it: 'Casa Karstark', en: 'House Karstark' },
        },
      ],
    },
    // #1949 end.
    // #1951: beyond the Wall.
    // Show only. The gate texts hold what "The Door" (episode 55) shows:
    // Bran's vision of the children of the forest turning a captive man
    // into the first White Walker, the mark he leaves on Bran's arm in
    // another vision, and his march on the cave (Game of Thrones Wiki,
    // Night King and "The Door").
    // That the captive man is the Night King himself is left out: the
    // wiki says the episode leaves it unclear, and only the "Inside the
    // Episode" featurette states it.
    'night-king': {
      relationships: season6Relationships['night-king'], // #1966
      chronicle: season6Chronicles['night-king'], // #1975
      role: {
        it: 'Capo degli Estranei e dell’esercito dei morti',
        en: 'Leader of the White Walkers and the army of the dead',
      },
      log: {
        it: 'Guida gli Estranei e l’esercito dei morti oltre la Barriera. In una visione del passato lontano, Bran Stark vede i figli della foresta legare un uomo a un albero-diga e trasformarlo nel primo Estraneo. In un’altra visione Bran gli si avvicina troppo, e lui lo afferra per il braccio e gli lascia un segno. Grazie a quel segno trova la grotta dove Bran si nasconde e ci porta il suo esercito.',
        en: 'He leads the White Walkers and the army of the dead beyond the Wall. In a vision of the distant past, Bran Stark sees the children of the forest bind a man to a weirwood and turn him into the first White Walker. In another vision Bran comes too close to him, and he grabs Bran’s arm and leaves a mark on it. The mark lets him find the cave where Bran is hiding, and he brings his army there.',
      },
      status: [
        { episode: 55, chapter: 344, source: 'episode', value: 'alive' },
        // Stage 8 (#2633), the show's alone: Arya stabs him with her Valyrian
        // steel dagger and he shatters, "The Long Night" (episode 70). Chapter
        // 344 only orders it.
        { episode: 70, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: { it: 'Estranei', en: 'White Walkers' },
        },
      ],
    },
    // #1951 end.
    // #1955: Meereen and the Dothraki. Moro is the show's alone; Quentyn
    // Martell, the Tattered Prince and Skahaz mo Kandaq are the books'
    // alone. A book-only record's episode only orders it: the first
    // season-6 episode whose "In the books" list names its gate chapter or,
    // where none does, the one at the same point of the stage (51 + 10 ×
    // (chapter − 272) ÷ 73, rounded down); a later step never takes an
    // episode before its record's. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-meereen.md`.
    //
    // Show only: his log is "The Red Woman"'s (episode 51). Two of his
    // riders bring him Daenerys as a gift; he means to rape her until she
    // says she is Khal Drogo's widow, then frees her and gives his word
    // that no one will harm her; she asks to go back to Meereen, and his
    // wife tells her a khal's widow must stay with the dosh khaleen in
    // Vaes Dothrak (Game of Thrones Wiki, Moro and "The Red Woman"). No
    // Dance chapter tells it, so chapter 344 orders every entry.
    'moro': {
      relationships: season6Relationships.moro, // #1968
      chronicle: season6Chronicles.moro, // #1977
      role: {
        it: 'Khal a capo di un khalasar dothraki',
        en: 'Khal at the head of a Dothraki khalasar',
      },
      log: {
        it: 'Due dei suoi cavalieri gli portano in dono Daenerys, prigioniera. Moro vuole prenderla con la forza, finché Daenerys non gli dice di essere la vedova di khal Drogo. Allora le libera le mani e le dà la sua parola che nessuno le farà del male. Daenerys chiede di essere riportata a Meereen, ma la vedova di un khal deve passare il resto dei suoi giorni tra le dosh khaleen, a Vaes Dothrak.',
        en: 'Two of his riders bring him Daenerys as a gift, a captive. Moro means to force himself on her, until Daenerys tells him she is Khal Drogo’s widow. Then he frees her hands and gives his word that no one will harm her. Daenerys asks to be taken back to Meereen, but a khal’s widow must spend the rest of her days among the dosh khaleen in Vaes Dothrak.',
      },
      status: [
        { episode: 51, chapter: 344, source: 'episode', value: 'alive' },
        // "Book of the Stranger" (episode 54): Daenerys tips the braziers
        // over in the temple of the dosh khaleen and he burns with the
        // other khals (Game of Thrones Wiki, Moro and the episode's
        // Deaths).
        { episode: 54, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          value: { it: 'Khalasar di Moro', en: 'Moro’s khalasar' },
        },
      ],
    },
    // Books only: his log is The Merchant's Man's (278). He is the Prince of
    // Dorne's son, sent by his father to Daenerys, whom he means to marry;
    // corsairs kill three of his companions on the way, and in Volantis,
    // disguised as a wine merchant's servant, he finds one ship that will
    // take him, whose captain he does not trust (A Wiki of Ice and Fire,
    // Chapter 6).
    'quentyn-martell': {
      relationships: season6Relationships['quentyn-martell'], // #1968
      chronicle: season6Chronicles['quentyn-martell'], // #1977
      role: [
        {
          episode: 51,
          chapter: 278,
          source: 'chapter',
          value: {
            it: 'Figlio di Doran Martell, in viaggio per sposare Daenerys',
            en: 'Doran Martell’s son, travelling to marry Daenerys',
          },
        },
        // The Windblown (Chapter 25, site 297): he and his two companions
        // have joined the sellsword company under false names to reach
        // Slaver's Bay. No season-6 episode lists the chapter; 54, at the
        // same point of the stage, orders it.
        {
          episode: 54,
          chapter: 297,
          source: 'chapter',
          value: {
            it: 'Arruolato sotto falso nome nella Compagnia del Vento per raggiungere Daenerys',
            en: 'Enlisted in the Windblown under a false name to reach Daenerys',
          },
        },
        // Daenerys VII (Chapter 43, site 315): he tells her who he is and
        // shows her a marriage pact between Dorne and her house, and she
        // refuses to marry him. Ordered at 56 in the same way.
        {
          episode: 56,
          chapter: 315,
          source: 'chapter',
          value: {
            it: 'Figlio del principe di Dorne, respinto da Daenerys come marito',
            en: 'Son of the Prince of Dorne, turned down by Daenerys as a husband',
          },
        },
      ],
      log: {
        it: 'È il figlio di Doran Martell, il principe di Dorne, che lo manda da Daenerys a Meereen. Quentyn intende sposarla. Durante il viaggio per mare un attacco di corsari uccide tre dei suoi compagni. A Volantis si finge il servo di un mercante di vino e cerca una nave per Meereen, ma con la guerra alle porte quasi nessuno vuole andarci. L’unico capitano disposto a portarlo chiede tre volte il prezzo, e Quentyn è certo che voglia ucciderlo o venderlo come schiavo. Pensa anche di tornare a Dorne, ma sente di dover obbedire al padre.',
        en: 'He is the son of Doran Martell, the Prince of Dorne, who sends him to Daenerys in Meereen. Quentyn means to marry her. On the voyage an attack by corsairs kills three of his companions. In Volantis he poses as a wine merchant’s servant and looks for a ship to Meereen, but with war coming hardly anyone will sail there. The one captain willing to take him asks three times the fare, and Quentyn is sure the man means to kill or enslave him. He thinks of going back to Dorne, but feels he must obey his father.',
      },
      status: [
        { episode: 51, chapter: 278, source: 'chapter', value: 'alive' },
        // The Queen's Hand (Chapter 70, site 342): he dies in the queen's
        // bed three days after Rhaegal's fire burns him in the dragons' pit
        // (The Dragontamer, Chapter 68, 340), and the chapter is the first
        // to tell his death (A Wiki of Ice and Fire, Chapters 68 and 70).
        // "No One" (58), which lists Chapter 70, only orders it.
        { episode: 58, chapter: 342, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 278,
          source: 'chapter',
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only: his log is The Windblown's (297). A Pentoshi noble, he
    // leads the Windblown for Yunkai against Astapor, and before the march
    // on Meereen picks some of his Westerosi men to feign desertion to
    // Daenerys, so the company stands with the winners either way (A Wiki
    // of Ice and Fire, Chapter 25 and Tattered Prince).
    'tattered-prince': {
      relationships: season6Relationships['tattered-prince'], // #1968
      chronicle: season6Chronicles['tattered-prince'], // #1977
      role: {
        it: 'Capitano della Compagnia del Vento',
        en: 'Captain of the Windblown',
      },
      log: {
        it: 'È un nobile di Pentos e guida la Compagnia del Vento, una compagnia di mercenari al soldo di Yunkai, contro Astapor. Prima della marcia su Meereen sceglie alcuni dei suoi uomini venuti da Westeros e li manda a fingere di disertare per passare dalla parte di Daenerys. Così la compagnia starà con i vincitori, chiunque vinca.',
        en: 'He is a nobleman of Pentos who leads the Windblown, a sellsword company in the pay of Yunkai, against Astapor. Before the march on Meereen he picks some of his men from Westeros and sends them to pose as deserters to Daenerys’s side. That way the company will stand with the winners, whoever wins.',
      },
      status: [
        { episode: 54, chapter: 297, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 297,
          source: 'chapter',
          value: { it: 'Compagnia del Vento', en: 'Windblown' },
        },
      ],
    },
    // Books only: his log holds what Daenerys I to IV (274 to 295) tell. He
    // shaves his head to show he has left the old Meereen behind, and his
    // followers do the same; at the queen's command he founds a city watch
    // of shaven men and freedmen in brass masks against the Sons of the
    // Harpy, and he urges her to answer the Harpy's killings with blood (A
    // Wiki of Ice and Fire, Chapters 2, 11, 16 and 23, and Skahaz mo Kandaq).
    'skahaz-mo-kandaq': {
      relationships: season6Relationships['skahaz-mo-kandaq'], // #1968
      chronicle: season6Chronicles['skahaz-mo-kandaq'], // #1977
      role: [
        {
          episode: 58,
          chapter: 295,
          source: 'chapter',
          value: {
            it: 'Comandante della guardia cittadina di Meereen',
            en: 'Commander of Meereen’s city watch',
          },
        },
        // Daenerys VIII (Chapter 50, site 322): Hizdahr has dismissed him and
        // given the city watch to his own cousin, Marghaz (A Wiki of Ice and Fire, Chapter 50).
        // "Book of the Stranger" (54) lists the chapter, but a step takes
        // no episode before its record's, so 58 orders it.
        {
          episode: 58,
          chapter: 322,
          source: 'chapter',
          value: {
            it: 'Ex comandante della guardia cittadina di Meereen, destituito da Hizdahr',
            en: 'Former commander of Meereen’s city watch, dismissed by Hizdahr',
          },
        },
        // The Queen's Hand (Chapter 70, site 342): with Hizdahr held, he
        // keeps the city secure for Ser Barristan, who heads a council
        // ruling it as the queen's Hand (A Wiki of Ice and Fire, Chapters
        // 67 and 70). "No One" (58), which lists the chapter, orders it.
        {
          episode: 58,
          chapter: 342,
          source: 'chapter',
          value: {
            it: 'Alleato di ser Barristan, tiene Meereen fino al ritorno della regina',
            en: 'Ser Barristan’s ally, holding Meereen until the queen returns',
          },
        },
      ],
      log: {
        it: 'È uno dei nobili di Meereen al servizio della regina Daenerys. Si è rasato il capo per mostrare di aver lasciato indietro la vecchia Meereen, e i suoi seguaci hanno fatto lo stesso. Per ordine della regina fonda una guardia cittadina di uomini rasati e liberti, con maschere di ottone, per dare la caccia ai Figli dell’Arpia. Insiste perché la regina risponda col sangue alle uccisioni dell’Arpia.',
        en: 'He is one of the nobles of Meereen who serve Queen Daenerys. He has shaved his head to show he has left the old Meereen behind, and his followers have done the same. At the queen’s command he founds a city watch of shaven-headed men and freedmen, masked in brass, to hunt the Sons of the Harpy. He presses the queen to answer the Harpy’s killings with blood.',
      },
      status: [
        { episode: 58, chapter: 295, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 58,
          chapter: 295,
          source: 'chapter',
          value: {
            it: 'Al servizio di Daenerys Targaryen',
            en: 'Daenerys Targaryen’s service',
          },
        },
      ],
    },
    // #1957: Tyrion's road and the Golden Company. Every record is the books'
    // alone; its episode only orders it, as the header says. Logs hold what the
    // gate chapter and the chapters before it tell (A Wiki of Ice and Fire, the
    // chapter pages and each character's page).
    //
    // Books only. The log is Tyrion III's (280), the gate. His own name is
    // told first in Tyrion V (Chapter 18, site 290), where Tyrion names him;
    // The Lost Lord (Chapter 24, 296) has him rejoin the Golden Company, and
    // The Griffin Reborn (Chapter 61, 333) retake his family's castle. The
    // greyscale he hides (296, 333) is his secret and changes no field. No
    // text before 290 says who he is, and the id and name stay "Griff".
    'griff': {
      chronicle: season6Chronicles.griff, // #1978
      relationships: season6Relationships.griff, // #1969
      role: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: {
            it: 'Mercenario a capo di un gruppo in viaggio verso Daenerys Targaryen',
            en: 'Sellsword leading a party to Daenerys Targaryen',
          },
        },
        {
          episode: 53,
          chapter: 290,
          source: 'chapter',
          value: {
            it: 'Jon Connington, lord in esilio ed ex Primo Cavaliere del re',
            en: 'Jon Connington, exiled lord and former Hand of the King',
          },
        },
        {
          episode: 54,
          chapter: 296,
          source: 'chapter',
          value: {
            it: 'Jon Connington, lord in esilio, di nuovo con la Compagnia Dorata',
            en: 'Jon Connington, exiled lord, back with the Golden Company',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Jon Connington, tornato padrone del Posatoio del Grifone',
            en: 'Jon Connington, master of Griffin’s Roost again',
          },
        },
      ],
      log: {
        it: 'Aspetta a Ghoyan Drohe su una barca pronta a scendere il Rhoyne. Haldon e Duck gli portano Tyrion Lannister, e una lettera di Illyrio Mopatis gli racconta che cosa ha fatto il nano. Tyrion promette di servire Daenerys Targaryen, ma Griff non si fida e lo avverte di tenere a freno la lingua. È stato Griff a nominare Duck cavaliere, e Tyrion dubita che sia un mercenario qualunque.',
        en: 'He waits at Ghoyan Drohe on a boat ready to go down the Rhoyne. Haldon and Duck bring Tyrion Lannister to him, and a letter from Illyrio Mopatis tells him what the dwarf has done. Tyrion promises to serve Daenerys Targaryen, but Griff does not trust Tyrion and warns him to guard his tongue. It was Griff who knighted Duck, and Tyrion doubts that Griff is an ordinary sellsword.',
      },
      status: [
        { episode: 52, chapter: 280, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: { it: 'Gruppo di Griff', en: 'Griff’s party' },
        },
        {
          episode: 53,
          chapter: 290,
          source: 'chapter',
          value: {
            it: 'Casa Connington, in esilio',
            en: 'House Connington, in exile',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: { it: 'Casa Connington', en: 'House Connington' },
        },
      ],
    },
    // Books only. The log is Tyrion III's (280). In The Griffin Reborn (333)
    // the castle's maester is dead and he does a maester's work there.
    'haldon': {
      chronicle: season6Chronicles.haldon, // #1978
      relationships: season6Relationships.haldon, // #1969
      role: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: {
            it: 'Mezzo maestro del gruppo di Griff',
            en: 'Halfmaester of Griff’s party',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Fa le veci del maestro al Posatoio del Grifone',
            en: 'Acting maester of Griffin’s Roost',
          },
        },
      ],
      log: {
        it: 'Ha studiato alla Cittadella, ma non ha forgiato abbastanza anelli per diventare maestro. Con Duck raggiunge la lettiga di Illyrio Mopatis per accompagnare Tyrion Lannister fino al fiume. Durante il viaggio Haldon e Tyrion si mettono alla prova a vicenda su ciò che hanno imparato dai libri.',
        en: 'He studied at the Citadel but did not earn enough links to become a maester. With Duck he meets Illyrio Mopatis’s litter, to take Tyrion Lannister on to the river. On the way Haldon and Tyrion each test what the other has learned from books.',
      },
      status: [
        { episode: 52, chapter: 280, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: { it: 'Gruppo di Griff', en: 'Griff’s party' },
        },
      ],
    },
    // Books only. The log is Tyrion III's (280), where he tells Tyrion his
    // story; the boy stays unnamed. The Griffin Reborn (333) has him arrive as
    // the first of the prince's Kingsguard: the prince is told at 290.
    'duck': {
      chronicle: season6Chronicles.duck, // #1978
      relationships: season6Relationships.duck, // #1969
      role: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: {
            it: 'Cavaliere del gruppo di Griff',
            en: 'Knight of Griff’s party',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Primo cavaliere della Guardia reale del principe Aegon',
            en: 'First knight of Prince Aegon’s Kingsguard',
          },
        },
      ],
      log: {
        it: 'Figlio di un fabbro dell’Altopiano, ha spezzato le braccia all’erede del suo lord, che gli aveva preso la spada, ed è fuggito oltre il mare Stretto. È entrato nella Compagnia Dorata come apprendista fabbro. Griff ha preso con sé Duck per insegnare l’uso delle armi a un ragazzo, e un anno dopo ha nominato Duck cavaliere. Da allora Duck si fa chiamare ser Rolly Duckfield, dalle anatre che c’erano nel campo quel giorno.',
        en: 'A blacksmith’s son from the Reach, he broke the arms of his lord’s heir, who had taken his sword, and fled across the narrow sea. He joined the Golden Company as an apprentice smith. Griff took Duck on to teach a boy to fight, and knighted Duck a year later. Duck has called himself Ser Rolly Duckfield since then, after the ducks in the field that day.',
      },
      status: [
        { episode: 52, chapter: 280, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 52,
          chapter: 280,
          source: 'chapter',
          value: { it: 'Gruppo di Griff', en: 'Griff’s party' },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Guardia reale del principe Aegon',
            en: 'Prince Aegon’s Kingsguard',
          },
        },
      ],
    },
    // Books only. The log holds what Tyrion IV to VI (286 to 294) tell. The
    // Griffin Reborn (333) has her in the stormlands. No chapter says who she
    // was before, so nothing here suggests an answer.
    'lemore': {
      chronicle: season6Chronicles.lemore, // #1978
      relationships: season6Relationships.lemore, // #1969
      role: [
        {
          episode: 54,
          chapter: 294,
          source: 'chapter',
          value: {
            it: 'Septa del gruppo di Griff',
            en: 'Septa of Griff’s party',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Septa giunta nelle terre della tempesta con la Compagnia Dorata',
            en: 'Septa come to the stormlands with the Golden Company',
          },
        },
      ],
      log: {
        it: 'Sulla barca di Griff insegna la Fede dei Sette al ragazzo che viaggia con loro, e ogni mattina fa il bagno nel fiume. Quando Tyrion Lannister viene ripescato dal Rhoyne, lei gli fa uscire l’acqua dai polmoni. A Selhorys si toglie le vesti da septa e si traveste da figlia di un mercante, per non far pensare a Westeros. Tyrion non riesce a capire chi sia davvero.',
        en: 'On Griff’s boat she teaches the Faith of the Seven to the boy who travels with them, and she bathes in the river every morning. When Tyrion Lannister is pulled out of the Rhoyne, she forces the water from his lungs. In Selhorys she takes off her septa’s robes and dresses as a merchant’s daughter, so that nobody thinks of Westeros. Tyrion cannot work out who she really is.',
      },
      status: [
        { episode: 54, chapter: 294, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 294,
          source: 'chapter',
          value: { it: 'Gruppo di Griff', en: 'Griff’s party' },
        },
      ],
    },
    // Books only. Tyrion V (290) tells who he is said to be and Tyrion VI (294)
    // has him tell the story of the swap; both come before the gate, so the
    // texts may say it. They say "presented as" and "by his own account": no
    // chapter proves it. The Griffin Reborn (333) has him land in the
    // stormlands.
    'young-griff': {
      chronicle: season6Chronicles['young-griff'], // #1978
      relationships: season6Relationships['young-griff'], // #1969
      role: [
        {
          episode: 54,
          chapter: 296,
          source: 'chapter',
          value: {
            it: 'Presentato come il principe Aegon Targaryen, figlio di Rhaegar',
            en: 'Presented as Prince Aegon Targaryen, Rhaegar’s son',
          },
        },
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          value: {
            it: 'Presentato come il principe Aegon Targaryen, sbarcato nelle terre della tempesta',
            en: 'Presented as Prince Aegon Targaryen, landed in the stormlands',
          },
        },
      ],
      log: {
        it: 'È cresciuto di nascosto a Essos ed è passato per il figlio di Griff. Racconta che Varys lo ha scambiato nella culla con un altro neonato prima del sacco di Approdo del Re. Al campo della Compagnia Dorata Griff lo presenta agli ufficiali come il figlio del principe Rhaegar. Il giovane propone di salpare subito per Westeros, invece di raggiungere Daenerys Targaryen, e gli ufficiali accettano.',
        en: 'He grew up in hiding in Essos and passed as Griff’s son. He says that Varys swapped him in the cradle for another baby before the sack of King’s Landing. In the Golden Company’s camp Griff presents him to the officers as Prince Rhaegar’s son. The young man proposes to sail for Westeros at once instead of joining Daenerys Targaryen, and the officers agree.',
      },
      status: [
        { episode: 54, chapter: 296, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 296,
          source: 'chapter',
          value: {
            it: 'Casa Targaryen, a suo dire',
            en: 'House Targaryen, by his own account',
          },
        },
      ],
    },
    // Books only. The log is Tyrion VII's (299), her one scene.
    'widow-of-the-waterfront': {
      chronicle: season6Chronicles['widow-of-the-waterfront'], // #1978
      relationships: season6Relationships['widow-of-the-waterfront'], // #1969
      role: {
        it: 'Donna d’affari di Volantis, un tempo schiava',
        en: 'Businesswoman of Volantis, once a slave',
      },
      log: {
        it: 'Un triarca di Volantis l’ha comprata come schiava, l’ha liberata e l’ha sposata. Da quando il marito è morto, lei ne gestisce i moli e i magazzini da un tavolo della Casa del Mercante. Jorah Mormont le chiede un passaggio per raggiungere Daenerys Targaryen. Lei indica a Jorah e al suo prigioniero, Tyrion Lannister, una nave diretta a Qarth, e affida loro un messaggio per la regina: gli schiavi di Volantis la aspettano.',
        en: 'A triarch of Volantis bought her as a slave, freed her and married her. Since her husband died she has run his docks and storehouses from a table at the Merchant’s House. Jorah Mormont asks her for passage to Daenerys Targaryen. She points Jorah and his captive, Tyrion Lannister, to a ship bound for Qarth, and gives them a message for the queen: the slaves of Volantis are waiting for her.',
      },
      status: [
        { episode: 55, chapter: 299, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 299,
          source: 'chapter',
          value: { it: 'Volantis', en: 'Volantis' },
        },
      ],
    },
    // Books only. The log is Tyrion VIII's (305). Tyrion IX (Chapter 40, 312)
    // has him swept overboard, and The Iron Suitor (Chapter 56, 328) has the
    // Iron Fleet find him alive; its captain is not named here.
    'moqorro': {
      chronicle: season6Chronicles.moqorro, // #1978
      relationships: season6Relationships.moqorro, // #1969
      role: [
        {
          episode: 55,
          chapter: 305,
          source: 'chapter',
          value: {
            it: 'Sacerdote rosso mandato in aiuto di Daenerys Targaryen',
            en: 'Red priest sent to Daenerys Targaryen',
          },
        },
        {
          episode: 56,
          chapter: 312,
          source: 'chapter',
          value: {
            it: 'Sacerdote rosso, caduto in mare durante una tempesta',
            en: 'Red priest, swept overboard in a storm',
          },
        },
        {
          episode: 57,
          chapter: 328,
          source: 'chapter',
          value: {
            it: 'Sacerdote rosso a bordo della Flotta di Ferro',
            en: 'Red priest aboard the Iron Fleet',
          },
        },
      ],
      log: {
        it: 'Il tempio rosso di Volantis lo ha mandato in aiuto di Daenerys Targaryen. Guida le preghiere della sera sulla nave che trasporta Tyrion Lannister e Jorah Mormont. Dice di leggere il futuro nelle fiamme e racconta a Tyrion di averci visto dei draghi, con Tyrion in mezzo a loro.',
        en: 'The red temple of Volantis has sent him to help Daenerys Targaryen. He leads the evening prayers on the ship that carries Tyrion Lannister and Jorah Mormont. He says he reads the future in the flames, and tells Tyrion he has seen dragons in them, with Tyrion in their midst.',
      },
      status: [
        { episode: 55, chapter: 305, source: 'chapter', value: 'alive' },
        { episode: 56, chapter: 312, source: 'chapter', value: 'missing' },
        { episode: 57, chapter: 328, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 305,
          source: 'chapter',
          value: {
            it: 'Tempio rosso di Volantis',
            en: 'Red temple of Volantis',
          },
        },
      ],
    },
    // Books only. The log is Tyrion X's (319). Tyrion XI (Chapter 57, 329)
    // opens with him dying of the bloody flux, and its synopsis leaves him
    // dying. The reader first hears that he is dead in The Spurned Suitor
    // (Chapter 60, 332), from the Tattered Prince to Quentyn (Game of
    // Thrones Wiki, Yezzan zo Qaggaz, "In the books"; the German Ice and
    // Fire wiki's synopsis). The last role ends the illness.
    'yezzan-zo-qaggaz': {
      chronicle: season6Chronicles['yezzan-zo-qaggaz'], // #1978
      relationships: season6Relationships['yezzan-zo-qaggaz'], // #1969
      role: [
        {
          episode: 57,
          chapter: 319,
          source: 'chapter',
          value: {
            it: 'Saggio Padrone di Yunkai',
            en: 'Wise Master of Yunkai',
          },
        },
        {
          episode: 58,
          chapter: 329,
          source: 'chapter',
          value: {
            it: 'Saggio Padrone di Yunkai, malato di dissenteria',
            en: 'Wise Master of Yunkai, ill with the bloody flux',
          },
        },
        {
          episode: 59,
          chapter: 332,
          source: 'chapter',
          value: {
            it: 'Saggio Padrone di Yunkai',
            en: 'Wise Master of Yunkai',
          },
        },
      ],
      log: {
        it: 'È così grasso che non riesce a stare in piedi, e raccoglie schiavi dal corpo fuori dal comune. Al mercato degli schiavi davanti a Meereen supera l’offerta di un capitano mercenario per Tyrion Lannister e una nana che viaggia con lui, poi compra anche Jorah Mormont. La sera i due nani giostrano per i suoi ospiti. Il suo sorvegliante lo descrive come un padrone gentile.',
        en: 'He is so fat that he cannot stand, and he collects slaves with unusual bodies. At the slave market outside Meereen he outbids a sellsword captain for Tyrion Lannister and a dwarf girl who travels with him, then buys Jorah Mormont too. That evening the two dwarfs joust for his guests. His overseer calls him a kindly master.',
      },
      status: [
        { episode: 57, chapter: 319, source: 'chapter', value: 'alive' },
        { episode: 59, chapter: 332, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 319,
          source: 'chapter',
          value: { it: 'Saggi Padroni', en: 'Wise Masters' },
        },
      ],
    },
    // Books only. The log holds what Daenerys V of A Storm of Swords (201),
    // Daenerys VI and VIII (308, 322) and Tyrion X and XI (319, 329) tell.
    'ben-plumm': {
      chronicle: season6Chronicles['ben-plumm'], // #1978
      relationships: season6Relationships['ben-plumm'], // #1969
      role: {
        it: 'Comandante dei Secondi Figli, al soldo di Yunkai',
        en: 'Commander of the Second Sons, in Yunkai’s pay',
      },
      log: {
        it: 'Conosciuto come Ben il Marrone, è un mercenario non più giovane che si vanta di avere una goccia di sangue Targaryen. Ha servito Daenerys Targaryen a Meereen, poi è passato a Yunkai con la sua compagnia. Al mercato degli schiavi ha provato invano a comprare Tyrion Lannister. Quando Tyrion fugge con Jorah Mormont fino alle tende della compagnia, Plumm accetta di accoglierli.',
        en: 'Known as Brown Ben, he is an ageing sellsword who boasts of a drop of Targaryen blood. He served Daenerys Targaryen in Meereen, then went over to Yunkai with his company. At the slave market he tried in vain to buy Tyrion Lannister. When Tyrion escapes with Jorah Mormont to the company’s tents, Plumm agrees to take them in.',
      },
      status: [
        { episode: 58, chapter: 329, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 58,
          chapter: 329,
          source: 'chapter',
          value: { it: 'Secondi Figli', en: 'Second Sons' },
        },
      ],
    },
    // Books only. The log holds what The Lost Lord (296) and The Griffin
    // Reborn (333) tell.
    'harry-strickland': {
      chronicle: season6Chronicles['harry-strickland'], // #1978
      relationships: season6Relationships['harry-strickland'], // #1969
      role: {
        it: 'Capitano generale della Compagnia Dorata',
        en: 'Captain-general of the Golden Company',
      },
      log: {
        it: 'Il suo bisnonno perse le terre in una ribellione dei Blackfyre, e lui è nato e cresciuto nella Compagnia Dorata. È più abile con i contratti che in battaglia, e si lamenta delle vesciche ai piedi. Dopo lo sbarco nelle terre della tempesta consiglia di fermarsi al Posatoio del Grifone finché la compagnia non si sarà riunita, ma gli altri decidono di marciare su Capo Tempesta.',
        en: 'His great-grandfather lost his lands in a Blackfyre rebellion, and he was born and raised in the Golden Company. He is better with contracts than in battle, and complains of the blisters on his feet. After the landing in the stormlands he advises waiting at Griffin’s Roost until the company has gathered, but the others decide to march on Storm’s End.',
      },
      status: [
        { episode: 59, chapter: 333, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 59,
          chapter: 333,
          source: 'chapter',
          factions: ['golden-company'],
          value: { it: 'Compagnia Dorata', en: 'Golden Company' },
        },
      ],
    },
    // #1957 end.
  },
  entries: [
    // #1945: King's Landing.
    // Show: "The Red Woman" (episode 51), where the High Sparrow stops her
    // striking Queen Margaery and says aloud that Septa Unella at times
    // takes her devotion too far; the Game of Thrones Wiki's Unella page
    // says season 5 never names her on screen and the season-6 premiere is
    // the first to. Books: Cersei I of A Dance with Dragons (Chapter 54,
    // site 326), where Cersei tells Unella that she wishes to confess (A
    // Wiki of Ice and Fire, Unella and Chapter 54; the line itself is not
    // quoted, so the pin is unverified). Cersei X of A Feast for Crows (269)
    // lists her as appearing, with Margaery's wish to claw her eyes out
    // (owner check: whether a quoted line names her there).
    // Tint: violet (#1981); ivory, the ink itself, did not show on her
    // drawing's accent.
    {
      id: 'unella',
      kind: 'character',
      revealedAtEpisode: 51,
      revealedAtChapter: 326,
      name: { it: 'Unella', en: 'Unella' },
      summary: {
        it: 'Una septa della Fede che sorveglia i prigionieri nelle celle del Grande Tempio di Baelor e li spinge a confessare.',
        en: 'A septa of the Faith who guards the prisoners in the cells of the Great Sept of Baelor and presses them to confess.',
      },
      visual: { art: 'unella', tint: 'violet' },
    },
    // Books: Cersei II of A Dance with Dragons (Chapter 65, site 337), where
    // Qyburn introduces him to Cersei as Ser Robert Strong: "Ser Robert has
    // taken a holy vow of silence" (A Wiki of Ice and Fire, Robert Strong).
    // Feast's Cersei VII (258) and X (269) have Qyburn speak of an unnamed
    // champion. The show never says the name: its
    // giant knight of "Mother's Mercy" is Gregor Clegane's record. Episode
    // 50, which adapts Cersei II, only orders him.
    // Tint (#1981): from ivory, the ink itself, which did not show on his
    // helm's plumes, to `azure`.
    {
      id: 'robert-strong',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 337,
      name: { it: 'Robert Strong', en: 'Robert Strong' },
      summary: {
        it: 'Un cavaliere gigantesco della Guardia reale che non mostra mai il volto, campione della regina Cersei.',
        en: 'A giant knight of the Kingsguard who never shows his face, Queen Cersei’s champion.',
      },
      visual: { art: 'robert-strong', tint: 'azure' },
    },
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
    // Books: Jon VIII (site chapter 311), where Bowen Marsh asks Jon about
    // "this savage Leathers as our master-at-arms" (A Wiki of Ice and Fire,
    // Leathers, quotes, citing Chapter 39). He is first seen in Jon VII
    // (307), named there in narration on the pages read (owner check). The
    // show has no Leathers.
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
    // Books: Jon VI (site chapter 300), where Jon sends out three rangings
    // and one is Black Jack Bulwer's (A Wiki of Ice and Fire, Chapter 28).
    // He is first seen in Jon VII of A Storm of Swords (208) and leads Sam's
    // escort in A Feast for Crows (231) and A Dance with Dragons (279); no
    // page read quotes his name in dialogue, so the record takes the safe
    // later chapter, the one his First Ranger's seat opens at (owner check,
    // #2508). Only the book's appendix calls him First Ranger. The show has
    // him in "The Mountain and the Viper" (episode 38), where he dies at
    // Mole's Town, and names him only in dialogue no synopsis gives (Grenn's
    // "Black Jack", in the Game of Thrones Wiki's quotes; the wiki's prose
    // and the episode's synopsis never name him, and "Bulwer" is the books'
    // conjecture there): pending, so the record stays the books' alone.
    // Italian: the Italian Game of Thrones Wiki's page is titled Jack
    // Bulwer; not checked against a printed Mondadori edition.
    {
      id: 'jack-bulwer',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 300,
      name: { it: 'Jack Bulwer', en: 'Jack Bulwer' },
      summary: {
        it: 'Un ranger dei Guardiani della notte, a capo di una delle perlustrazioni che Jon Snow manda oltre la Barriera.',
        en: 'A ranger of the Night’s Watch who leads one of the rangings Jon Snow sends beyond the Wall.',
      },
      visual: { art: 'jack-bulwer', tint: 'teal' },
    },
    // Books: Jon X (site chapter 321), Melisandre at the wedding: "Alys, do
    // you swear to share your fire with Sigorn" (A Wiki of Ice and Fire,
    // Alys Karstark, quotes, citing Chapter 49). She arrives in Jon IX
    // (316), where no quote read says her name (owner check); earlier books
    // only mention her. The show names an Alys Karstark in season 7, past
    // the stage, so the record is the books' alone for now (owner check).
    // Italian: the name is kept.
    // Tint: orange, the flames of the wedding ditch her drawing shows
    // (#1948).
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
      visual: { art: 'alys-karstark', tint: 'orange' },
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
    // feels he would have made a better match" (A Wiki of Ice and Fire,
    // Patrek of King's Mountain, quotes, citing Chapter 49). He arrives with
    // Queen Selyse in Jon IX (316), where no quote read says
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
      // Patrek is also Jason Mallister’s son; the Mountain is Gregor Clegane.
      shortNames: { drop: ['Patrek', 'Mountain', 'Montagna'] },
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
    // show has no Gerrick. Italian: the form of the Italian Game of Thrones
    // Wiki's Casa Barbarossa page (#2111), not checked against a printed
    // Mondadori edition.
    // Tint: green, the green velvets Selyse dresses him in, which his
    // drawing shows (#1948); no red mark is drawn, so red stays off him
    // (`game-of-thrones.md`, Palette).
    {
      id: 'gerrick-kingsblood',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 341,
      name: { it: 'Gerrick Sanguereale', en: 'Gerrick Kingsblood' },
      summary: {
        it: 'Un bruto che si dice discendente di Raymun Barbarossa, re oltre la Barriera.',
        en: 'A wildling who claims descent from Raymun Redbeard, a King-Beyond-the-Wall.',
      },
      visual: { art: 'gerrick-kingsblood', tint: 'green' },
    },
    // #1953: Braavos. Show: "The Door" (episode 55), where Jaqen names Arya's
    // target, an actress "who calls herself Lady Crane" (Game of Thrones
    // Wiki, Sheelba Square, quote). The books have no Lady Crane in any
    // published chapter, so the record is the show's alone. The episode
    // adapts no Dance chapter for Braavos, so chapter 344 orders it.
    // Italian: the name is kept, as Italian Wikipedia's cast list gives it.
    // Tint: vermilion, the owner's ruling on the #1981 audit: her
    // curtains are treated as red, an exception to #851, though no page
    // read gives their colour. #2204 had moved her to magenta for it.
    {
      id: 'lady-crane',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 55,
      revealedAtChapter: 344,
      name: { it: 'Lady Crane', en: 'Lady Crane' },
      summary: {
        it: 'Un’attrice di una compagnia teatrale di Braavos.',
        en: 'An actress in a company of players in Braavos.',
      },
      visual: { art: 'lady-crane', tint: 'vermilion' },
    },
    // #1955: Meereen and the Dothraki.
    // Show: "The Red Woman" (episode 51), where he tells Daenerys she is
    // a "slave of Khal Moro" (Game of Thrones Wiki, "The Red Woman",
    // quotes); it is his first scene. The books' Moro is a khal of A Game
    // of Thrones whom stage 1 left out as a bit part and who has no scene
    // of his own, so the record is the show's alone. The episode adapts no
    // Dance chapter for the Dothraki, so chapter 344 orders it. Italian:
    // the name is kept, as Italian Wikipedia's cast list gives it.
    {
      id: 'moro',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 51,
      revealedAtChapter: 344,
      name: { it: 'Moro', en: 'Moro' },
      summary: {
        it: 'Un khal dothraki i cui cavalieri catturano Daenerys.',
        en: 'A Dothraki khal whose riders take Daenerys captive.',
      },
      visual: { art: 'moro', tint: 'ocher' },
    },
    // Books: named aloud before he is seen, in A Feast for Crows: Doran,
    // "Quentyn is the only coin Lord Ormond will accept" (site chapter 247),
    // and Arianne, "Was it the day that Quentyn was born" (266) (A Wiki of
    // Ice and Fire, Doran Martell and Arianne Martell, quotes, citing
    // Chapters 21 and 40). He is first seen in The Merchant's Man (site
    // chapter 278), his own point of view, so he opens there. The show has
    // no Quentyn. Episode 51, at the same point of the stage, only orders
    // him: no season-6 episode lists Chapter 6. Italian: Italian
    // Wikipedia's Casa Martell.
    {
      id: 'quentyn-martell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 51,
      revealedAtChapter: 278,
      name: { it: 'Quentyn Martell', en: 'Quentyn Martell' },
      summary: {
        it: 'Un principe di Dorne in viaggio verso Meereen per sposare Daenerys.',
        en: 'A prince of Dorne travelling to Meereen to marry Daenerys.',
      },
      visual: { art: 'quentyn-martell', tint: 'orange' },
    },
    // Books: a sellsword in Volantis says "You'll ride to battle with the
    // Tattered Prince" in The Merchant's Man (278) (A Wiki of Ice and
    // Fire, Tattered Prince, quotes, citing Chapter 6). He is first seen in
    // The Windblown (site chapter 297), where he picks the Westerosi men
    // he sends to Meereen (Chapter 25 and Tattered Prince), so he opens
    // there. The show has no Tattered Prince. Episode 54, at the same
    // point of the stage, only orders him. Italian: "Principe Straccione",
    // Italian Wikipedia's form (Secondi Figli).
    {
      id: 'tattered-prince',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 297,
      name: { it: 'Principe Straccione', en: 'Tattered Prince' },
      // Every prince’s title.
      shortNames: { drop: ['Prince', 'Principe'] },
      summary: {
        it: 'Il capitano della Compagnia del Vento, una compagnia di mercenari al soldo di Yunkai.',
        en: 'The captain of the Windblown, a sellsword company in the pay of Yunkai.',
      },
      visual: { art: 'tattered-prince', tint: 'lavender' },
    },
    // Books: Daenerys IV (site chapter 295), Hizdahr to Daenerys: "I do not
    // doubt that Skahaz would soon have me confessing" (A Wiki of Ice and
    // Fire, Skahaz mo Kandaq, quotes, citing Chapter 23). He is first seen
    // in Daenerys I (274), named there in narration on the pages read
    // (owner check). The show has no Skahaz. "No One" (58), the first
    // season-6 episode that lists Chapter 23, only orders him. Italian:
    // the name is kept; Italian Wikipedia has no section for him.
    {
      id: 'skahaz-mo-kandaq',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 295,
      name: { it: 'Skahaz mo Kandaq', en: 'Skahaz mo Kandaq' },
      summary: {
        it: 'Un nobile di Meereen che si è rasato il capo per servire la regina Daenerys.',
        en: 'A nobleman of Meereen who has shaved his head to serve Queen Daenerys.',
      },
      visual: { art: 'skahaz-mo-kandaq', tint: 'teal' },
    },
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
    // #1949: Winterfell and the North. A record's gate is the first episode
    // or chapter where it is seen once a quoted line (or a letter) has said
    // its name, whether or not it was there to hear it. A show record has
    // no chapter that tells it, so 344 only orders it. A book record's
    // episode, the season-6 episode whose "In
    // the books" list first names the chapter or, where none does, the one
    // at the same point of the stage (51 + 10 × (chapter − 272) ÷ 73,
    // rounded down), only orders it. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-north.md`.
    //
    // Show: "Kill the Boy" (episode 45), Roose: "Maester Wolkan says it
    // looks like a boy" (Game of Thrones Wiki, "Kill the Boy", quotes). He
    // is first seen in "The Red Woman" (51), which is the gate. No text
    // dated before 51 says his name, so no `nameSaidAt`. "Home" (52) has
    // Ramsay say it again. The books have no Wolkan.
    {
      id: 'wolkan',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 51,
      revealedAtChapter: 344,
      name: { it: 'Wolkan', en: 'Wolkan' },
      summary: {
        it: 'Il maestro al servizio dei Bolton a Grande Inverno.',
        en: 'The maester who serves the Boltons at Winterfell.',
      },
      visual: { art: 'wolkan', tint: 'ocher' },
    },
    // Show: "Oathbreaker" (episode 53), Smalljon Umber to him: "And you,
    // Lord Karstark" (Game of Thrones Wiki, Harald Karstark, quotes). No
    // line read says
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
    // Show: "The Broken Man" (episode 57), Jon Snow to her: "Lady Lyanna"
    // (Game of Thrones Wiki, Lyanna Mormont, quotes). Stannis reads her name aloud in "The House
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
      // Wylla, Edric Dayne’s wet nurse, is another woman.
      shortNames: { drop: ['Wylla'] },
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
    // Books: Jon I (site chapter 275), Stannis to Jon: "Is Arnolf Karstark
    // the only man of honor in the north?" (A Wiki of Ice and Fire, Arnolf
    // Karstark, quotes, citing Chapter 3). He is first seen in Reek I (284),
    // at Ramsay's side at the Dreadfort, where he speaks and knows Theon
    // for Stark's ward: that is the gate. "Oathbreaker" (episode 53) lists Reek I
    // in its In the books section, so 53 orders it. A Feast for Crows
    // has him only in its appendix, which does not count. The show has no
    // Arnolf. Italian: the name is kept.
    // Tint: cyan (#1981); ivory, the ink itself, did not show on his
    // letter's seal.
    {
      id: 'arnolf-karstark',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 53,
      revealedAtChapter: 284,
      name: { it: 'Arnolf Karstark', en: 'Arnolf Karstark' },
      summary: {
        it: 'Lo zio di Rickard Karstark, castellano di Karhold.',
        en: 'Rickard Karstark’s uncle, the castellan of Karhold.',
      },
      visual: { art: 'arnolf-karstark', tint: 'cyan' },
    },
    // #1949 end.
    // #1951: beyond the Wall. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-beyond-the-wall.md`.
    //
    // Show: "The Door" (episode 55), the first episode to say the name on
    // screen: the Game of Thrones Wiki's notes on the episode say the
    // dialogue never used it before. He is seen unnamed from "Oathkeeper"
    // (34) and at Hardhome (48), floors only. The books have no such
    // figure (their Night's King is a legend, not a character on the page),
    // so the record is the show's alone; no chapter tells it, so chapter
    // 344 only orders it. Italian: Italian Wikipedia's page "Re della
    // Notte".
    {
      id: 'night-king',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 55,
      revealedAtChapter: 344,
      name: { it: 'Re della Notte', en: 'Night King' },
      // The Night’s Watch’s “Night” (Guardiani della Notte), not his.
      shortNames: { drop: ['Night', 'Notte'] },
      summary: {
        it: 'Il capo degli Estranei, al comando dell’esercito dei morti.',
        en: 'The leader of the White Walkers, at the head of the army of the dead.',
      },
      visual: { art: 'night-king', tint: 'azure' },
    },
    // #1951 end.
    // #1957: Tyrion's road and the Golden Company, the books' alone. Each gate
    // is the first chapter where a quoted line says the name and the character
    // has been seen; its episode, the season-6 one whose "In the books" list
    // names the chapter or, where none does, the one at the same point of the
    // stage (51 + 10 × (chapter − 272) ÷ 73, rounded down), only orders it.
    // "The Door" (55) lists chapters 299 and 305; no season-6 page lists the
    // others. A person the books first show under another name keeps that name
    // and id here. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-tyrions-road.md`.
    //
    // Books: Tyrion III (Chapter 8, site 280), Haldon to Illyrio: "He is as
    // tall as Griff now." (A Wiki of Ice and Fire, Rolly Duckfield, quotes,
    // citing Chapter 8). He is aboard the boat in the same chapter. Tyrion II
    // (277) has Illyrio speak of him, in no quote read (owner check). The show
    // has no Griff. Italian: "Griff", Italian Wikipedia's Tyrion page.
    // Tint: red, the red wolf's hide his drawing shows (#1958); the blue of
    // his dyed hair cannot be drawn without a head.
    {
      id: 'griff',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 280,
      name: { it: 'Griff', en: 'Griff' },
      // Who he is, which only the book tells.
      shortNames: {
        add: [
          {
            episode: 74,
            chapter: 290,
            name: { it: 'Jon Connington', en: 'Jon Connington' },
          },
          {
            episode: 74,
            chapter: 290,
            name: { it: 'lord Connington', en: 'Lord Connington' },
          },
        ],
      },
      summary: {
        it: 'Un mercenario che guida un gruppo lungo il Rhoyne per raggiungere Daenerys Targaryen.',
        en: 'A sellsword who leads a party down the Rhoyne to reach Daenerys Targaryen.',
      },
      visual: { art: 'griff', tint: 'red' },
    },
    // Books: Tyrion III (site 280), Rolly: "Did you hear that, Haldon?" (A Wiki
    // of Ice and Fire, Rolly Duckfield, quotes, citing Chapter 8), his first
    // scene. The show has no Haldon. Italian: the name is kept, as Italian
    // Wikipedia's Tyrion page writes it.
    {
      id: 'haldon',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 280,
      name: { it: 'Haldon', en: 'Haldon' },
      summary: {
        it: 'Un guaritore istruito, senza la catena dei maestri, nel gruppo di Griff.',
        en: 'A learned healer without a maester’s chain, one of Griff’s party.',
      },
      visual: { art: 'haldon', tint: 'sand' },
    },
    // Books: Tyrion III (site 280), where he tells Tyrion aloud that he is
    // Duck (A Wiki of Ice and Fire, Rolly Duckfield, his quoted line, citing
    // Chapter 8). The name scan reads capitals, so the ordinary word in the
    // season-3 texts is no match. The show has no Duck. Italian: the name is
    // kept; the Mondadori form is not checked.
    {
      id: 'duck',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 280,
      name: { it: 'Duck', en: 'Duck' },
      summary: {
        it: 'Un cavaliere corpulento del gruppo di Griff.',
        en: 'A brawny knight, one of Griff’s party.',
      },
      visual: { art: 'duck', tint: 'orange' },
    },
    // Books: Tyrion VI (Chapter 22, site 294), Haldon: "I preferred you in
    // your septa's robes, Lemore." (A Wiki of Ice and Fire, Lemore, quotes,
    // citing Chapter 22). She is aboard in Tyrion IV (286), where no quote read
    // says her name (owner check). The show has no Lemore. Italian: the name is
    // kept; the Mondadori form is not checked.
    // Tint: lavender (#1958); ivory, the ink itself, did not show on her
    // drawing's crystal at tile size.
    {
      id: 'lemore',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 294,
      name: { it: 'Lemore', en: 'Lemore' },
      summary: {
        it: 'Una septa che viaggia con il gruppo di Griff.',
        en: 'A septa who travels with Griff’s party.',
      },
      visual: { art: 'lemore', tint: 'lavender' },
    },
    // Books: The Lost Lord (Chapter 24, site 296), where Griff presents him to
    // the Golden Company and Franklyn Flowers says "seat Prince Aegon upon the
    // Iron Throne" (A Wiki of Ice and Fire, Franklyn Flowers, quotes, citing
    // Chapter 24). He keeps the name the book calls him by. No quote read says
    // "Young Griff": Tyrion III (280) to VI (294) have it only in narration,
    // so this is the safe later pin (owner check). The show has no Young Griff.
    // Italian: "Griff il Giovane", Italian Wikipedia's Tyrion page.
    {
      id: 'young-griff',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 296,
      name: { it: 'Griff il Giovane', en: 'Young Griff' },
      // Ordinary words (the Young Wolf).
      shortNames: { drop: ['Young', 'Giovane'] },
      summary: {
        it: 'Il giovane che viaggia con Griff, presentato alla Compagnia Dorata come il principe Aegon Targaryen.',
        en: 'The young man who travels with Griff, presented to the Golden Company as Prince Aegon Targaryen.',
      },
      visual: { art: 'young-griff', tint: 'blue' },
    },
    // Books: Tyrion VII (Chapter 27, site 299), Jorah answers Tyrion: "The
    // widow of the waterfront." (A Wiki of Ice and Fire, Widow of the
    // waterfront, quotes, citing Chapter 27). The books give her no other name
    // (owner check: a title as a record's name, as the waif's is). The show has
    // no such widow. Italian: ours, unchecked against the Mondadori edition.
    {
      id: 'widow-of-the-waterfront',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 55,
      revealedAtChapter: 299,
      name: { it: 'Vedova del porto', en: 'Widow of the Waterfront' },
      // Ordinary words (the Widow’s Tower, a widow).
      shortNames: { drop: ['Widow', 'Vedova'] },
      summary: {
        it: 'Una donna d’affari di Volantis che un tempo è stata schiava.',
        en: 'A businesswoman of Volantis who was once a slave.',
      },
      visual: { art: 'widow-of-the-waterfront', tint: 'violet' },
    },
    // Books: Tyrion VIII (Chapter 33, site 305), his own prayer: "Lord of
    // Light, bless your slave Moqorro" (A Wiki of Ice and Fire, Benerro,
    // quotes, citing Chapter 33), his first scene. The show has no Moqorro.
    // Italian: Italian Wikipedia's characters page, section "Moqorro".
    // Tint: orange, the satin flames on his first robe (#1958); his robe of
    // Greyjoy sailcloth at 335 has no red mark, so red stays off him.
    {
      id: 'moqorro',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 55,
      revealedAtChapter: 305,
      name: { it: 'Moqorro', en: 'Moqorro' },
      summary: {
        it: 'Un sacerdote rosso di Volantis, in viaggio verso Daenerys Targaryen.',
        en: 'A red priest of Volantis, on his way to Daenerys Targaryen.',
      },
      visual: { art: 'moqorro', tint: 'orange' },
    },
    // Books: Tyrion X (Chapter 47, site 319), his overseer: "Yezzan is a kindly
    // and benevolent master." (A Wiki of Ice and Fire, Yezzan zo Qaggaz,
    // quotes, citing Chapter 47), his first scene. Show: seasons 5 and 6 show
    // him (47, 48, 54, 59), but the Game of Thrones Wiki files his name as
    // taken from the books and quotes no line that says it, so the show side
    // stays pending. Italian: Italian Wikipedia's characters page.
    {
      id: 'yezzan-zo-qaggaz',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 319,
      name: { it: 'Yezzan zo Qaggaz', en: 'Yezzan zo Qaggaz' },
      summary: {
        it: 'Un ricco padrone di schiavi di Yunkai.',
        en: 'A wealthy slave owner from Yunkai.',
      },
      visual: { art: 'yezzan-zo-qaggaz', tint: 'ocher' },
    },
    // Books: Tyrion XI (Chapter 57, site 329), Tyrion: "I hear you're twice a
    // turncloak, Plumm." (A Wiki of Ice and Fire, Ben Plumm, quotes, citing
    // Chapter 57). He appears from Daenerys V of A Storm of Swords (201) on, and
    // again in 274, 319 and 322, where no quote read says his name (owner
    // check). The show has no Ben Plumm. Italian: the name is kept, as Italian
    // Wikipedia's Jorah page writes it ("Ben Plumm il Marrone").
    // Tint: teal (#1958); his drawing, a cyvasse board, has no red mark, so
    // wine stays off him (`game-of-thrones.md`, Palette).
    {
      id: 'ben-plumm',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 329,
      name: { it: 'Ben Plumm', en: 'Ben Plumm' },
      summary: {
        it: 'Un capitano mercenario a capo dei Secondi Figli, passato dalla parte di Yunkai.',
        en: 'A sellsword captain who leads the Second Sons and has gone over to Yunkai.',
      },
      visual: { art: 'ben-plumm', tint: 'teal' },
    },
    // Books: The Griffin Reborn (Chapter 61, site 333), Prince Aegon to Griff:
    // "Harry's an old maid, isn't he?" (A Wiki of Ice and Fire, Harry
    // Strickland, quotes, citing Chapter 61). He is on the page in The Lost Lord
    // (296), where no quote read says his name (owner check). The show names a
    // Harry Strickland in season 8, past the stage, so the record is the books'
    // alone for now (owner check). Italian: Italian Wikipedia's characters
    // page, section "Harry Strickland".
    {
      id: 'harry-strickland',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 59,
      revealedAtChapter: 333,
      name: { it: 'Harry Strickland', en: 'Harry Strickland' },
      summary: {
        it: 'Il comandante della Compagnia Dorata, nato in esilio.',
        en: 'The commander of the Golden Company, born in exile.',
      },
      visual: { art: 'harry-strickland', tint: 'yellow' },
    },
    // #1957 end.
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
  // #1941: the sixth stage's places.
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
    filedHere: ['griff', 'haldon', 'duck', 'young-griff'],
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
    filedHere: ['harry-strickland'],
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
