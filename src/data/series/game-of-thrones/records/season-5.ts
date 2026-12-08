import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 5 of the show and *A Feast for Crows*: the fifth stage (#1834),
 * episodes 41 to 50 and site chapters 226 to 271 (the book's prologue to its
 * chapter 45, the whole book). *A Dance with Dragons* (sites 272–344) waits
 * for stage 6. Each cast group's filing child adds its new characters here.
 * A character an earlier season filed keeps its dossier and its new dated
 * steps in the module that filed it. Chapters are site chapters: A Feast for
 * Crows' prologue is chapter 226, so its chapter N (prologue 0) is 226 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 *
 * A book-only record's episode only orders it: it is the episode that
 * adapts the record's gate chapter (the Game of Thrones Wiki's "In the
 * books" lists), so 41 for Cersei II (233), 42 for Jaime II and Cersei IV
 * (242, 243), 43 for Cersei III and V (238, 250), 44 for Cersei VI and VII
 * (254, 258), 46 for Cersei IX (265) and 47 for Cersei X (269).
 */
export const season5: ThronesSaga = {
  name: { it: 'Stagione 5', en: 'Season 5' },
  heading: {
    id: 'season-5',
    summary: {
      it: 'La quinta stagione della serie e il quarto libro, A Feast for Crows.',
      en: 'The show’s fifth season and the fourth book, A Feast for Crows.',
    },
    visual: { art: 'season-5', tint: 'teal' },
  },
  dossiers: {
    // #1842: King's Landing, Cersei's regency and the Faith.
    // The gate texts hold what both media tell at his gates: the show's 43
    // has Cersei meet him as the sparrows' leader, serving food to the poor;
    // the books' 262 has him High Septon since Cersei VI (254), where she
    // meets him and agrees to restore the Faith Militant. What he is comes as
    // dated steps, by medium (Game of Thrones Wiki, High Sparrow and the
    // episode pages; A Wiki of Ice and Fire, Chapters 28 and 36 and High
    // Sparrow).
    'high-sparrow': {
      role: [
        // The sparrows' leader at both gates: "High Sparrow" (episode 43),
        // before he is High Septon, and Cersei VIII (262), where the
        // sparrows still follow him.
        {
          episode: 43,
          chapter: 262,
          value: { it: 'Capo dei passeri', en: 'Leader of the sparrows' },
        },
        // Elected High Septon: the show in "Sons of the Harpy" (episode
        // 44), through Cersei's influence; the books before his gate, in
        // Cersei VI (254), when the sparrows force the vote. The books'
        // step opens at the gate, 262.
        {
          episode: 44,
          chapter: 262,
          value: { it: 'Alto Septon', en: 'High Septon' },
        },
      ],
      log: {
        it: 'Guida i passeri, uomini e donne della Fede, poveri come lui, arrivati in massa ad Approdo del Re. Va scalzo e porta una veste semplice. La regina Cersei va a incontrarlo di persona.',
        en: 'He leads the sparrows, men and women of the Faith as poor as he is, who have crowded into King’s Landing. He goes barefoot in a plain robe. Queen Cersei goes to meet him in person.',
      },
      status: [{ episode: 43, chapter: 262, value: 'alive' }],
      affiliation: [
        {
          episode: 43,
          chapter: 262,
          value: { it: 'Fede dei Sette', en: 'Faith of the Seven' },
        },
      ],
    },
    // Books only: his log is Cersei IV's (chapter 243), where Taena tells
    // Cersei that her maid Dorcas fancies Osney Kettleblack, and Cersei
    // promises him a white cloak and a lordship for seducing Margaery and
    // killing Jon Snow at the Wall (A Wiki of Ice and Fire, Chapter 17).
    'osney-kettleblack': {
      role: {
        it: 'Cavaliere al servizio della regina',
        en: 'Knight in the queen’s service',
      },
      log: {
        it: 'È il più giovane dei tre fratelli Kettleblack, che servono la regina Cersei a corte. La regina gli promette un posto nella Guardia reale e un titolo di lord se seduce la regina Margaery e poi va alla Barriera per uccidere Jon Snow.',
        en: 'He is the youngest of the three Kettleblack brothers, who serve Queen Cersei at court. The queen promises him a place in the Kingsguard and a lordship if he seduces Queen Margaery and then goes to the Wall to kill Jon Snow.',
      },
      status: [
        { episode: 42, chapter: 243, source: 'chapter', value: 'alive' },
        // The Faith holds him: in Cersei X (chapter 269) the High Septon
        // shows Cersei Osney chained and scourged in a cell below the Great
        // Sept (Chapter 43).
        { episode: 47, chapter: 269, source: 'chapter', value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Casa Kettleblack', en: 'House Kettleblack' },
        },
      ],
    },
    // Books only: his log is Jaime II's (chapter 242), where Jaime asks
    // Cersei about the rumour that she will name him master of ships and
    // urges Paxter Redwyne instead (A Wiki of Ice and Fire, Chapter 16), and
    // Cersei III's (238), where she notices him at the wedding feast and
    // his silver hair marks him a Velaryon (Chapter 12). Cersei IV (243)
    // seats him on her small council as grand admiral (Chapter 17).
    'aurane-waters': {
      role: [
        {
          episode: 42,
          chapter: 242,
          source: 'chapter',
          value: {
            it: 'Bastardo di Casa Velaryon, a corte',
            en: 'Bastard of House Velaryon, at court',
          },
        },
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Grande ammiraglio', en: 'Grand admiral' },
        },
        // Qyburn tells the imprisoned Cersei that he has sailed off with
        // the new dromonds, in Cersei X (chapter 269, Chapter 43).
        {
          episode: 47,
          chapter: 269,
          source: 'chapter',
          value: {
            it: 'Fuggito con la flotta reale',
            en: 'Fled with the royal fleet',
          },
        },
      ],
      log: {
        it: 'È un bastardo di Casa Velaryon, e i capelli d’argento lo fanno somigliare al principe Rhaegar. A corte si dice che la regina Cersei voglia nominarlo maestro delle navi. Jaime ne chiede conto a Cersei e le consiglia piuttosto lord Paxter Redwyne.',
        en: 'He is a bastard of House Velaryon, and his silver hair makes him look like Prince Rhaegar. At court the rumour is that Queen Cersei means to name him master of ships. Jaime asks Cersei about it and tells her she would do better with Lord Paxter Redwyne.',
      },
      status: [
        { episode: 42, chapter: 242, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
      ],
    },
    // Books only: his log is Cersei IV's (chapter 243), where Cersei seats
    // him on her small council as justiciar, her master of laws (A Wiki of
    // Ice and Fire, Chapter 17).
    'orton-merryweather': {
      role: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Maestro delle leggi', en: 'Master of laws' },
        },
        // Cersei makes him Hand at the dinner where she breaks the Blue
        // Bard, in Cersei IX (chapter 265, Chapter 39).
        {
          episode: 46,
          chapter: 265,
          source: 'chapter',
          value: { it: 'Primo Cavaliere del re', en: 'Hand of the King' },
        },
        // Qyburn tells the imprisoned Cersei that Lord Orton and Taena have
        // fled the city, in Cersei X (chapter 269, Chapter 43).
        {
          episode: 47,
          chapter: 269,
          source: 'chapter',
          value: {
            it: 'Ex Primo Cavaliere, fuggito dalla corte',
            en: 'Former Hand, fled from court',
          },
        },
      ],
      log: {
        it: 'È un lord dell’Altopiano arrivato ad Approdo del Re con i Tyrell, e il marito di Taena Merryweather. La regina Cersei lo nomina maestro delle leggi nel nuovo concilio ristretto, dove mette uomini che crede fedeli e docili.',
        en: 'He is a lord of the Reach who came to King’s Landing with the Tyrells, and Taena Merryweather’s husband. Queen Cersei names him master of laws on her new small council, which she fills with men she believes loyal and meek.',
      },
      status: [
        { episode: 42, chapter: 243, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Casa Merryweather', en: 'House Merryweather' },
        },
      ],
    },
    // Books only: his log is Cersei IV's (chapter 243), where Cersei names
    // her uncle Kevan's father-in-law her Hand (A Wiki of Ice and Fire,
    // Chapter 17).
    'harys-swyft': {
      role: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Primo Cavaliere del re', en: 'Hand of the King' },
        },
        // Cersei demotes him to lord treasurer after the master of coin
        // dies, in Cersei IX (chapter 265, Chapter 39).
        {
          episode: 46,
          chapter: 265,
          source: 'chapter',
          value: { it: 'Tesoriere', en: 'Lord treasurer' },
        },
        // Qyburn tells the imprisoned Cersei that the realm is governed by
        // Ser Harys and Pycelle, in Cersei X (chapter 269, Chapter 43).
        {
          episode: 47,
          chapter: 269,
          source: 'chapter',
          value: {
            it: 'Al governo del regno con Pycelle',
            en: 'Governing the realm with Pycelle',
          },
        },
      ],
      log: {
        it: 'È un cavaliere, padre della moglie di ser Kevan Lannister. La regina Cersei nomina ser Harys Primo Cavaliere del re nel suo nuovo concilio ristretto.',
        en: 'He is a knight, the father of Ser Kevan Lannister’s wife. Queen Cersei names Ser Harys Hand of the King on her new small council.',
      },
      status: [
        { episode: 42, chapter: 243, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
      ],
    },
    // Books only: his log is Cersei II's (chapter 233), where Cersei tells
    // Mace Tyrell that Lord Gyles has already accepted the post of master
    // of coin, then rides back to the Red Keep with him and asks him (A Wiki
    // of Ice and Fire, Chapter 7; Ice and Fire Wiki, Gyles Rosby). The log
    // names Gyles in both sentences, so neither reads as Mace.
    'gyles-rosby': {
      role: { it: 'Maestro del conio', en: 'Master of coin' },
      log: {
        it: 'È un vecchio lord malato. Ai funerali di lord Tywin la regina Cersei dice a Mace Tyrell che lord Gyles ha già accettato il posto di maestro del conio, prima ancora di aver offerto il posto a Gyles. Sulla via del ritorno alla Fortezza Rossa la regina offre il posto a Gyles, e Gyles accetta.',
        en: 'He is an old and sickly lord. At Lord Tywin’s funeral Queen Cersei tells Mace Tyrell that Lord Gyles has already accepted the post of master of coin, before she has even offered Gyles the post. On the way back to the Red Keep the queen offers Gyles the post, and Gyles accepts.',
      },
      status: [
        { episode: 41, chapter: 233, source: 'chapter', value: 'alive' },
        // Pycelle warns that he may not live long in Cersei VIII (262);
        // Cersei IX (chapter 265) opens with Cersei blaming Pycelle for his
        // death (Chapters 36 and 39).
        { episode: 46, chapter: 265, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 233,
          source: 'chapter',
          value: { it: 'Concilio ristretto', en: 'Small council' },
        },
      ],
    },
    // Books only: her log is Cersei V's (chapter 250), where she and her
    // husband, Balman Byrch, are Cersei's dinner guests (A Wiki of Ice and
    // Fire, Chapter 24). Cersei II (233) has her speak first at Tywin's
    // funeral, but its synopsis only narrates her (owner check).
    'falyse-stokeworth': {
      role: {
        it: 'Figlia maggiore di lady Tanda Stokeworth',
        en: 'Elder daughter of Lady Tanda Stokeworth',
      },
      log: {
        it: 'Cena dalla regina Cersei con il marito, Balman Byrch, e porta la notizia che la madre di Falyse, lady Tanda, è caduta da cavallo e si è rotta l’anca. Racconta che lungo la strada il pupillo di lord Gyles Rosby ha negato loro ospitalità e che hanno incontrato dei briganti. La regina lascia capire di temere che Bronn nasconda Tyrion o raduni spade per Tyrion.',
        en: 'Falyse dines at Queen Cersei’s table with Balman Byrch, her husband, and brings word that Falyse’s mother, Lady Tanda, has fallen from a horse and broken a hip. Falyse tells how Lord Gyles Rosby’s ward refused them hospitality on the road and how ruffians met them. The queen lets the couple see that the queen fears Bronn is hiding Tyrion or gathering swords for Tyrion.',
      },
      status: [
        { episode: 43, chapter: 250, source: 'chapter', value: 'alive' },
        // She flees to Cersei after her husband's death, and Cersei hands her
        // to Qyburn for the black cells, in Cersei VII (chapter 258,
        // Chapter 32). Her death is told only in an appendix of A Dance with
        // Dragons, so no step tells it.
        { episode: 44, chapter: 258, source: 'chapter', value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 250,
          source: 'chapter',
          value: { it: 'Casa Stokeworth', en: 'House Stokeworth' },
        },
      ],
    },
    // Books only: his log is Cersei V's (chapter 250), where he and Falyse
    // dine with Cersei and he takes her hint about Bronn (A Wiki of Ice and
    // Fire, Chapter 24; Lollys Stokeworth, for Bronn's marriage).
    'balman-byrch': {
      role: { it: 'Cavaliere', en: 'Knight' },
      log: {
        it: 'È il marito di Falyse Stokeworth. Cena con la moglie dalla regina Cersei. La regina lascia capire di temere che Bronn, marito della sorella di Falyse, nasconda Tyrion o raduni spade per Tyrion. Balman dice a Cersei di non preoccuparsi: a Bronn penserà Balman stesso.',
        en: 'He is Falyse Stokeworth’s husband. Balman dines with Falyse at Queen Cersei’s table, and the queen lets the couple see that the queen fears Bronn, the husband of Falyse’s sister, is hiding Tyrion or gathering swords for Tyrion. Balman tells Cersei not to worry: Balman will deal with Bronn.',
      },
      status: [
        { episode: 43, chapter: 250, source: 'chapter', value: 'alive' },
        // Bronn kills him in single combat, as Falyse tells Cersei in
        // Cersei VII (chapter 258, Chapter 32).
        { episode: 44, chapter: 258, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 250,
          source: 'chapter',
          value: { it: 'Casa Byrch', en: 'House Byrch' },
        },
      ],
    },
    // Books only: his log is Cersei IX's (chapter 265), where Cersei has the
    // Merryweathers bring him to dinner, accuses him of bedding Margaery and
    // has Qyburn break him in the black cells (A Wiki of Ice and Fire,
    // Chapter 39). He opens a prisoner, taken at his gate.
    'blue-bard': {
      role: { it: 'Cantore', en: 'Singer' },
      log: {
        it: 'Suona per la regina Margaery e le sue dame, che lo preferiscono agli altri cantori. La regina Cersei lo fa venire a cena e lo accusa di essere andato a letto con Margaery. Lui nega, finché Qyburn, nelle celle nere, non lo costringe a dire quello che Cersei vuole.',
        en: 'He plays for Queen Margaery and her ladies, who prefer him to the other singers. Queen Cersei has him brought to dinner and accuses him of lying with Margaery. He denies it until Qyburn, in the black cells, makes him say what Cersei wants.',
      },
      status: [
        { episode: 46, chapter: 265, source: 'chapter', value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 265,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
  },
  entries: [
    // #1842: King's Landing.
    // Show: "High Sparrow" (episode 43), where the High Septon names him
    // aloud as "the High Sparrow" when he demands that the small council
    // execute the sparrows' leader (Game of Thrones Wiki, the episode and High Sparrow,
    // where he finds the name humorous). Books: A Wiki of Ice and Fire cites
    // Cersei VIII (Chapter 36, site 262) for the name, given him by the fool
    // Moon Boy; he first appears as the new High Septon in Cersei VI (254),
    // and Jaime IV (256), Cersei VII (258) and Jaime V (259) list him as
    // mentioned (owner checks: whether 262 says the name in speech, and
    // whether 256, 258 or 259 already does). Brienne I
    // (230) has an unnamed septon of the sparrows on the Rosby road.
    {
      id: 'high-sparrow',
      kind: 'character',
      revealedAtEpisode: 43,
      revealedAtChapter: 262,
      name: { it: 'Alto Passero', en: 'High Sparrow' },
      summary: {
        it: 'Un uomo di fede scalzo a capo dei passeri, i fedeli poveri arrivati in massa ad Approdo del Re.',
        en: 'A barefoot man of the Faith who leads the sparrows, the poor faithful who have crowded into King’s Landing.',
      },
      visual: { art: 'high-sparrow', tint: 'ivory' },
    },
    // Books: Cersei IV (site chapter 243), Taena tells Cersei that Dorcas
    // fancies Osney Kettleblack, and Cersei sends for him (A Wiki of Ice and
    // Fire, Chapter 17). Cersei I (229) has him with his brothers in the
    // Tower of the Hand, named in the synopsis only (owner check). The show
    // has no Osney; episode 42 only orders him.
    {
      id: 'osney-kettleblack',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 243,
      name: { it: 'Osney Kettleblack', en: 'Osney Kettleblack' },
      summary: {
        it: 'Il più giovane dei fratelli Kettleblack, cavaliere al servizio della regina.',
        en: 'The youngest of the Kettleblack brothers, a knight in the queen’s service.',
      },
      visual: { art: 'osney-kettleblack', tint: 'ocher' },
    },
    // Books: Jaime II (site chapter 242), Jaime asks Cersei about the
    // rumour that she plans to name Aurane Waters her master of ships (A
    // Wiki of Ice and Fire, Chapter 16). Cersei III (238) names him only in
    // Cersei's thoughts at the wedding feast (owner check). Cersei IV (243)
    // seats him as grand admiral, a role step. The show has no Aurane;
    // episode 42 only orders him.
    {
      id: 'aurane-waters',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 242,
      name: { it: 'Aurane Waters', en: 'Aurane Waters' },
      summary: {
        it: 'Un bastardo di Casa Velaryon a cui, si dice, la regina vuole affidare le navi.',
        en: 'A bastard of House Velaryon to whom, the rumour goes, the queen means to give her ships.',
      },
      visual: { art: 'aurane-waters', tint: 'azure' },
    },
    // Books: Cersei IV (site chapter 243), the small council where Cersei
    // seats him as justiciar (A Wiki of Ice and Fire, Chapter 17). Jaime II
    // (242) has Cersei say she may make Taena's husband Hand (owner check).
    // The show has no Orton; episode 42 only orders him.
    {
      id: 'orton-merryweather',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 243,
      name: { it: 'Orton Merryweather', en: 'Orton Merryweather' },
      summary: {
        it: 'Un lord dell’Altopiano, marito di Taena Merryweather. La regina lo mette nel concilio ristretto.',
        en: 'A lord of the Reach, Taena Merryweather’s husband, whom the queen seats on the small council.',
      },
      visual: { art: 'orton-merryweather', tint: 'yellow' },
    },
    // Books: Cersei IV (site chapter 243), the small council where he sits
    // as Cersei's Hand (A Wiki of Ice and Fire, Chapter 17). Stage 2 omitted
    // him as background at Harrenhal. The show has no Harys; episode 42 only
    // orders him. Italian: the heading of Italian Wikipedia's section,
    // "Harys Swift".
    {
      id: 'harys-swyft',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 243,
      name: { it: 'Harys Swift', en: 'Harys Swyft' },
      summary: {
        it: 'Un cavaliere, suocero di Kevan Lannister. La regina nomina ser Harys Primo Cavaliere del re.',
        en: 'A knight, Kevan Lannister’s father-in-law, whom the queen names Hand of the King.',
      },
      visual: { art: 'harys-swyft', tint: 'sand' },
    },
    // Books: Cersei II (site chapter 233), Cersei tells Mace that Gyles
    // Rosby has accepted the post, then asks him on the ride back (A Wiki of
    // Ice and Fire, Chapter 7). Stages 2 to 4 omitted him as background. The
    // show has no Gyles; episode 41 only orders him.
    {
      id: 'gyles-rosby',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 233,
      name: { it: 'Gyles Rosby', en: 'Gyles Rosby' },
      summary: {
        it: 'Un vecchio lord malato che la regina nomina maestro del conio.',
        en: 'An old and sickly lord whom the queen names master of coin.',
      },
      visual: { art: 'gyles-rosby', tint: 'lavender' },
    },
    // Books: Cersei V (site chapter 250), Cersei's dinner guests are
    // "Falyse Stokeworth and her husband, Balman Byrch" (A Wiki of Ice and
    // Fire, Chapter 24). Cersei II (233) has her speak first at Tywin's
    // funeral, but its synopsis only narrates her (owner check: whether the
    // chapter names her in speech). Stage 2 omitted her as background. The
    // show has no Falyse; episode 43 only orders her.
    {
      id: 'falyse-stokeworth',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 43,
      revealedAtChapter: 250,
      name: { it: 'Falyse Stokeworth', en: 'Falyse Stokeworth' },
      summary: {
        it: 'La figlia maggiore di lady Tanda Stokeworth.',
        en: 'Lady Tanda Stokeworth’s elder daughter.',
      },
      visual: { art: 'falyse-stokeworth', tint: 'green' },
    },
    // Books: Cersei V (site chapter 250), Cersei's dinner guests are
    // Falyse and her husband, Balman Byrch (A Wiki of Ice and Fire,
    // Chapter 24). Cersei II (233) lists him as appearing with no scene of
    // his own (owner check). The show has no Balman; episode 43 only orders
    // him.
    {
      id: 'balman-byrch',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 43,
      revealedAtChapter: 250,
      name: { it: 'Balman Byrch', en: 'Balman Byrch' },
      summary: {
        it: 'Un cavaliere, marito di Falyse Stokeworth.',
        en: 'A knight, Falyse Stokeworth’s husband.',
      },
      visual: { art: 'balman-byrch', tint: 'orange' },
    },
    // Books: Cersei IX (site chapter 265), Cersei asks Taena and her husband
    // to bring the Blue Bard to dinner (A Wiki of Ice and Fire, Chapter 39).
    // Cersei III (238) and VI (254) list him as appearing with no scene of
    // his own (owner checks). The show's singer stand-in, as the episode page
    // has it, is Olyvar; episode 46 only orders him.
    {
      id: 'blue-bard',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 46,
      revealedAtChapter: 265,
      name: { it: 'Bardo Blu', en: 'Blue Bard' },
      summary: {
        it: 'Un cantore di corte, tra i preferiti della regina Margaery.',
        en: 'A singer at court, one of Queen Margaery’s favourites.',
      },
      visual: { art: 'blue-bard', tint: 'blue' },
    },
  ],
}

/**
 * The log entry of every season-5 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_4_PLACES` has season 4's. Empty until the
 * stage's places are filed.
 */
export const SEASON_5_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
