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
    // #1953: Braavos. Show only: her log is "The Door"'s (episode 55).
    // Jaqen gives Arya the task of killing her; Arya watches her play Queen
    // Cersei, and backstage hears that the actress alone of the company
    // drinks rum (Game of Thrones Wiki, Lady Crane and "The Door"). No Dance
    // chapter tells these scenes, so chapter 344 orders every entry.
    'lady-crane': {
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
    },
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
    // Books only: his log holds what The Merchant's Man (278), The
    // Windblown (297) and Daenerys VII (315) tell. Corsairs kill three of
    // his companions on the way; in Volantis no ship will take the rest to
    // Meereen, so they join the Windblown under false names, and the
    // company's captain sends them to Daenerys as feigned turncloaks. In
    // Meereen he shows her a secret pact by which Viserys was to wed his
    // sister Arianne, and offers himself instead; she is to wed Hizdahr
    // (A Wiki of Ice and Fire, Chapters 6, 25 and 43, and Quentyn
    // Martell).
    'quentyn-martell': {
      role: {
        it: 'Figlio di Doran Martell, venuto a Meereen per sposare Daenerys',
        en: 'Doran Martell’s son, come to Meereen to marry Daenerys',
      },
      log: {
        it: 'Il principe Doran Martell lo manda in segreto oltre il mare dalla regina Daenerys, con pochi compagni. Tre di loro muoiono in un attacco di corsari durante il viaggio. A Volantis nessuna nave vuole portare a Meereen i superstiti, che si arruolano sotto falso nome nella Compagnia del Vento, una compagnia di mercenari al soldo di Yunkai. Il loro capitano li manda a Meereen fingendo che abbiano disertato. Lì Quentyn mostra a Daenerys un patto segreto, con cui Arianne, la sorella di Quentyn, era promessa in sposa a Viserys, il fratello di Daenerys, e si offre come marito al posto suo. Daenerys lo respinge: sta per sposare Hizdahr zo Loraq.',
        en: 'Prince Doran Martell sends him across the sea in secret to Queen Daenerys, with a few companions. Three of them die when corsairs attack their ship on the way. In Volantis no ship will take the survivors to Meereen, so they sign on under false names with the Windblown, a sellsword company in the pay of Yunkai. The company’s captain sends them to Meereen to pose as deserters. There Quentyn shows Daenerys a secret pact that promised his sister Arianne in marriage to Daenerys’s brother Viserys, and offers himself as her husband in Viserys’s place. Daenerys turns him down: she is to marry Hizdahr zo Loraq.',
      },
      status: [
        { episode: 56, chapter: 315, source: 'chapter', value: 'alive' },
        // The Queen's Hand (Chapter 70, site 342): he dies in the queen's
        // bed three days after Rhaegal's fire burns him in the dragons' pit
        // (The Dragontamer, Chapter 68, 340), and the chapter is the first
        // to tell his death (A Wiki of Ice and Fire, Chapters 68 and 70).
        // "No One" (58), which lists Chapter 70, only orders it.
        { episode: 58, chapter: 342, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 56,
          chapter: 315,
          source: 'chapter',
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
    // Wiki of Ice and Fire, Chapters 2, 16 and 23, and Skahaz mo Kandaq).
    'skahaz-mo-kandaq': {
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
        // Daenerys VIII (Chapter 50, site 322): Hizdahr has given the city
        // watch to his own cousin (A Wiki of Ice and Fire, Chapter 50).
        // "Book of the Stranger" (54) lists the chapter, but a step takes
        // no episode before its record's, so 58 orders it.
        {
          episode: 58,
          chapter: 322,
          source: 'chapter',
          value: {
            it: 'Ex comandante della guardia cittadina di Meereen, sostituito da Hizdahr',
            en: 'Former commander of Meereen’s city watch, replaced by Hizdahr',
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
      visual: { art: 'unella', tint: 'ivory' },
    },
    // Books: Cersei II of A Dance with Dragons (Chapter 65, site 337), where
    // Qyburn introduces him to Cersei as Ser Robert Strong: "Ser Robert has
    // taken a holy vow of silence" (A Wiki of Ice and Fire, Robert Strong).
    // Feast's Cersei VII (258) and X (269) have Qyburn speak of an unnamed
    // champion. The show never says the name: its
    // giant knight of "Mother's Mercy" is Gregor Clegane's record. Episode
    // 50, which adapts Cersei II, only orders him.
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
      visual: { art: 'robert-strong', tint: 'ivory' },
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
    // #1953: Braavos. Show: "The Door" (episode 55), where Jaqen names Arya's
    // target, an actress "who calls herself Lady Crane" (Game of Thrones
    // Wiki, Sheelba Square, quote). The books have no Lady Crane in any
    // published chapter, so the record is the show's alone. The episode
    // adapts no Dance chapter for Braavos, so chapter 344 orders it.
    // Italian: the name is kept, as Italian Wikipedia's cast list gives it.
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
    // Books: Daenerys VII (site chapter 315), Daenerys to him: "Tell me,
    // Prince Quentyn, are you enchanted?" (A Wiki of Ice and Fire, Quentyn
    // Martell, quotes, citing Chapter 43). He is the point of view of The
    // Merchant's Man (278) and The Windblown (297), where no quoted line
    // read says his name (owner check). The show has no Quentyn. Episode
    // 56, at the same point of the stage, only orders him: no season-6
    // episode lists Chapter 43. Italian: Italian Wikipedia's Casa Martell.
    {
      id: 'quentyn-martell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 56,
      revealedAtChapter: 315,
      name: { it: 'Quentyn Martell', en: 'Quentyn Martell' },
      summary: {
        it: 'Un principe di Dorne che attraversa il mare per chiedere la mano della regina Daenerys.',
        en: 'A prince of Dorne who crosses the sea to seek Queen Daenerys’s hand.',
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
  // #1941: the sixth stage's places. The cast groups filed later have not
  // added their characters to `filedHere` yet: #2082 tracks it.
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
