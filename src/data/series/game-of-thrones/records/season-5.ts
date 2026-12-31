import type { Affiliation, PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'
import { season5Chronicles } from './season-5.chronicle'
import { season5Relationships } from './season-5.relationships'

/**
 * A Sand Snake's affiliation from her gate (#2030): the Sand Snakes, Oberyn
 * Martell's bastard daughters, as her log calls them there, and House
 * Martell, which her text named before. A bastard has no birth house (owner,
 * 2026-12-28, #2495); she carries the house because her text names it as
 * her side, as Edric Storm's does. The pair, and the one medium that tells
 * it, are her gate's.
 */
function sandSnake(
  pin: Pick<Affiliation<ThronesVocabulary>, 'chapter' | 'episode' | 'source'>,
): Affiliation<ThronesVocabulary> {
  return {
    ...pin,
    factions: ['sand-snakes', 'house-martell'],
    value: {
      it: 'Serpi delle Sabbie, Casa Martell',
      en: 'Sand Snakes, House Martell',
    },
  }
}

/**
 * Season 5 of the show and *A Feast for Crows*: the fifth stage (#1834),
 * episodes 41 to 50 and site chapters 226 to 271 (the book's prologue to its
 * chapter 45, the whole book). *A Dance with Dragons* (sites 272–344) waits
 * for stage 6. Each cast group's filing child adds its new characters here.
 * A character an earlier season filed keeps its dossier and its new dated
 * steps in the module that filed it. Chapters are site chapters: A Feast for
 * Crows' prologue is chapter 226, so its chapter N (prologue 0) is 226 + N.
 *
 * The heading opens at the season's first episode in the show's table
 * (#2065) and at its first record's chapter in the books, so its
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
      relationships: season5Relationships['high-sparrow'],
      chronicle: season5Chronicles['high-sparrow'],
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
      status: [
        { episode: 43, chapter: 262, value: 'alive' },
        // Stage 6 (#1945), the show's alone: he dies in the wildfire under
        // the Great Sept in "The Winds of Winter" (episode 60; Game of
        // Thrones Wiki, the episode and High Sparrow). The books leave him
        // alive, so chapter 344, the epilogue the episode adapts, only
        // orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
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
      relationships: season5Relationships['osney-kettleblack'],
      chronicle: season5Chronicles['osney-kettleblack'],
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
        { episode: 47, chapter: 269, source: 'chapter', value: 'captured' },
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
      relationships: season5Relationships['aurane-waters'],
      chronicle: season5Chronicles['aurane-waters'],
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
      relationships: season5Relationships['orton-merryweather'],
      chronicle: season5Chronicles['orton-merryweather'],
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
      relationships: season5Relationships['harys-swyft'],
      chronicle: season5Chronicles['harys-swyft'],
      role: [
        {
          episode: 42,
          chapter: 243,
          source: 'chapter',
          value: { it: 'Primo Cavaliere del re', en: 'Hand of the King' },
        },
        // Cersei demotes him to lord treasurer after the master of coin
        // dies, in Cersei IX (chapter 265, Chapter 39): Gyles Rosby's seat,
        // as the Ice and Fire Wiki's Harys Swyft page has it ("Cersei names
        // Harys as Master of Coin"), and as the ranks page seats him (#2506).
        {
          episode: 46,
          chapter: 265,
          source: 'chapter',
          value: { it: 'Maestro del conio', en: 'Master of coin' },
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
        // Stage 6 (#1945): he sits as master of coin on Ser Kevan's small
        // council and reports the treasury empty, in A Dance with Dragons'
        // epilogue (site chapter 344; A Wiki of Ice and Fire, Epilogue; Ice
        // and Fire Wiki, Harys Swyft). #1983 pins it at Cersei I (site
        // chapter 326, Chapter 54), where Ser Kevan is back as Lord Regent
        // with Mace Tyrell as Hand, so the realm is no longer his and
        // Pycelle's to govern; he keeps the treasury he held from chapter
        // 265 (#2506). Episode 48, which adapts Cersei I, only orders it.
        {
          episode: 48,
          chapter: 326,
          source: 'chapter',
          value: { it: 'Maestro del conio', en: 'Master of coin' },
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
      relationships: season5Relationships['gyles-rosby'],
      chronicle: season5Chronicles['gyles-rosby'],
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
    // Books only: his log is Jaime II's (chapter 242), where Jaime urges
    // Cersei to make him master of ships instead of Aurane Waters, and the
    // Lannister host is to board the Redwyne fleet for Dragonstone (A Wiki of
    // Ice and Fire, Chapter 16). Filed with the Iron Throne's ranks (#2506),
    // which seat him as master of ships at Cersei I of A Dance with Dragons
    // (326).
    'paxter-redwyne': {
      relationships: season5Relationships['paxter-redwyne'], // #2506
      chronicle: season5Chronicles['paxter-redwyne'], // #2506
      role: [
        {
          episode: 42,
          chapter: 242,
          source: 'chapter',
          value: {
            it: 'Lord giurato ai Tyrell',
            en: 'Lord sworn to the Tyrells',
          },
        },
        // Kevan tells the imprisoned Cersei that Paxter is now the king's
        // admiral, in Cersei I of A Dance with Dragons (chapter 326,
        // Chapter 54).
        {
          episode: 48,
          chapter: 326,
          source: 'chapter',
          value: { it: 'Maestro delle navi', en: 'Master of ships' },
        },
      ],
      log: {
        it: 'È un lord giurato ai Tyrell, a capo di una grande flotta. Jaime Lannister consiglia alla regina Cersei di nominarlo maestro delle navi al posto di Aurane Waters, ma Cersei non vuole nel suo concilio ristretto nessun alfiere dei Tyrell. L’esercito dei Lannister accampato fuori Approdo del Re si imbarcherà sulle navi dei Redwyne per assediare Roccia del Drago.',
        en: 'He is a lord sworn to the Tyrells, at the head of a great fleet. Jaime Lannister urges Queen Cersei to make him master of ships instead of Aurane Waters, but Cersei will have none of the Tyrells’ bannermen on her small council. The Lannister host camped outside King’s Landing is to board the Redwyne fleet and lay siege to Dragonstone.',
      },
      status: [
        { episode: 42, chapter: 242, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 242,
          source: 'chapter',
          value: { it: 'Casa Redwyne', en: 'House Redwyne' },
        },
      ],
    },
    // Books only: her log is Cersei V's (chapter 250), where she and her
    // husband, Balman Byrch, are Cersei's dinner guests (A Wiki of Ice and
    // Fire, Chapter 24). Cersei II (233) has her speak first at Tywin's
    // funeral, but its synopsis only narrates her (owner check).
    'falyse-stokeworth': {
      relationships: season5Relationships['falyse-stokeworth'],
      chronicle: season5Chronicles['falyse-stokeworth'],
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
        { episode: 44, chapter: 258, source: 'chapter', value: 'captured' },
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
      relationships: season5Relationships['balman-byrch'],
      chronicle: season5Chronicles['balman-byrch'],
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
      relationships: season5Relationships['blue-bard'],
      chronicle: season5Chronicles['blue-bard'],
      role: { it: 'Cantore', en: 'Singer' },
      log: {
        it: 'Suona per la regina Margaery e le sue dame, che lo preferiscono agli altri cantori. La regina Cersei lo fa venire a cena e lo accusa di essere andato a letto con Margaery. Lui nega, finché Qyburn, nelle celle nere, non lo costringe a dire quello che Cersei vuole.',
        en: 'He plays for Queen Margaery and her ladies, who prefer him to the other singers. Queen Cersei has him brought to dinner and accuses him of lying with Margaery. He denies it until Qyburn, in the black cells, makes him say what Cersei wants.',
      },
      status: [
        { episode: 46, chapter: 265, source: 'chapter', value: 'captured' },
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
    // #1843: Dorne. A books-only record's episode only orders it: the one
    // that adapts its gate chapter (the Game of Thrones Wiki's "In the
    // books" lists), so 42 for The Captain of Guards (228) and 46 for The
    // Queenmaker (247). The show-only Trystane's chapter orders him the same
    // way, by The Queenmaker, which "Unbowed, Unbent, Unbroken" adapts.
    'doran-martell': {
      relationships: season5Relationships['doran-martell'],
      chronicle: season5Chronicles['doran-martell'],
      role: { it: 'Principe di Dorne', en: 'Prince of Dorne' },
      log: {
        it: 'La gotta gli ha tolto l’uso delle gambe. Non vuole la guerra per la morte del fratello Oberyn, ucciso in un processo per singolar tenzone: per la legge non è un omicidio. Chi era più vicino a Oberyn vuole vendetta sui Lannister, e Doran la nega.',
        en: 'Gout has taken the use of his legs. He will not go to war over the death of his brother Oberyn, who was killed in a trial by combat: by law, that is no murder. Those closest to Oberyn want vengeance on the Lannisters, and Doran refuses them.',
      },
      status: [
        { episode: 44, chapter: 228, value: 'alive' },
        // Stage 6 (#1961), the show alone: Ellaria stabs him in "The Red
        // Woman" (episode 51; Game of Thrones Wiki, the episode). The books
        // leave him alive, so chapter 344 only orders it.
        { episode: 51, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 44,
          chapter: 228,
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
        // #1874, the books' alone: in The Princess in the Tower (A Feast for
        // Crows 40, site 266) he tells Arianne he has worked at Tywin's
        // downfall since he learned of Elia and her children, that Quentyn
        // has gone east for their heart's desire, and presses a cyvasse
        // dragon into her hand (A Wiki of Ice and Fire, the chapter). The
        // show never tells the pact; episode 49, where Arianne's heir step
        // sets the same chapter, only orders it. His birth house stays
        // (owner, 2026-12-28, #2495); a supporter, as an ally, is no member
        // of the house he supports (#2030).
        {
          episode: 49,
          chapter: 266,
          source: 'chapter',
          factions: ['house-martell'],
          value: {
            it: 'Casa Martell, sostenitore di Casa Targaryen',
            en: 'House Martell, supporter of House Targaryen',
          },
        },
      ],
    },
    'areo-hotah': {
      relationships: season5Relationships['areo-hotah'],
      chronicle: season5Chronicles['areo-hotah'],
      role: {
        it: 'Capitano delle guardie del principe Doran',
        en: 'Captain of Prince Doran’s guards',
      },
      log: {
        it: 'Areo sta sempre accanto al principe Doran Martell e porta un’ascia dal lungo manico. Sbarra la strada a chi il principe non vuole vedere, finché il principe non gli dice di lasciarlo passare.',
        en: 'He stands at Prince Doran Martell’s side, armed with a longaxe. He bars the way to anyone the prince does not wish to see, until the prince tells him to let them pass.',
      },
      status: [
        { episode: 46, chapter: 228, value: 'alive' },
        // Stage 6 (#1961), the show alone: Tyene stabs him in the back in
        // "The Red Woman" (episode 51; Game of Thrones Wiki, the episode).
        // The books leave him alive, so chapter 344 only orders it.
        { episode: 51, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 228,
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Show only: his log is "Unbowed, Unbent, Unbroken"'s (episode 46).
    'trystane-martell': {
      relationships: season5Relationships['trystane-martell'],
      chronicle: season5Chronicles['trystane-martell'],
      role: [
        {
          episode: 46,
          chapter: 247,
          source: 'episode',
          value: {
            it: 'Figlio del principe Doran, promesso sposo di Myrcella',
            en: 'Prince Doran’s son, betrothed to Myrcella',
          },
        },
        // Prince Doran sends him to King's Landing with Myrcella, to take
        // his uncle Oberyn's seat on the small council: "The Dance of
        // Dragons" (episode 49). The books' scene is The Watcher of A Dance
        // with Dragons (site chapter 310), which only orders it.
        {
          episode: 49,
          chapter: 310,
          source: 'episode',
          value: {
            it: 'In viaggio verso Approdo del Re, atteso nel concilio ristretto',
            en: 'Bound for King’s Landing and a seat on the small council',
          },
        },
        // Stage 6 (#1961), with his status: the closing role.
        {
          episode: 51,
          chapter: 310,
          source: 'episode',
          value: {
            it: 'Figlio del principe Doran, ucciso sulla sua nave ad Approdo del Re',
            en: 'Prince Doran’s son, killed aboard his ship at King’s Landing',
          },
        },
      ],
      log: {
        it: 'Passeggia nei Giardini dell’Acqua con la principessa Myrcella, la sua promessa sposa. Jaime Lannister e Bronn arrivano a prenderla vestiti da soldati dorniani, con le vesti macchiate di sangue. Trystane mette mano alla spada, e Bronn stende il principe.',
        en: 'He walks the Water Gardens with Princess Myrcella, his betrothed. Jaime Lannister and Bronn come for her dressed as Dornish soldiers, in bloodstained robes. Trystane reaches for his sword, and Bronn knocks the prince down.',
      },
      status: [
        { episode: 46, chapter: 247, source: 'episode', value: 'alive' },
        // Stage 6 (#1961): Obara kills him aboard his ship in "The Red
        // Woman" (episode 51), which lists The Watcher of A Dance with
        // Dragons (site chapter 310) for the plot on his life; it only
        // orders it (Game of Thrones Wiki, the episode).
        { episode: 51, chapter: 310, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 247,
          source: 'episode',
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    'obara-sand': {
      relationships: season5Relationships['obara-sand'],
      chronicle: season5Chronicles['obara-sand'],
      role: [
        {
          episode: 44,
          chapter: 228,
          value: {
            it: 'Figlia bastarda maggiore di Oberyn Martell',
            en: 'Oberyn Martell’s eldest bastard daughter',
          },
        },
        // Stage 6 (#1961). The show: she kills Trystane in "The Red Woman"
        // (episode 51), which lists The Watcher (site chapter 310) for the
        // plot on his life. The books: in The Watcher Prince Doran gives her
        // the task of leading Ser Balon to Darkstar (A Wiki of Ice and Fire,
        // Chapter 38).
        {
          episode: 51,
          chapter: 310,
          source: 'episode',
          value: {
            it: 'Figlia bastarda maggiore di Oberyn Martell, ha ucciso il principe Trystane',
            en: 'Oberyn Martell’s eldest bastard daughter, who killed Prince Trystane',
          },
        },
        {
          episode: 51,
          chapter: 310,
          source: 'chapter',
          value: {
            it: 'Figlia di Oberyn Martell, incaricata di guidare ser Balon Swann ad Alto Eremo',
            en: 'Daughter of Oberyn Martell, charged with leading Ser Balon Swann to High Hermitage',
          },
        },
        // The show's alone, as Ellaria's steps: "Oathbreaker" (episode 53)
        // and "The Winds of Winter" (episode 60).
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Serpe delle Sabbie, al potere a Dorne con Ellaria Sand',
            en: 'Sand Snake, in control of Dorne with Ellaria Sand',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Serpe delle Sabbie, alleata di Casa Tyrell e di Daenerys Targaryen',
            en: 'Sand Snake, allied with House Tyrell and Daenerys Targaryen',
          },
        },
      ],
      log: {
        it: 'È la prima delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie. Vuole la guerra contro i Lannister per vendicare il padre, e non ha pazienza per la prudenza dello zio, il principe Doran.',
        en: 'She is the first of Oberyn Martell’s bastard daughters, the Sand Snakes. She wants war on the Lannisters to avenge her father, and has no patience for the caution of her uncle, Prince Doran.',
      },
      status: [
        { episode: 44, chapter: 228, value: 'alive' },
        // Prince Doran has her locked up. The show's Areo Hotah takes her
        // into custody after the fight in the Water Gardens, "Unbowed,
        // Unbent, Unbroken" (episode 46); the books' Doran has the three
        // eldest Sand Snakes shut in the Spear Tower at the end of her own
        // gate chapter, The Captain of Guards (228).
        { episode: 46, chapter: 228, value: 'captured' },
        // Free again: brought before Prince Doran in the courtyard with
        // Ellaria, who swears allegiance to him, and pardoned with her, "The
        // Dance of Dragons" (episode 49). The books release the Sand Snakes
        // in The Watcher of A Dance with Dragons (site chapter 310), so that
        // later pin stands (#852) and nothing of it is told before then.
        { episode: 49, chapter: 310, value: 'alive' },
        // Stage 7 (#2550), the show's alone: Euron kills her with her own
        // spear when he attacks the fleet, "Stormborn" (episode 62). The
        // books leave her alive; chapter 344 only orders it.
        { episode: 62, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        sandSnake({ episode: 44, chapter: 228 }),
        // Stage 6 (#1961), the show's alone, with the role of the same scene:
        // Jaime tells the small council that the women have overthrown House
        // Martell, "Oathbreaker" (episode 53; Game of Thrones Wiki). She
        // stays a Sand Snake, as her role says there (owner, 2026-12-29,
        // #2501; #2031); House Martell ends here.
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          factions: ['sand-snakes'],
          value: { it: 'Serpi delle Sabbie, Dorne', en: 'Sand Snakes, Dorne' },
        },
      ],
    },
    // Books only: The Captain of Guards (228). The Spear Tower holds her
    // from the end of that chapter, so her status opens there. Doran has
    // her released with Obara, Tyene and Arianne in The Watcher of A Dance
    // with Dragons (site chapter 310; A Wiki of Ice and Fire, Nymeria
    // Sand), a later threshold kept (#852); episode 49 only orders it.
    'nymeria-sand': {
      relationships: season5Relationships['nymeria-sand'],
      chronicle: season5Chronicles['nymeria-sand'],
      role: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: {
            it: 'Figlia bastarda di Oberyn Martell',
            en: 'Bastard daughter of Oberyn Martell',
          },
        },
        // Stage 6 (#1961): Prince Doran sends her to King's Landing with
        // Myrcella, to take the seat on the council, in The Watcher (site
        // chapter 310; A Wiki of Ice and Fire, Chapter 38). Episode 51 only
        // orders it.
        {
          episode: 51,
          chapter: 310,
          source: 'chapter',
          value: {
            it: 'Figlia di Oberyn Martell, scelta per il seggio di Dorne nel concilio ristretto',
            en: 'Daughter of Oberyn Martell, chosen for Dorne’s seat on the small council',
          },
        },
      ],
      log: {
        it: 'È una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie, e la chiamano lady Nym. Per vendicare il padre non vuole eserciti: le bastano quattro vite, lord Tywin, la regina Cersei, ser Jaime e re Tommen.',
        en: 'She is one of Oberyn Martell’s bastard daughters, the Sand Snakes, and is called Lady Nym. To avenge her father she wants no armies: four lives will do, Lord Tywin, Queen Cersei, Ser Jaime and King Tommen.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'captured' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        sandSnake({ episode: 42, chapter: 228, source: 'chapter' }),
      ],
    },
    // The books, as Nymeria above, released with her at 310. The show's
    // side opens at "The Queen's Justice" (episode 63, #2599), its entries
    // the show's alone, each ordered by chapter 344, as Obara's season-7
    // step is.
    'tyene-sand': {
      relationships: season5Relationships['tyene-sand'],
      chronicle: season5Chronicles['tyene-sand'],
      role: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: {
            it: 'Figlia bastarda di Oberyn Martell',
            en: 'Bastard daughter of Oberyn Martell',
          },
        },
        // Stage 6 (#1961): Prince Doran sends her to King's Landing to get
        // close to the new High Septon, in The Watcher (site chapter 310; A
        // Wiki of Ice and Fire, Chapter 38). Episode 51 only orders it.
        {
          episode: 51,
          chapter: 310,
          source: 'chapter',
          value: {
            it: 'Figlia di Oberyn Martell, incaricata di avvicinarsi all’Alto Septon',
            en: 'Daughter of Oberyn Martell, charged with getting close to the High Septon',
          },
        },
        // The show's: Euron's fleet takes her at sea with her mother in
        // "Stormborn" (episode 62), and in "The Queen's Justice" (63) she is
        // brought to Cersei, who has her chained in a cell (Game of Thrones
        // Wiki, both episodes and Tyene Sand). Her gate.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Serpe delle Sabbie, prigioniera della regina Cersei',
            en: 'Sand Snake, Queen Cersei’s prisoner',
          },
        },
      ],
      // The show's log, at its gate (63): Ellaria's daughter, as "Sons of
      // the Harpy" (44) tells; taken at sea in "Stormborn" (62); poisoned
      // by Cersei with a kiss, the poison Ellaria used on Myrcella, and
      // left to die chained in the cell facing her mother in "The Queen's
      // Justice" (63; Game of Thrones Wiki, the episode and Tyene Sand).
      episodeLog: {
        it: 'È la figlia di Oberyn Martell e di Ellaria Sand, una delle Serpi delle Sabbie. Catturata in mare con la madre, viene portata alla regina Cersei, che la avvelena con un bacio e la lascia morire incatenata in una cella davanti a Ellaria.',
        en: 'She is the daughter of Oberyn Martell and Ellaria Sand, and one of the Sand Snakes. Taken at sea with her mother, she is brought to Queen Cersei, who poisons her with a kiss and leaves her to die chained in a cell facing Ellaria.',
      },
      log: {
        it: 'È una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie. Consiglia allo zio Doran di dare in sposa la principessa Myrcella al figlio di Doran, e di incoronare Myrcella regina, come vuole la legge di Dorne: i Lannister marcerebbero su Dorne e si dissanguerebbero nei suoi passi.',
        en: 'She is one of Oberyn Martell’s bastard daughters, the Sand Snakes. She urges her uncle Doran to wed Princess Myrcella to his son and crown Myrcella queen, as Dornish law allows: the Lannisters would march on Dorne and bleed in its passes.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'captured' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
        // The show's, at her gate: Cersei poisons her in the cell in "The
        // Queen's Justice" (63). Her death is not shown on screen; the Game
        // of Thrones Wiki gives that episode as her death (Tyene Sand,
        // DeathEp; the episode's Behind the scenes cites HBO's viewer's
        // guide listing her deceased after it). Owner check.
        { episode: 63, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        sandSnake({ episode: 42, chapter: 228, source: 'chapter' }),
        // The show's, at her gate: a Sand Snake of Dorne, as Obara is from
        // "Oathbreaker" (53) once the coup has ended House Martell's rule.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          factions: ['sand-snakes'],
          value: { it: 'Serpi delle Sabbie, Dorne', en: 'Sand Snakes, Dorne' },
        },
      ],
    },
    // Books only: The Captain of Guards (228), then her plot in The Soiled
    // Knight (239), The Queenmaker (247) and The Princess in the Tower
    // (266).
    'arianne-martell': {
      relationships: season5Relationships['arianne-martell'],
      chronicle: season5Chronicles['arianne-martell'],
      role: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: { it: 'Principessa di Dorne', en: 'Princess of Dorne' },
        },
        // Her father tells her that Dorne will be hers when he dies, The
        // Princess in the Tower (266). Episode 49 only orders it.
        {
          episode: 49,
          chapter: 266,
          source: 'chapter',
          value: { it: 'Erede del principe Doran', en: 'Prince Doran’s heir' },
        },
      ],
      log: {
        it: 'È la figlia maggiore del principe Doran Martell. Accoglie il padre nel Palazzo Vecchio di Lancia del Sole quando Doran torna dai Giardini dell’Acqua, e gli dice che la cugina Tyene aspetta il principe.',
        en: 'She is Prince Doran Martell’s eldest child. She greets her father at the Old Palace of Sunspear on his return from the Water Gardens, and tells him that her cousin Tyene is waiting for him.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'alive' },
        // Areo Hotah's men take her on the Greenblood, The Queenmaker
        // (247), and her father keeps her in the Spear Tower through The
        // Princess in the Tower (266). Doran has her released with Obara,
        // Nym and Tyene in The Watcher of A Dance with Dragons (site chapter
        // 310; A Wiki of Ice and Fire, Nymeria Sand, citing ADWD 38), so that
        // later pin stands (#852). Episode 49, which adapts it, only orders
        // it.
        { episode: 46, chapter: 247, source: 'chapter', value: 'captured' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only: The Queenmaker (247).
    'gerold-dayne': {
      relationships: season5Relationships['gerold-dayne'],
      chronicle: season5Chronicles['gerold-dayne'],
      role: [
        {
          episode: 46,
          chapter: 247,
          source: 'chapter',
          value: {
            it: 'Cavaliere di Alto Eremo, detto Stella Nera',
            en: 'Knight of High Hermitage, called Darkstar',
          },
        },
        // Stage 6 (#1961): Ser Balon is hunting him in the epilogue of A
        // Dance with Dragons (site chapter 344; A Wiki of Ice and Fire,
        // Balon Swann). Episode 60 only orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'chapter',
          value: {
            it: 'Cavaliere di Alto Eremo, detto Stella Nera, braccato da ser Balon Swann',
            en: 'Knight of High Hermitage, called Darkstar, hunted by Ser Balon Swann',
          },
        },
      ],
      log: {
        it: 'È un cavaliere di Casa Dayne, cugino del celebre ser Arthur Dayne. Gerold si unisce al piano della principessa Arianne per incoronare la principessa Myrcella, ma dice ad Arianne che non andrà come Arianne spera. Quando gli uomini di Areo Hotah tendono la trappola sul Sangue Verde, Gerold fugge.',
        en: 'He is a knight of House Dayne, a cousin of the famous Ser Arthur Dayne. Gerold joins Princess Arianne’s plan to crown Princess Myrcella, but tells Arianne it will not go as Arianne hopes. When Areo Hotah’s men spring their trap on the Greenblood, Gerold escapes.',
      },
      status: [
        { episode: 46, chapter: 247, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 247,
          source: 'chapter',
          value: {
            it: 'Casa Dayne di Alto Eremo',
            en: 'House Dayne of High Hermitage',
          },
        },
      ],
    },
    // #1844: Braavos, Arya at the temple of the Many-Faced God.
    // Books only: her log is Arya II's (chapter 248), where the old priest
    // makes Arya a novice and tells her and the waif to teach each other
    // their languages; the waif teaches Arya to read a lie on a face, and
    // the priest tells Arya that the girl is a grown woman who has given
    // her life to the god (A Wiki of Ice and Fire, Chapter 22 and Waif).
    'waif': {
      relationships: season5Relationships.waif,
      chronicle: season5Chronicles.waif,
      role: {
        it: 'Serva del Dio dei Mille Volti',
        en: 'Servant of the Many-Faced God',
      },
      log: {
        it: 'Serve nel tempio di Braavos dove Arya viene accolta. L’Orfana sembra una bambina pallida, ma il vecchio sacerdote del tempio dice ad Arya che l’Orfana è una donna adulta, che ha dato al dio tutta la propria vita. L’Orfana e Arya si insegnano a vicenda le loro lingue, e l’Orfana insegna ad Arya a leggere una bugia su un volto.',
        en: 'She serves in the temple in Braavos where Arya is taken in. The waif looks like a pale little girl, but the temple’s old priest tells Arya that the waif is a grown woman who has spent a lifetime serving the god. The waif and Arya teach each other their languages, and the waif teaches Arya to read a lie on a face.',
      },
      status: [
        { episode: 43, chapter: 248, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 248,
          source: 'chapter',
          value: { it: 'Uomini senza volto', en: 'Faceless Men' },
        },
      ],
    },
    // Books only: his log is Arya I's (chapter 232), where his ship brings
    // Arya under the Titan into Braavos, the captain and his crew have her
    // learn their names, and he has his elder son, Yorko, row her ashore
    // before the customs men come aboard (A Wiki of Ice and Fire, Chapter 6;
    // Ice and Fire Wiki, Ternesio Terys).
    'ternesio-terys': {
      relationships: season5Relationships['ternesio-terys'],
      chronicle: season5Chronicles['ternesio-terys'],
      role: {
        it: 'Capitano di una nave mercantile di Braavos',
        en: 'Captain of a Braavosi trading ship',
      },
      log: {
        it: 'Comanda la nave che porta Arya a Braavos, la città da cui viene il capitano. Il capitano e i suoi marinai vogliono che Arya impari i loro nomi. Prima che salgano a bordo gli uomini della dogana, il capitano fa portare Arya a terra in barca dal proprio figlio maggiore.',
        en: 'He commands the ship that carries Arya to Braavos, his home city. He and his sailors want Arya to learn their names. Before the customs men come aboard, the captain has his elder son row Arya ashore.',
      },
      status: [
        { episode: 42, chapter: 232, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 232,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // Both media, different men under one name, so every text says only
    // what both tell: Arya, under another name, meets him while she sells
    // shellfish. The show's is a brothel's doorman who tries to send her
    // away ("The Dance of Dragons", episode 49; Game of Thrones Wiki,
    // Brusco); the books' a fishmonger she sells for and lodges with (Cat
    // of the Canals, chapter 260; A Wiki of Ice and Fire, Chapter 34 and
    // Brusco). A card's first role is shared by both media, so the role
    // names neither trade.
    'brusco': {
      relationships: season5Relationships.brusco,
      chronicle: season5Chronicles.brusco,
      role: { it: 'Uomo di Braavos', en: 'Man of Braavos' },
      log: {
        it: 'Vive a Braavos. Arya, che in città si fa chiamare con un altro nome, lo incontra mentre vende molluschi per le strade.',
        en: 'He lives in Braavos. Arya, who goes by another name in the city, meets him while she sells shellfish in the streets.',
      },
      status: [{ episode: 49, chapter: 260, value: 'alive' }],
      affiliation: [
        {
          episode: 49,
          chapter: 260,
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // #1846: Winterfell, the Boltons' household and Sansa as Alayne.
    // Both media. Every text says only what both tell at their gates: she is
    // Lord Walder Frey's granddaughter, and Roose chose her because Lord
    // Walder offered her weight in silver ("The Rains of Castamere", episode
    // 29, Roose to Catelyn; Jaime V, chapter 181, Roose to Jaime and
    // Brienne). Her show pregnancy ("Kill the Boy", 45) is the show's alone
    // at the gate, and the opening role serves both media; the books tell it
    // in A Dance with Dragons' Theon I (chapter 323), a step of their own.
    'walda-frey': {
      relationships: season5Relationships['walda-frey'],
      chronicle: season5Chronicles['walda-frey'],
      // Stage 6 (#1985). In the books Theon sees that she is with child in
      // Theon I (A Wiki of Ice and Fire, Walda Frey (daughter of Merrett));
      // "The Red Woman" (51), the first season-6 episode to list the chapter,
      // orders it. The show has her and her newborn son killed in "Home"
      // (52), as her status there.
      role: [
        {
          episode: 45,
          chapter: 304,
          value: { it: 'Moglie di Roose Bolton', en: 'Roose Bolton’s wife' },
        },
        {
          episode: 51,
          chapter: 323,
          source: 'chapter',
          value: {
            it: 'Moglie di Roose Bolton, in attesa di un figlio',
            en: 'Roose Bolton’s wife, expecting a child',
          },
        },
        {
          episode: 52,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Moglie di Roose Bolton, uccisa con il figlio appena nato',
            en: 'Roose Bolton’s wife, killed with her newborn son',
          },
        },
      ],
      log: {
        it: 'È una nipote di lord Walder Frey. Roose Bolton l’ha scelta in sposa perché lord Walder ha offerto a Roose in dote il peso della ragazza in argento.',
        en: 'She is a granddaughter of Lord Walder Frey. Roose Bolton chose her as his bride because Lord Walder offered Roose her weight in silver as a dowry.',
      },
      status: [
        { episode: 45, chapter: 304, value: 'alive' },
        // Stage 6 (#1949), the show's alone: Ramsay has his dogs kill her
        // and her newborn son once he has killed Roose, in "Home" (episode
        // 52) (Game of Thrones Wiki, Walda Bolton and "Home"). The books
        // leave her alive; chapter 344 orders it.
        { episode: 52, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      // A wife takes the house the story calls her by, and keeps the one she
      // was born into (owner, 2026-12-28, #2495): her log makes her Lord
      // Walder Frey's granddaughter at her gate, in both media.
      affiliation: [
        {
          episode: 45,
          chapter: 304,
          factions: ['house-bolton', 'house-frey'],
          value: {
            it: 'Casa Bolton, nata in Casa Frey',
            en: 'House Bolton, born into House Frey',
          },
        },
      ],
    },
    // Books only: his log holds what Sansa VI of A Storm of Swords (chapter
    // 212) and Sansa I of A Feast for Crows (chapter 236) tell. In the
    // Fingers he drives the drunken singer Marillion away from Sansa; at the
    // Eyrie Petyr tells Sansa that Ser Lothor knows who she is, and that
    // Lothor and Oswell Kettleblack watch each other for him; Sansa has
    // Lothor lock young Lord Robert in the boy's room at night (A Wiki of Ice and
    // Fire, Lothor Brune, citing Chapters 68 of A Storm of Swords and 10 of
    // A Feast for Crows).
    'lothor-brune': {
      relationships: season5Relationships['lothor-brune'],
      chronicle: season5Chronicles['lothor-brune'],
      role: {
        it: 'Cavaliere al servizio di Petyr Baelish',
        en: 'Knight in Petyr Baelish’s service',
      },
      log: {
        it: 'Serve Petyr Baelish. Alle Dita, Lothor allontana da Sansa il cantastorie Marillion, ubriaco. Al Nido dell’Aquila Petyr dice a Sansa che ser Lothor sa chi è lei davvero, e che Lothor e Oswell Kettleblack si sorvegliano a vicenda per conto di Petyr. Su richiesta di Sansa, Lothor chiude il giovane lord Robert nella stanza del ragazzo per la notte.',
        en: 'He serves Petyr Baelish. In the Fingers, Lothor drives the drunken singer Marillion away from Sansa. At the Eyrie Petyr tells Sansa that Ser Lothor knows who she really is, and that Lothor and Oswell Kettleblack watch each other for Petyr. At Sansa’s request, Lothor shuts young Lord Robert in the boy’s own room for the night.',
      },
      status: [
        { episode: 41, chapter: 236, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 236,
          source: 'chapter',
          value: {
            it: 'Al servizio di Petyr Baelish',
            en: 'In Petyr Baelish’s service',
          },
        },
      ],
    },
    // #1847: Meereen. Daenerys's season-5 story is A Dance with Dragons' in
    // the books (site 272 + chapter N), so a book threshold there is kept as
    // a later one (#852) and nothing of it is told before it; a show-only
    // step is ordered by the Dance chapter its episode adapts (the Game of
    // Thrones Wiki's "In the books" lists). A Feast for Crows has no
    // Daenerys chapter.
    // His texts hold what both media tell at his gates: the show's 44, where
    // he presses Daenerys once more to reopen the fighting pits ("Sons of the
    // Harpy"; he asked first in "The Wars To Come", 41), and the books' 274,
    // where she refuses him for the sixth time (A Wiki of Ice and Fire,
    // Chapter 2 and Hizdahr zo Loraq). The show's Yunkai embassy and the
    // books' purchase of the pits are each one medium's and stay out.
    'hizdahr-zo-loraq': {
      relationships: season5Relationships['hizdahr-zo-loraq'],
      chronicle: season5Chronicles['hizdahr-zo-loraq'],
      role: [
        {
          episode: 44,
          chapter: 274,
          value: { it: 'Nobile di Meereen', en: 'Nobleman of Meereen' },
        },
        // Betrothed: in "Kill the Boy" (episode 45) Daenerys tells him in
        // his cell that she will marry him (Game of Thrones Wiki, the
        // episode and Hizdahr zo Loraq); in Daenerys V (site 302) the peace
        // he promised holds, he is "her betrothed", and she resolves to
        // marry him (A Wiki of Ice and Fire, Chapter 30). Daenerys IV (295)
        // only makes the match hang on ninety days of peace.
        {
          episode: 45,
          chapter: 302,
          value: {
            it: 'Promesso sposo della regina Daenerys',
            en: 'Queen Daenerys’s betrothed',
          },
        },
        // Stage 6 (#1988), the books' alone: the show's Hizdahr dies at 49,
        // still her betrothed. Daenerys weds him in Daenerys VII of A Dance
        // with Dragons (site 315); he is crowned by Daenerys VIII (322) and
        // rules alone once she is gone, in The Queensguard (327); Ser
        // Barristan has put him aside in The Queen's Hand (342), the pair of
        // his `captured` step (A Wiki of Ice and Fire, Chapters 43, 50, 55
        // and 70, and Hizdahr zo Loraq). 56, 57 and 58, at the same point of
        // the stage, order the first three, in the books' own order.
        {
          episode: 56,
          chapter: 315,
          source: 'chapter',
          value: {
            it: 'Marito della regina Daenerys',
            en: 'Queen Daenerys’s husband',
          },
        },
        {
          episode: 57,
          chapter: 322,
          source: 'chapter',
          value: {
            it: 'Re di Meereen, marito della regina Daenerys',
            en: 'King of Meereen, Queen Daenerys’s husband',
          },
        },
        {
          episode: 58,
          chapter: 327,
          source: 'chapter',
          value: {
            it: 'Re di Meereen, al governo della città senza Daenerys',
            en: 'King of Meereen, ruling the city without Daenerys',
          },
        },
        {
          episode: 58,
          chapter: 342,
          source: 'chapter',
          value: {
            it: 'Re di Meereen deposto da ser Barristan',
            en: 'King of Meereen, deposed by Ser Barristan',
          },
        },
      ],
      log: {
        it: 'Più volte Hizdahr chiede alla regina Daenerys la riapertura delle fosse da combattimento di Meereen. Ogni volta Daenerys rifiuta.',
        en: 'Hizdahr asks Queen Daenerys more than once to reopen the fighting pits of Meereen. Each time Daenerys refuses.',
      },
      status: [
        { episode: 44, chapter: 274, value: 'alive' },
        // Stage 5 (#1871), show only: arrested with the heads of the great
        // families in "Kill the Boy" (45), free at the pit in "The Gift" (47).
        { episode: 45, chapter: 302, source: 'episode', value: 'captured' },
        { episode: 47, chapter: 315, source: 'episode', value: 'alive' },
        // Show only: the Sons of the Harpy stab him to death at the great
        // pit in "The Dance of Dragons" (episode 49). The books' Hizdahr
        // lives through Daenerys IX (site 324), the chapter the episode
        // adapts, which only orders it.
        { episode: 49, chapter: 324, source: 'episode', value: 'deceased' },
        // #1955: the books alone. In The Kingbreaker (Chapter 67, site 339)
        // Ser Barristan seizes him in his chambers to hold him until the
        // queen returns; The Queen's Hand (Chapter 70, site 342) first has
        // him held, with a mob demanding his release (A Wiki of Ice and
        // Fire, Chapters 67 and 70), so the step takes the later chapter:
        // 339 ends before he is taken; 342 first has him in a cell (#1977).
        // "No One" (58), the first season-6 episode that lists Chapter 70,
        // only orders it.
        { episode: 58, chapter: 342, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 44,
          chapter: 274,
          value: { it: 'Grandi Padroni', en: 'Great Masters' },
        },
      ],
    },
    // #1845: the Wall, and Sam's road to Oldtown.
    // Show only: his log is what episodes 41 to 43 show. The boy from the
    // Gift whose parents the wildlings killed ("Breaker of Chains", 33) is
    // tied to Olly only in "Kill the Boy" (45), so the log leaves it out.
    // He trains in the yard of Castle Black ("The Wars To Come", 41), and
    // in "High Sparrow" (43) Jon has him bring his sword for Janos Slynt's
    // execution, and Davos has him recite the Night's Watch oath (Game of
    // Thrones Wiki, Olly and "High Sparrow").
    'olly': {
      relationships: season5Relationships.olly,
      chronicle: season5Chronicles.olly,
      role: [
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          value: {
            it: 'Attendente del Lord Comandante Jon Snow',
            en: 'Steward to Lord Commander Jon Snow',
          },
        },
        // "Mother's Mercy" (episode 50): he lures Jon out with word of his
        // uncle, and is the last of the mutineers to stab him (Game of
        // Thrones Wiki, Olly). Jon XIII of A Dance with Dragons (chapter
        // 341), which the episode adapts for the mutiny, only orders it.
        {
          episode: 50,
          chapter: 341,
          source: 'episode',
          value: {
            it: 'Attendente tra gli ammutinati contro Jon Snow',
            en: 'Steward among the mutineers against Jon Snow',
          },
        },
      ],
      log: {
        it: 'A Castello Nero si allena nel cortile con Jon Snow. Quando Jon diventa Lord Comandante, Olly è l’attendente di Jon: è Olly a portare a Jon la spada per l’esecuzione di Janos Slynt.',
        en: 'At Castle Black he trains in the yard with Jon Snow. Once Jon is Lord Commander, Olly is Jon’s steward: Olly brings Jon the sword for Janos Slynt’s execution.',
      },
      status: [
        { episode: 43, chapter: 279, source: 'episode', value: 'alive' },
        // #1984: held in the ice cells from "Home" (episode 52) until the
        // hanging, as Alliser Thorne is: captured, held without a sentence,
        // and ordered at 341 (#1973).
        { episode: 52, chapter: 341, source: 'episode', value: 'captured' },
        // Stage 6 (#1947): Jon hangs him with Alliser Thorne, Othell
        // Yarwyck and Bowen Marsh in "Oathbreaker" (episode 53) (Game of
        // Thrones Wiki, Olly and "Oathbreaker"). Chapter 344 orders it, as
        // it does theirs.
        { episode: 53, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Show only: his log is what episodes 41 and 42 show. Sam tells Gilly
    // that Denys stands against Alliser Thorne and is a good man ("The Wars
    // To Come", 41); at the choosing a brother puts his name forward, Jon
    // wins, and Denys salutes him ("The House of Black and White", 42; Game
    // of Thrones Wiki, Denys Mallister).
    'denys-mallister': {
      relationships: season5Relationships['denys-mallister'],
      chronicle: season5Chronicles['denys-mallister'],
      role: {
        it: 'Comandante della Torre delle Ombre',
        en: 'Commander of the Shadow Tower',
      },
      log: {
        it: 'Comanda la Torre delle Ombre, uno dei castelli dei Guardiani della notte. Samwell Tarly dice a Gilly che Denys è un brav’uomo e che Denys contende ad Alliser Thorne il comando dei Guardiani. Alla scelta del nuovo Lord Comandante un confratello propone Denys, ma vince Jon Snow, e Denys saluta Jon.',
        en: 'He commands the Shadow Tower, one of the Night’s Watch’s castles. Samwell Tarly tells Gilly that Denys is a good man who stands against Alliser Thorne to lead the Watch. At the choosing of the new Lord Commander a brother puts Denys forward, but Jon Snow wins, and Denys salutes Jon.',
      },
      status: [
        { episode: 42, chapter: 222, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 222,
          source: 'episode',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Books only: his log is Samwell III's (chapter 252). He watches Sam
    // fight Dareon at the Happy Port, dives into the canal after Sam, pounds
    // the water out of him, and tells him that he knows the dragons Sam has
    // asked about (A Wiki of Ice and Fire, Chapter 26 and Xhondo).
    'xhondo': {
      relationships: season5Relationships.xhondo,
      chronicle: season5Chronicles.xhondo,
      role: {
        it: 'Secondo su una nave delle Isole dell’Estate',
        en: 'Mate on a ship from the Summer Isles',
      },
      log: {
        it: 'È il secondo di una nave delle Isole dell’Estate. In un bordello di Braavos assiste alla rissa tra Samwell Tarly e Dareon, e quando Samwell viene gettato nel canale Xhondo si tuffa e tira fuori Samwell. Xhondo conosce i draghi di cui Samwell va chiedendo, e ne parla a Samwell.',
        en: 'He is the mate of a ship from the Summer Isles. In a Braavos brothel he watches Samwell Tarly fight Dareon, and when Samwell is thrown into the canal Xhondo dives in and pulls Samwell out. Xhondo knows of the dragons Samwell has been asking about, and tells Samwell so.',
      },
      status: [
        { episode: 42, chapter: 252, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 252,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // Books only: his log is the prologue's (chapter 226), whose point of
    // view he is. Five years at the Citadel without a link, he tends an old
    // archmaester and his ravens; he steals the archmaester's key for a man
    // who calls himself an alchemist, takes the gold dragon in an alley, and
    // falls dead on the cobbles (A Wiki of Ice and Fire, Prologue and Pate
    // (novice); Ice and Fire Wiki, Pate). He opens dead, as the chapter
    // ends.
    'pate': {
      relationships: season5Relationships.pate,
      chronicle: season5Chronicles.pate,
      role: { it: 'Novizio della Cittadella', en: 'Novice of the Citadel' },
      log: {
        it: 'È arrivato alla Cittadella di Vecchia Città dalle Terre dell’Ovest, e in cinque anni non ha forgiato nemmeno un anello della sua catena. Si occupa di un vecchio arcimaestro e dei corvi dell’arcimaestro. Uno sconosciuto che si fa chiamare alchimista offre a Pate un dragone d’oro in cambio della chiave dell’arcimaestro. Pate ruba la chiave e in un vicolo riceve la moneta dall’alchimista. Pate consegna la chiave e cade morto sul selciato.',
        en: 'He came to the Citadel in Oldtown from the westerlands, and in five years he has not forged a single link of his chain. He looks after an old archmaester and the archmaester’s ravens. A stranger who calls himself an alchemist offers Pate a gold dragon for the archmaester’s key. Pate steals the key, and in an alley the alchemist gives Pate the coin. Pate hands over the key and falls dead on the cobbles.',
      },
      status: [
        { episode: 41, chapter: 226, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 226,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // Books only: his log is what the prologue (226) and Samwell V (271)
    // tell. In the prologue a novice says that Marwyn believes the tales of
    // dragons and that a glass candle burns in his rooms; in Samwell V he
    // hears Sam's account of Aemon's belief about Daenerys, says the other
    // archmaesters might have killed Aemon, and leaves to find Daenerys,
    // telling Sam to forge his chain quickly and say nothing of dragons (A
    // Wiki of Ice and Fire, Prologue, Chapter 45 and Marwyn).
    'marwyn': {
      relationships: season5Relationships.marwyn,
      chronicle: season5Chronicles.marwyn,
      role: {
        it: 'Arcimaestro della Cittadella',
        en: 'Archmaester of the Citadel',
      },
      log: {
        it: 'Lo chiamano il Mago, e gli altri arcimaestri lo considerano inaffidabile. Si dice che nelle sue stanze bruci una candela di vetro. Ascolta Samwell Tarly riferire che maestro Aemon vedeva in Daenerys Targaryen la persona di cui parla la profezia, e Marwyn dice che gli altri arcimaestri avrebbero potuto uccidere Aemon per questo. Poi Marwyn parte per raggiungere Daenerys, e raccomanda a Samwell di forgiare in fretta la catena da maestro e di non parlare mai di draghi.',
        en: 'He is called the Mage, and the other archmaesters think him unsound. A glass candle is said to burn in his rooms. He hears Samwell Tarly tell how Maester Aemon believed Daenerys Targaryen to be the one the prophecy speaks of, and Marwyn says that the other archmaesters might have killed Aemon for it. Then Marwyn leaves to find Daenerys, telling Samwell to forge a maester’s chain quickly and never speak of dragons.',
      },
      status: [
        { episode: 50, chapter: 271, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 271,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // Books only: his log is what the prologue (226) and Samwell V (271)
    // tell. In the prologue he celebrates his copper link at an inn, splits
    // thrown apples with his arrows and tells his friends that Daenerys is
    // alive; in Samwell V he meets Sam at the Seneschal's Court, names
    // himself, takes Sam to Marwyn, and is told to look after Sam (A Wiki of
    // Ice and Fire, Prologue, Chapter 45 and Alleras).
    'alleras': {
      relationships: season5Relationships.alleras,
      chronicle: season5Chronicles.alleras,
      role: { it: 'Accolito della Cittadella', en: 'Acolyte of the Citadel' },
      log: {
        it: 'Lo chiamano la Sfinge: il padre era dorniano, la madre veniva dalle Isole dell’Estate. È un ottimo arciere. In una taverna di Vecchia Città festeggia un nuovo anello della sua catena e racconta agli amici che Daenerys Targaryen è viva. Quando Samwell Tarly arriva alla Cittadella, Alleras va incontro a Samwell e accompagna Samwell dall’arcimaestro Marwyn, che affida Samwell ad Alleras.',
        en: 'He is called the Sphinx: his father was Dornish, his mother from the Summer Isles. He is a fine archer. At an inn in Oldtown he celebrates a new link of his chain and tells his friends that Daenerys Targaryen is alive. When Samwell Tarly reaches the Citadel, Alleras meets Samwell and takes Samwell to Archmaester Marwyn, who leaves Samwell in Alleras’s care.',
      },
      status: [
        { episode: 50, chapter: 271, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 271,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // #1849: the Riverlands and the Iron Islands, Brienne's search, Jaime at
    // Riverrun and the kingsmoot. A books-only record's episode only orders
    // it: the one whose "In the books" list names its gate chapter (57 for
    // Jaime V, 259), or, where no episode lists it, the season-5 episode the
    // header gives the first Cersei chapter after it (42 for Brienne III,
    // 240, before Cersei IV's 243).
    // Books only: his log is what Brienne III (240) tells. At the gates of
    // Maidenpool he stops the guards from taking a farmer's eggs and wife,
    // and takes Brienne to Lord Randyll Tarly; Brienne remembers the wager he
    // and other young knights made on her at Highgarden (A Wiki of Ice and
    // Fire, Chapter 14 and Hyle Hunt).
    'hyle-hunt': {
      relationships: season5Relationships['hyle-hunt'],
      chronicle: season5Chronicles['hyle-hunt'],
      role: [
        {
          episode: 42,
          chapter: 240,
          source: 'chapter',
          value: {
            it: 'Cavaliere al servizio di lord Randyll Tarly',
            en: 'Knight in Lord Randyll Tarly’s service',
          },
        },
        // Brienne IV (246): he has followed Brienne to the Whispers, sent by
        // Lord Randyll to stay at her side in case she finds Sansa (Chapter
        // 20). No episode lists the chapter; 43, the episode of Cersei V
        // (250), orders it.
        {
          episode: 43,
          chapter: 246,
          source: 'chapter',
          value: {
            it: 'Cavaliere mandato da lord Randyll Tarly a seguire Brienne di Tarth',
            en: 'Knight sent by Lord Randyll Tarly to follow Brienne of Tarth',
          },
        },
        // Brienne V (251): Hyle tells Brienne he is no longer in Lord
        // Tarly's service and rides on with her (Chapter 25). "The Broken
        // Man" (57) lists the chapter and orders it.
        {
          episode: 57,
          chapter: 251,
          source: 'chapter',
          value: {
            it: 'Cavaliere non più al servizio di lord Randyll Tarly, in viaggio con Brienne di Tarth',
            en: 'Knight no longer in Lord Randyll Tarly’s service, riding with Brienne of Tarth',
          },
        },
      ],
      log: {
        it: 'Alle porte di Maidenpool salva Brienne di Tarth da uno scontro con le guardie e porta Brienne da lord Randyll Tarly. Ad Alto Giardino Hyle era stato uno dei giovani cavalieri che avevano corteggiato Brienne per una scommessa.',
        en: 'At the gates of Maidenpool he saves Brienne of Tarth from a fight with the guards and takes Brienne to Lord Randyll Tarly. At Highgarden, Hyle was one of the young knights who courted Brienne for a wager.',
      },
      status: [
        { episode: 42, chapter: 240, source: 'chapter', value: 'alive' },
        // Brienne VIII (268): the outlaws take Brienne, Podrick and Hyle to
        // their leader, who sentences them to hang; the chapter ends with
        // the nooses tightening, so the status stays `captured`. "No One"
        // (58) lists the chapter and orders it.
        { episode: 58, chapter: 268, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 240,
          source: 'chapter',
          value: {
            it: 'Casa Hunt, al servizio di Casa Tarly',
            en: 'House Hunt, in House Tarly’s service',
          },
        },
        {
          episode: 57,
          chapter: 251,
          source: 'chapter',
          value: { it: 'Casa Hunt', en: 'House Hunt' },
        },
      ],
    },
    // Books only: his log is what Brienne III (240) tells. At the Stinking
    // Goose he tells Brienne of a fool who paid him to find a ship for
    // himself and two girls, whom he sent to an old smugglers' cove past
    // Crackclaw Point, and agrees to take her there for a price (A Wiki of
    // Ice and Fire, Chapter 14 and Dick Crabb).
    'nimble-dick': {
      relationships: season5Relationships['nimble-dick'],
      chronicle: season5Chronicles['nimble-dick'],
      role: {
        it: 'Guida assoldata da Brienne di Tarth',
        en: 'Guide hired by Brienne of Tarth',
      },
      log: {
        it: 'In una taverna di Maidenpool racconta a Brienne di Tarth di un giullare: il giullare aveva pagato Dick per una nave per sé e per due ragazze. Dick aveva mandato il giullare a una vecchia cala di contrabbandieri, e per una bella somma Dick si offre di portarci Brienne.',
        en: 'At an inn in Maidenpool he tells Brienne of Tarth about a fool: the fool paid Dick for a ship for himself and two girls. Dick sent the fool to an old smugglers’ cove, and for a good sum Dick offers to take Brienne there.',
      },
      status: [
        { episode: 42, chapter: 240, source: 'chapter', value: 'alive' },
        // Brienne IV (246): at the Whispers the fool, Shagwell, kills him
        // with a morningstar (Chapter 20). Ordered at 43, as Hyle's step.
        { episode: 43, chapter: 246, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 240,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // Both media; the gate texts hold what both tell at his gates. The
    // show's "The Door" (55) has him claim the Salt Throne at the kingsmoot
    // after years away; the books' The Iron Captain (244) has him come to Old
    // Wyk for the kingsmoot, almost three years after Balon banished him
    // (Game of Thrones Wiki, Euron Greyjoy and "The Door"; A Wiki of Ice and
    // Fire, Chapter 18). His opening role tells the throne without the crown
    // (#1990): the show crowns him in the gate episode itself, and in the
    // books he already sits in the Seastone Chair before the kingsmoot
    // (Chapters 1 and 18). The books' crown is a dated step.
    'euron-greyjoy': {
      relationships: season5Relationships['euron-greyjoy'],
      chronicle: season5Chronicles['euron-greyjoy'],
      role: [
        {
          episode: 55,
          chapter: 244,
          value: {
            it: 'Capitano degli uomini di ferro, salito sul trono del fratello Balon',
            en: 'Ironborn captain, who has taken his brother Balon’s throne',
          },
        },
        // The Drowned Man (245): the captains acclaim him king (A Wiki of
        // Ice and Fire, Chapter 19). The show's crowning in "The Door" (55)
        // falls on his gate, where a second shared step cannot sit, so the
        // step is the books' and episode 55, which lists the chapter, only
        // orders it.
        {
          episode: 55,
          chapter: 245,
          source: 'chapter',
          value: {
            it: 'Re delle Isole di Ferro',
            en: 'King of the Iron Islands',
          },
        },
        // Stage 7 (#2550), the show's alone: Cersei takes him as an ally and
        // names him commander of her fleet, "The Queen's Justice" (episode
        // 63). Chapter 344 only orders it, and his affiliation below.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Re delle Isole di Ferro, comandante della flotta della regina Cersei',
            en: 'King of the Iron Islands, commander of Queen Cersei’s fleet',
          },
        },
      ],
      log: {
        it: 'Dopo anni passati per mare è tornato alle Isole di Ferro per reclamare il trono del defunto fratello Balon.',
        en: 'After years at sea, he is back in the Iron Islands to claim the throne of his late brother Balon.',
      },
      status: [
        { episode: 55, chapter: 244, value: 'alive' },
        // Jaime runs him through below the Red Keep and he dies of the
        // wound in "The Bells" (episode 72, #2524). The show's alone: the
        // books leave him alive, so chapter 344, their last, only orders it.
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 244,
          factions: ['house-greyjoy'],
          value: { it: 'Casa Greyjoy', en: 'House Greyjoy' },
        },
        // Stage 7 (#2550), the show's alone: see his role. Its faction tags
        // stay as they were (#2573).
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          factions: ['house-greyjoy'],
          value: {
            it: 'Casa Greyjoy, alleata della regina Cersei',
            en: 'House Greyjoy, allied with Queen Cersei',
          },
        },
      ],
    },
    // Books only: her log is what Jaime V (259) tells. She comes to Jaime's
    // tent before Riverrun with Emmon, tells him he would do better to
    // behead Edmure than parley, and that Tyrion, not Jaime, is Tywin's son
    // (A Wiki of Ice and Fire, Chapter 33 and Genna Lannister).
    'genna-lannister': {
      relationships: season5Relationships['genna-lannister'],
      chronicle: season5Chronicles['genna-lannister'],
      role: {
        it: 'Sorella di Tywin Lannister, moglie di Emmon Frey',
        en: 'Tywin Lannister’s sister, Emmon Frey’s wife',
      },
      log: {
        it: 'Va a trovare il nipote Jaime Lannister davanti a Delta delle Acque con il marito, Emmon Frey. Rimasta sola con Jaime, Genna sostiene che Jaime farebbe meglio a decapitare Edmure Tully che a trattare, e che il figlio di Tywin è Tyrion, non Jaime.',
        en: 'She visits her nephew Jaime Lannister outside Riverrun with her husband, Emmon Frey. Alone with Jaime, Genna says that Jaime would do better to behead Edmure Tully than to parley, and that Tyrion, not Jaime, is Tywin’s son.',
      },
      status: [
        { episode: 57, chapter: 259, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 259,
          source: 'chapter',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
    },
    // Books only: his log is what Jaime V (259) tells. Named Lord of
    // Riverrun while the castle still holds out, he complains to Jaime that
    // a siege will damage his seat, and is outraged to hear that Petyr
    // Baelish is Lord Paramount of the Trident (A Wiki of Ice and Fire,
    // Chapter 33 and Emmon Frey).
    'emmon-frey': {
      relationships: season5Relationships['emmon-frey'],
      chronicle: season5Chronicles['emmon-frey'],
      role: [
        {
          episode: 57,
          chapter: 259,
          source: 'chapter',
          value: {
            it: 'Figlio di lord Walder Frey, nominato lord di Delta delle Acque',
            en: 'Lord Walder Frey’s son, named Lord of Riverrun',
          },
        },
        // Jaime VII (270): Riverrun yields, and he is "Lord of Riverrun in
        // fact as well as name" (A Wiki of Ice and Fire, Chapter 44).
        // Ordered at 58, which lists the chapter, as Ryman Frey's death is.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: { it: 'Lord di Delta delle Acque', en: 'Lord of Riverrun' },
        },
      ],
      log: {
        it: 'La Corona lo ha nominato lord di Delta delle Acque, ma il castello resiste ancora all’assedio. Emmon si lamenta con Jaime Lannister che l’assedio rovinerà il castello, e si indigna quando Jaime spiega a Emmon che il lord di Delta delle Acque è vassallo di Petyr Baelish.',
        en: 'The Crown has named him Lord of Riverrun, but the castle still holds out against a siege. Emmon complains to Jaime Lannister that the siege will damage the castle, and is outraged when Jaime tells Emmon that Riverrun’s lord is Petyr Baelish’s vassal.',
      },
      status: [
        { episode: 57, chapter: 259, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 259,
          source: 'chapter',
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
    },
    // Books only: his log is what Jaime V (259) tells. He commands the
    // camps before Riverrun, complains of the Freys and of Ryman's daily
    // noose for Edmure, and keeps the hair he had vowed not to cut until his
    // father was avenged, a vengeance Robb Stark took from him (A Wiki of Ice and Fire, Chapter 33 and Daven Lannister).
    'daven-lannister': {
      relationships: season5Relationships['daven-lannister'],
      chronicle: season5Chronicles['daven-lannister'],
      role: [
        {
          episode: 57,
          chapter: 259,
          source: 'chapter',
          value: {
            it: 'Comandante dei Lannister all’assedio di Delta delle Acque',
            en: 'Lannister commander at the siege of Riverrun',
          },
        },
        // Jaime VII (270): Riverrun yields and the siege ends (Chapter 44).
        // Ordered at 58, as Emmon's step.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Comandante dei Lannister nelle Terre dei Fiumi',
            en: 'Lannister commander in the riverlands',
          },
        },
      ],
      log: {
        it: 'Comanda l’accampamento dei Lannister davanti a Delta delle Acque. Al cugino Jaime Lannister si lamenta dei Frey: ogni mattina Ryman Frey minaccia di impiccare Edmure Tully se il castello non si arrende. Daven porta ancora i capelli lunghi, che aveva giurato di non tagliare finché il padre non fosse stato vendicato.',
        en: 'He commands the Lannister camps before Riverrun. To his cousin Jaime Lannister he complains about the Freys: every morning Ryman Frey threatens to hang Edmure Tully unless the castle yields. Daven still wears the long hair he had vowed not to cut until his father was avenged.',
      },
      status: [
        { episode: 57, chapter: 259, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 57,
          chapter: 259,
          source: 'chapter',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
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
      // Rosby is also his town, and Lady Bethany Rosby another woman.
      shortNames: { drop: ['Rosby'] },
      summary: {
        it: 'Un vecchio lord malato che la regina nomina maestro del conio.',
        en: 'An old and sickly lord whom the queen names master of coin.',
      },
      visual: { art: 'gyles-rosby', tint: 'lavender' },
    },
    // Books: Jaime II (site chapter 242), where Jaime urges Cersei to name
    // him master of ships (A Wiki of Ice and Fire, Chapter 16). Owner check:
    // Tyrion VIII of A Clash of Kings (site 110, Chapter 36) has Littlefinger
    // speak of Lord Paxter at the small council. Both chapters name him only
    // in reported speech, with no quoted line, so the later one is kept as
    // the safe pin. The character lists of 28, 163, 172, 203, 210, 233 and
    // 238 never count. The show has no Paxter; episode 42 only
    // orders him, as it does Aurane Waters, named in the same scene.
    {
      id: 'paxter-redwyne',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 242,
      name: { it: 'Paxter Redwyne', en: 'Paxter Redwyne' },
      // Redwyne is also his fleet, his sons and the straits off his island.
      shortNames: { drop: ['Redwyne'] },
      summary: {
        it: 'Un lord giurato ai Tyrell, la cui flotta serve la corona.',
        en: 'A lord sworn to the Tyrells, whose fleet serves the crown.',
      },
      visual: { art: 'paxter-redwyne', tint: 'violet' },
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
      // Ordinary words (Bael the Bard, blue eyes).
      shortNames: { drop: ['Blue', 'Bard', 'Bardo'] },
      summary: {
        it: 'Un cantore di corte, tra i preferiti della regina Margaery.',
        en: 'A singer at court, one of Queen Margaery’s favourites.',
      },
      visual: { art: 'blue-bard', tint: 'blue' },
    },
    // #1843: Dorne.
    // Show: "Sons of the Harpy" (episode 44), where Ellaria tells the Sand
    // Snakes that "Prince Doran will weep for your father, but nothing else"
    // (the episode page's quotes). He first appears in "The House of Black
    // and White" (42), where the lines quoted call him only "the Prince"
    // (owner check). Books: The Captain of Guards (site chapter 228), where
    // Obara, Nym and Tyene each confront him (A Wiki of Ice and Fire,
    // Chapter 2); the line that names him is not quoted on the page.
    {
      id: 'doran-martell',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 228,
      nameSaidAt: 31,
      name: { it: 'Doran Martell', en: 'Doran Martell' },
      summary: {
        it: 'Il principe di Dorne, fratello maggiore di Oberyn Martell, costretto dalla gotta a non camminare.',
        en: 'The Prince of Dorne, Oberyn Martell’s elder brother, whom gout keeps from walking.',
      },
      visual: { art: 'doran-martell', tint: 'orange' },
    },
    // Show: "Unbowed, Unbent, Unbroken" (episode 46), where Prince Doran
    // asks Areo whether he still remembers how to use his longaxe (the
    // episode page's synopsis; the line is not quoted). He first appears in
    // "The House of Black and White" (42), barring Ellaria's way (owner
    // check). Books: The Captain of Guards (228), his own chapter, where he
    // bars Obara from the prince (A Wiki of Ice and Fire, Chapter 2).
    {
      id: 'areo-hotah',
      kind: 'character',
      revealedAtEpisode: 46,
      revealedAtChapter: 228,
      name: { it: 'Areo Hotah', en: 'Areo Hotah' },
      summary: {
        it: 'Il capitano delle guardie del principe Doran Martell. Porta un’ascia dal lungo manico.',
        en: 'The captain of Prince Doran Martell’s guards, armed with a longaxe.',
      },
      visual: { art: 'areo-hotah', tint: 'ocher' },
    },
    // Show only: "Unbowed, Unbent, Unbroken" (episode 46), where he
    // introduces himself to Jaime and Bronn in the Water Gardens (Game of
    // Thrones Wiki, Trystane Martell); "The Dance of Dragons" (49) has
    // Doran say "my son, Prince Trystane" (quoted). He walks with Myrcella
    // in "The House of Black and White" (42), unnamed in the lines quoted
    // (owner check). A Feast for Crows only mentions him; chapter 247 only
    // orders him.
    {
      id: 'trystane-martell',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 46,
      revealedAtChapter: 247,
      name: { it: 'Trystane Martell', en: 'Trystane Martell' },
      summary: {
        it: 'Il figlio del principe Doran Martell, promesso sposo della principessa Myrcella.',
        en: 'Prince Doran Martell’s son, betrothed to Princess Myrcella.',
      },
      visual: { art: 'trystane-martell', tint: 'yellow' },
    },
    // Show: "Sons of the Harpy" (episode 44), where Ellaria asks "Obara?"
    // whether she is with her (the episode page's quotes). Books: The
    // Captain of Guards (228), where Nymeria tells Doran that "Obara would
    // make Oldtown our father's funeral pyre" (A Wiki of Ice and Fire,
    // Nymeria Sand, quotes, citing Chapter 2; the page is in the shared
    // Firecrawl cache). The chapter's own synopsis quotes no line that
    // names her.
    {
      id: 'obara-sand',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 228,
      name: { it: 'Obara Sand', en: 'Obara Sand' },
      summary: {
        it: 'La prima delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie.',
        en: 'The first of Oberyn Martell’s bastard daughters, the Sand Snakes.',
      },
      visual: { art: 'obara-sand', tint: 'orange' },
    },
    // Books only: The Captain of Guards (228), where she meets Doran on the
    // road to Sunspear; the synopsis calls her Lady Nym, and the lines
    // quoted on the pages read do not say her name (owner check). The show
    // calls her "Nym" in "Sons of the Harpy" (44) and later; a short name
    // is not the record's name, so the show side waits (owner check).
    // Episode 42, which adapts the chapter, only orders her.
    {
      id: 'nymeria-sand',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Nymeria Sand', en: 'Nymeria Sand' },
      summary: {
        it: 'Una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie, detta lady Nym.',
        en: 'One of Oberyn Martell’s bastard daughters, the Sand Snakes, called Lady Nym.',
      },
      visual: { art: 'nymeria-sand', tint: 'violet' },
    },
    // Books: The Captain of Guards (228), where Arianne tells her father
    // that Tyene Sand awaits him in the throne room (A Wiki of Ice and
    // Fire, Chapter 2; the line is not quoted). Show (#2599): "The Queen's
    // Justice" (episode 63), where Varys tells Daenerys that Yara, Ellaria
    // and Tyene were captured (the episode page's synopsis; reported
    // speech, first name only: owner check). She is on screen from "Sons
    // of the Harpy" (44), but no line quoted or synopsis read to episode 62
    // has her name said. The two gates are far out of step, so the pair
    // vouches for no chapter table row. The summary holds in both media;
    // her log and her place are each medium's own (see her dossier, and
    // Sunspear's).
    {
      id: 'tyene-sand',
      kind: 'character',
      revealedAtEpisode: 63,
      revealedAtChapter: 228,
      unanchored: true,
      name: { it: 'Tyene Sand', en: 'Tyene Sand' },
      summary: {
        it: 'Una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie.',
        en: 'One of Oberyn Martell’s bastard daughters, the Sand Snakes.',
      },
      visual: { art: 'tyene-sand', tint: 'pink' },
    },
    // Books only: The Captain of Guards (228), where Princess Arianne
    // greets her father at the Old Palace (A Wiki of Ice and Fire, Chapter
    // 2; the line that names her is not quoted). The Soiled Knight (239)
    // has her with Arys Oakheart. The show has no Arianne; episode 42 only
    // orders her.
    {
      id: 'arianne-martell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Arianne Martell', en: 'Arianne Martell' },
      summary: {
        it: 'La figlia maggiore del principe Doran Martell, principessa di Dorne.',
        en: 'Prince Doran Martell’s eldest child, a princess of Dorne.',
      },
      visual: { art: 'arianne-martell', tint: 'magenta' },
    },
    // Books only: The Queenmaker (247), where Arianne introduces Myrcella
    // to her companions and Myrcella thinks of Arthur Dayne on meeting him
    // (A Wiki of Ice and Fire, Chapter 21; the line is not quoted). The
    // show has no Darkstar; episode 46 only orders him.
    {
      id: 'gerold-dayne',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 46,
      revealedAtChapter: 247,
      name: { it: 'Gerold Dayne', en: 'Gerold Dayne' },
      shortNames: { add: ['Darkstar', 'Stella Nera'] },
      summary: {
        it: 'Un cavaliere di Casa Dayne di Alto Eremo detto Stella Nera, tra i compagni della principessa Arianne.',
        en: 'A knight of House Dayne of High Hermitage called Darkstar, one of Princess Arianne’s companions.',
      },
      visual: { art: 'gerold-dayne', tint: 'blue' },
    },
    // #1844: Braavos.
    // Books: Arya II (site chapter 248), the old priest tells Arya of "The
    // one you call waif" (A Wiki of Ice and Fire, Waif, quotes, citing
    // Chapter 22).
    // Arya I (232) has her appear, named only in Arya's narration (owner
    // check). The show's acolyte (from "High Sparrow", episode 43) is never
    // called the waif aloud on the pages read, so the record is the books'
    // alone; episode 43, which adapts Arya II, only orders it. Italian:
    // "L'Orfana", Italian Wikipedia's cast table for the show; the Mondadori
    // form is not checked.
    {
      id: 'waif',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 43,
      revealedAtChapter: 248,
      name: { it: 'Orfana', en: 'Waif' },
      summary: {
        it: 'Una ragazza pallida che serve nel tempio di Braavos dove Arya viene accolta.',
        en: 'A pale girl who serves in the temple in Braavos where Arya is taken in.',
      },
      visual: { art: 'waif', tint: 'ivory' },
    },
    // Books: Arya I (site chapter 232), the captain makes sure Arya knows
    // his name before she goes ashore (Ice and Fire Wiki, Ternesio Terys; A
    // Wiki of Ice and Fire, Chapter 6: the sailors and the captain try to
    // get her to learn their names). The line is not quoted (owner check).
    // Stage 4 left him pending from Arya XIII (218), where the synopsis calls
    // him the captain. The show's captain ("The Children", 40; "The House of
    // Black and White", 42) is never named aloud on the pages read, so the
    // record is the books' alone; episode 42, which adapts Arya I, only
    // orders it.
    {
      id: 'ternesio-terys',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 232,
      name: { it: 'Ternesio Terys', en: 'Ternesio Terys' },
      summary: {
        it: 'Il capitano braavosiano che porta Arya a Braavos.',
        en: 'The Braavosi captain who carries Arya to his home city.',
      },
      visual: { art: 'ternesio-terys', tint: 'azure' },
    },
    // Show: "The Dance of Dragons" (episode 49), Lhara: "Oh, let her in,
    // Brusco, I'm hungry" (Game of Thrones Wiki, Lhara, quoted).
    // Books: Cat of the Canals (site chapter 260), his first appearance: Arya
    // sells his shellfish and sleeps with his daughters (A Wiki of Ice and
    // Fire, Chapter 34). Arya II (248) names him aloud before he appears,
    // when the old priest tells Arya to find a fishmonger named Brusco; the
    // gate is his first appearance after it, as Doran's is after his name is
    // said in season 4 (owner check: whether 260 says the name aloud, or
    // 248 should be the gate). Episode 49 adapts A Dance with Dragons'
    // chapters for Arya, far from 260, so the pair vouches for no chapter
    // table row.
    {
      id: 'brusco',
      kind: 'character',
      revealedAtEpisode: 49,
      revealedAtChapter: 260,
      unanchored: true,
      name: { it: 'Brusco', en: 'Brusco' },
      summary: {
        it: 'Un uomo di Braavos che Arya incontra mentre vende molluschi per la città.',
        en: 'A man of Braavos whom Arya meets while she sells shellfish in the city.',
      },
      visual: { art: 'brusco', tint: 'sand' },
    },
    // #1846: Winterfell.
    // Show: "Kill the Boy" (episode 45), Roose at dinner: "Walda and I have
    // some good news as well" (Game of Thrones Wiki, the episode's quotes).
    // She is on screen from "The Lion and the Rose" (32) and greets Sansa in
    // "High Sparrow" (43), named only in the synopses there.
    // Books: Reek III of A Dance with Dragons (site chapter 304), Roose to
    // Theon: "Lady Walda is a Frey" (Ice and Fire Wiki, Walda Frey, quoted).
    // That is past the stage, a later threshold kept (#852): a book reader
    // at 271 never sees her. Lower book points (owner check): Arya X of A
    // Clash of Kings (138), where Qyburn reads Roose a letter from her;
    // Jaime V (181), where Roose tells Jaime and Brienne he chose to wed
    // Walda Frey (synopsis, not quoted); Catelyn VII (195), where she speaks
    // at the wedding feast, named in narration. Roose's book chronicle at 181
    // and his relationship notes, the first ordered at episode 20, say the
    // name before the record opens (`nameSaidAt`). Italian: Italian
    // Wikipedia's section "Walda Frey".
    {
      id: 'walda-frey',
      kind: 'character',
      revealedAtEpisode: 45,
      revealedAtChapter: 304,
      nameSaidAt: 20,
      name: { it: 'Walda Frey', en: 'Walda Frey' },
      summary: {
        it: 'La giovane moglie di Roose Bolton, una nipote di lord Walder Frey.',
        en: 'Roose Bolton’s young wife, a granddaughter of Lord Walder Frey.',
      },
      visual: { art: 'walda-frey', tint: 'pink' },
    },
    // Books: Sansa I of A Feast for Crows (site chapter 236), Petyr to
    // Sansa: "Ser Lothor knows as well" (A Wiki of Ice and Fire, Lothor
    // Brune and Oswell Kettleblack, quoted, citing Chapter 10). Lower
    // points (owner check): Sansa VI of A Storm of Swords (212), where
    // Sansa's thoughts name him, and the tourneys of the first two books,
    // where narration names him among the jousters. Robar Royce's chronicle
    // names him at the Hand's tourney, ordered at episode 4 (`nameSaidAt`).
    // The show's Lothor is a bit part of "The North Remembers" (episode 11)
    // with no season-5 scene, so the record is the books' alone; no season-5
    // episode lists Sansa I, and episode 41, the season's first Vale
    // episode, only orders it. Italian: the name as Italian Wikipedia's
    // Dontos Hollard section writes it; no section of its own.
    {
      id: 'lothor-brune',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 236,
      nameSaidAt: 4,
      name: { it: 'Lothor Brune', en: 'Lothor Brune' },
      summary: {
        it: 'Un cavaliere al servizio di Petyr Baelish al Nido dell’Aquila.',
        en: 'A knight in Petyr Baelish’s service at the Eyrie.',
      },
      visual: { art: 'lothor-brune', tint: 'ocher' },
    },
    // #1847: Meereen.
    // Show: "Sons of the Harpy" (episode 44), where Daario tells Daenerys
    // that the day's supplicants are waiting, Hizdahr zo Loraq first among
    // them (Game of Thrones Wiki, the episode, Daario Naharis and Barristan
    // Selmy; reported speech, not quoted: owner check). He is seen from
    // "Breaker of Chains" (33) and petitions in "The Laws of Gods and Men"
    // (36), "The Wars To Come" (41) and "The House of Black and White" (42),
    // named there in narration only (owner checks). Books: Daenerys I (site
    // chapter 274), where Daenerys says "Hizdahr, if you could marshal
    // armies as you marshal arguments" (A Wiki of Ice and Fire, Hizdahr zo
    // Loraq, quotes, citing Chapter 2), a later book threshold kept (#852).
    {
      id: 'hizdahr-zo-loraq',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 274,
      name: { it: 'Hizdahr zo Loraq', en: 'Hizdahr zo Loraq' },
      summary: {
        it: 'Un nobile di Meereen. Chiede con insistenza alla regina Daenerys la riapertura delle fosse da combattimento della città.',
        en: 'A nobleman of Meereen who presses Queen Daenerys to reopen the city’s fighting pits.',
      },
      visual: { art: 'hizdahr-zo-loraq', tint: 'violet' },
    },
    // #1845: the Wall, and Sam's road to Oldtown.
    // Show: "High Sparrow" (episode 43), Jon: "Take Lord Janos outside.
    // Olly, bring me my sword." (Game of Thrones Wiki, "High Sparrow",
    // quotes). Seasons 4 and 5 show him from "Breaker of Chains" (33) with
    // no spoken naming on the pages read (owner check). The books have no
    // Olly; Jon II of A Dance with Dragons (chapter 279), which the episode
    // adapts for the execution, only orders him. Italian: Italian
    // Wikipedia's Olly section.
    {
      id: 'olly',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 43,
      revealedAtChapter: 279,
      name: { it: 'Olly', en: 'Olly' },
      summary: {
        it: 'Un ragazzo dei Guardiani della notte, attendente del Lord Comandante Jon Snow.',
        en: 'A boy of the Night’s Watch, steward to Lord Commander Jon Snow.',
      },
      visual: { art: 'olly', tint: 'ice' },
    },
    // Show: "The House of Black and White" (episode 42), his first
    // appearance: at the choosing, a brother names Denys Mallister,
    // Commander of the Shadow Tower, as a candidate (Game of Thrones Wiki,
    // episode synopsis, reported). "The Wars To Come" (41) names him
    // before he is seen, Sam to Gilly: "Ser Denys Mallister has commanded
    // the Shadow Tower for 20 years" (Game of Thrones Wiki, Denys
    // Mallister, quoted). The gate stays at his first appearance, as
    // Brusco's does; whether that line moves it to 41 is an owner check.
    // Books: no quote read says his name in Samwell IV (219), Samwell V
    // (222) or Jon XII (223), as stage 4 found (#1752), so the record is
    // the show's alone; Samwell V, which the episode adapts for the
    // choosing, only orders it. Italian: the name is kept; Italian
    // Wikipedia has no section for him.
    {
      id: 'denys-mallister',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 42,
      revealedAtChapter: 222,
      name: { it: 'Denys Mallister', en: 'Denys Mallister' },
      summary: {
        it: 'Il comandante della Torre delle Ombre, uno dei castelli dei Guardiani della notte.',
        en: 'The commander of the Shadow Tower, one of the Night’s Watch’s castles.',
      },
      visual: { art: 'denys-mallister', tint: 'blue' },
    },
    // Books: Samwell III (site chapter 252), Xhondo to Sam after pulling him
    // from the canal: "Xhondo knows these dragons." (A Wiki of Ice and
    // Fire, Xhondo, quotes, citing Chapter 26). The show has no Xhondo;
    // episode 42, which adapts Samwell III for Arya's bravos, only orders
    // him. Italian: the name is kept; no Italian Wikipedia section, and the
    // Mondadori form is not checked.
    {
      id: 'xhondo',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 252,
      name: { it: 'Xhondo', en: 'Xhondo' },
      summary: {
        it: 'Un marinaio delle Isole dell’Estate che a Braavos salva Samwell Tarly dal canale.',
        en: 'A sailor from the Summer Isles who pulls Samwell Tarly from a canal in Braavos.',
      },
      visual: { art: 'xhondo', tint: 'orange' },
    },
    // Books: the prologue (site chapter 226), his own point of view; the
    // white ravens he tends call "Pate, Pate, Pate" whenever they see him
    // (A Wiki of Ice and Fire, Pate (novice): a paraphrase, not a quote
    // block, and not tied to the theft). No quote read has a person say
    // his name in the chapter (owner check). The show has no Pate; no
    // season-5 episode adapts the prologue, so the season's first episode,
    // 41, only orders him.
    // Italian: Italian Wikipedia's Pate section.
    {
      id: 'pate',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 226,
      name: { it: 'Pate', en: 'Pate' },
      summary: {
        it: 'Un novizio della Cittadella di Vecchia Città, che in cinque anni non ha forgiato un solo anello.',
        en: 'A novice of the Citadel in Oldtown who forged not a single link in five years.',
      },
      visual: { art: 'pate', tint: 'sand' },
    },
    // Books: Samwell V (site chapter 271), his first appearance, where
    // Alleras tells Sam that one archmaester will believe him: Archmaester
    // Marwyn (A Wiki of Ice and Fire, Chapter 45, reported). The prologue
    // (226) names him aloud before he appears, Armen's "Marwyn is unsound"
    // (A Wiki of Ice and Fire, Marwyn, quotes); the gate is his first
    // appearance after it, as Brusco's is (owner check). The show has no
    // Marwyn; no season-5 episode adapts Samwell V, so the season's last
    // episode, 50, only orders him. Italian: the name is kept; no Italian
    // Wikipedia section, and the Mondadori form is not checked.
    {
      id: 'marwyn',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 271,
      name: { it: 'Marwyn', en: 'Marwyn' },
      summary: {
        it: 'Un arcimaestro della Cittadella, detto il Mago.',
        en: 'An archmaester of the Citadel, called the Mage.',
      },
      visual: { art: 'marwyn', tint: 'violet' },
    },
    // Books: Samwell V (site chapter 271), to Sam: "An acolyte. Alleras, by
    // some called Sphinx." (A Wiki of Ice and Fire, Alleras, quotes, citing
    // Chapter 45). The prologue (226) has him appear, named only in Pate's
    // narration on the pages read (owner check). The show has no Alleras;
    // the season's last episode, 50, only orders him. Italian: the name is
    // kept; no Italian Wikipedia section, and the Mondadori form is not
    // checked.
    {
      id: 'alleras',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 271,
      name: { it: 'Alleras', en: 'Alleras' },
      summary: {
        it: 'Un accolito della Cittadella e abile arciere, detto la Sfinge.',
        en: 'An acolyte of the Citadel and a fine archer, called the Sphinx.',
      },
      visual: { art: 'alleras', tint: 'green' },
    },
    // #1849: the Riverlands and the Iron Islands.
    // Books: Brienne III (site chapter 240), his first appearance, Brienne
    // to Podrick: "Ser Hyle was one of them." (A Wiki of Ice and Fire, Hyle
    // Hunt, quotes, citing Chapter 14). Samwell II (241) only mentions him,
    // after the gate. The show has no Hyle; 42, the season-5 episode the
    // header gives the chapters before Cersei IV (243), only orders him.
    // Italian: Italian Wikipedia's Brienne section writes "ser Hyle Hunt";
    // he has no section of his own, and the Mondadori form is not checked.
    {
      id: 'hyle-hunt',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 240,
      name: { it: 'Hyle Hunt', en: 'Hyle Hunt' },
      summary: {
        it: 'Un cavaliere al servizio di lord Randyll Tarly a Maidenpool.',
        en: 'A knight in Lord Randyll Tarly’s service at Maidenpool.',
      },
      visual: { art: 'hyle-hunt', tint: 'ocher' },
    },
    // Books: Brienne III (site chapter 240), his first appearance, to
    // Brienne: "Nimble Dick will say it." (A Wiki of Ice and Fire, Dick
    // Crabb, quotes, citing Chapter 14). Brienne II (235) has a dwarf
    // brother send Brienne to find him, a line the pages read report and
    // do not quote (owner check). The record takes the name he gives
    // himself; "Crabb" is first said in Brienne IV (246). The show has no
    // Dick; 42 only orders him, as Hyle. Italian: the alias on the Italian
    // Game of Thrones Wiki's Dick Crabb page (#2111), not checked against a
    // printed Mondadori edition.
    {
      id: 'nimble-dick',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 240,
      name: { it: 'Dick lo Svelto', en: 'Nimble Dick' },
      summary: {
        it: 'Una guida che si offre di portare Brienne di Tarth a una vecchia cala di contrabbandieri.',
        en: 'A guide who offers to take Brienne of Tarth to an old smugglers’ cove.',
      },
      visual: { art: 'nimble-dick', tint: 'sand' },
    },
    // Show: "The Door" (episode 55), the safe later pin, as Aeron's: the
    // Game of Thrones Wiki gives "Home" (52) as his first appearance, where
    // he reveals himself to Balon in the synopsis's words, and quotes no
    // line that says his name in either episode (owner check). Books: The
    // Iron Captain (site chapter 244), his first appearance, Baelor
    // Blacktyde at the feast: "Euron is maddest of them all" (A Wiki of Ice
    // and Fire, Chapter 18, quoted in the synopsis). Earlier lines name him
    // before he appears, as Doran's and Brusco's were: Theon II of A Clash
    // of Kings (98), Theon to Esgred, and Catelyn V of A Storm of Swords
    // (189), Robb to his bannermen (A Wiki of Ice and Fire, Euron Greyjoy,
    // quotes); the gate is his first appearance after them
    // (owner check). The two gates are far out of step, so the pair vouches
    // for no chapter table row. Italian: Italian Wikipedia's Euron Greyjoy
    // section (Casa Greyjoy).
    {
      id: 'euron-greyjoy',
      kind: 'character',
      revealedAtEpisode: 55,
      revealedAtChapter: 244,
      unanchored: true,
      name: { it: 'Euron Greyjoy', en: 'Euron Greyjoy' },
      summary: {
        it: 'Il fratello di Balon Greyjoy, tornato alle Isole di Ferro dopo anni per mare.',
        en: 'Balon Greyjoy’s brother, back in the Iron Islands after years at sea.',
      },
      visual: { art: 'euron-greyjoy', tint: 'azure' },
    },
    // Books: Jaime V (site chapter 259), her first appearance; Daven, to
    // Jaime: "Aunt Genna always said I had a brick for a chin" (A Wiki of
    // Ice and Fire, Daven Lannister, quotes, citing Chapter 33). The show
    // has no Genna; "The Broken Man" (57), which lists the chapter, only
    // orders her. Italian: Italian Wikipedia's Genna Lannister section
    // (Casa Lannister).
    {
      id: 'genna-lannister',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 259,
      name: { it: 'Genna Lannister', en: 'Genna Lannister' },
      summary: {
        it: 'La sorella di Tywin Lannister, sposata con Emmon Frey.',
        en: 'Tywin Lannister’s sister, married to Emmon Frey.',
      },
      visual: { art: 'genna-lannister', tint: 'ocher' },
    },
    // Books: Jaime V (site chapter 259), to Jaime: "a just overlord in
    // Emmon Frey" (A Wiki of Ice and Fire, Emmon Frey, quotes, citing
    // Chapter 33). The wiki lists him in a narrated crowd at the Hand's
    // tourney in A Game of Thrones (site 30), and a cousin asks after him by
    // name in A Clash of Kings; the gate is the first chapter where he is
    // seen and his name said (owner check). The show has no Emmon; 57 only
    // orders him, as Genna. `nameSaidAt`: Tommen's book story at 35 / 216
    // (stage 4) has the council grant him Riverrun, a text the book alone
    // shows. Italian: Italian Wikipedia's Emmon Frey section.
    {
      id: 'emmon-frey',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 259,
      nameSaidAt: 35,
      name: { it: 'Emmon Frey', en: 'Emmon Frey' },
      summary: {
        it: 'Un figlio di lord Walder Frey, marito di Genna Lannister e nominato lord di Delta delle Acque.',
        en: 'Lord Walder Frey’s son and Genna Lannister’s husband, named Lord of Riverrun.',
      },
      visual: { art: 'emmon-frey', tint: 'teal' },
    },
    // Books: Jaime V (site chapter 259), his first appearance, where he
    // meets Jaime in the camps before Riverrun (A Wiki of Ice and Fire,
    // Chapter 33). The pages read quote no line of the chapter that says
    // his name; A Clash of Kings' Chapter 7 (81) has the Blackfish name him
    // aloud before he appears, "a son, Ser Daven" (Daven Lannister,
    // quotes), so the gate is his first appearance after it, as
    // Brusco's (owner check). The show has no Daven; 57 only orders him.
    // Italian: Italian Wikipedia's Daven Lannister section (Casa
    // Lannister).
    {
      id: 'daven-lannister',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 259,
      name: { it: 'Daven Lannister', en: 'Daven Lannister' },
      summary: {
        it: 'Un cugino di Jaime Lannister, al comando dei Lannister che assediano Delta delle Acque.',
        en: 'Jaime Lannister’s cousin, commanding the Lannisters besieging Riverrun.',
      },
      visual: { art: 'daven-lannister', tint: 'yellow' },
    },
    // #1838: the fifth stage's places. Each is a place a scene of the stage
    // is set in for the first time, gated at its first naming in each
    // medium inside the stage, even before the visit. A place both media
    // name is one record, whichever visits it; a place only one medium
    // names in the stage carries that medium's `source`, and its other
    // number only orders it: the season 5 Appearances pages name none of
    // the books-only places below, and no chapter page of A Feast for
    // Crows names Hardhome (the inventory is
    // `docs/content-provenance/game-of-thrones-season-5-places.md`).
    //
    // Show: "The House of Black and White" (episode 42), Ternesio Terys to
    // Arya at the temple's steps: "The House of Black and White." (Game of
    // Thrones Wiki, House of Black and White, quote). Books: Arya I (site
    // chapter 232), Yorko rows Arya to the quay before it, and the kindly
    // man tells her the House of Black and White is a place of peace (A
    // Wiki of Ice and Fire, Chapter 6, synopsis: a paraphrase of his line,
    // owner check).
    {
      id: 'house-of-black-and-white',
      kind: 'place',
      revealedAtEpisode: 42,
      revealedAtChapter: 232,
      name: {
        it: 'Casa del Bianco e del Nero',
        en: 'the House of Black and White',
      },
      summary: {
        it: 'Un tempio di Braavos, a cui si arriva in barca attraverso le acque della città.',
        en: 'A temple in Braavos, reached by boat across the city’s waters.',
      },
      visual: { art: 'house-of-black-and-white', tint: 'ivory' },
    },
    // Show: "The House of Black and White" (episode 42), Ellaria to the
    // prince: "you sit here in the Water Gardens" (Game of Thrones Wiki,
    // Water Gardens, quote). Books: The Captain of the Guards (site chapter
    // 228), Areo Hotah's chapter, set there (A Wiki of Ice and Fire,
    // Chapter 2, Place row and synopsis: the name in his narration, owner
    // check). The show named it first in "First of His Name" (35); no
    // chapter of the fourth stage did. `nameSaidAt: 35` lets Oberyn's
    // story of that episode name it.
    {
      id: 'water-gardens',
      kind: 'place',
      nameSaidAt: 35,
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Giardini dell’Acqua', en: 'the Water Gardens' },
      summary: {
        it: 'Un palazzo dei Martell, con giardini e vasche d’acqua.',
        en: 'A palace of the Martells, with gardens and pools.',
      },
      visual: { art: 'water-gardens', tint: 'teal' },
    },
    // Show: "Hardhome" (episode 48), Jon and Tormund land at the village.
    // "Kill the Boy" (45) has Tormund tell Jon that most of the free folk
    // are at Hardhome (Game of Thrones Wiki, episode synopsis: a
    // paraphrase, no quoted line names it), so the gate takes the safe
    // later episode, the visit; 45 is an owner check.
    // #1984, the books' side: the books never set a scene there, and name
    // it first in Jon VIII of A Dance with Dragons (site chapter 311), where
    // Jon tells his officers that thousands of free folk are making for it
    // (A Wiki of Ice and Fire, Chapter 39, synopsis and Place row). The
    // prologue (272) lists it only among the places mentioned, which is not
    // a naming (owner check). Episode 48 adapts Jon XIII (341), far from
    // 311, so the pair vouches for no chapter table row. The summary and
    // the log say only what both media tell at their gates.
    {
      id: 'hardhome',
      kind: 'place',
      revealedAtEpisode: 48,
      revealedAtChapter: 311,
      unanchored: true,
      name: { it: 'Aspra Dimora', en: 'Hardhome' },
      summary: {
        it: 'Un insediamento dei bruti sulla costa oltre la Barriera.',
        en: 'A wildling settlement on the coast beyond the Wall.',
      },
      visual: { art: 'hardhome', tint: 'ice' },
    },
    // Show only. "The House of Black and White" (episode 42), the first
    // scene there, Lollys to Bronn: "We won't get to live at Stokeworth"
    // (Game of Thrones Wiki, Tanda Stokeworth, quote). The books set no
    // scene there, and no synopsis of the stage names it: A Wiki of Ice and
    // Fire's pages list Stokeworth only under the places mentioned in
    // Cersei II (233) and Cersei V (250), which is not a naming (owner
    // check: the chapter text may name it). Cersei V, whose talk of Bronn
    // and the Stokeworths episode 42 adapts, only orders it.
    {
      id: 'castle-stokeworth',
      kind: 'place',
      source: 'episode',
      revealedAtEpisode: 42,
      revealedAtChapter: 250,
      name: { it: 'Castel Stokeworth', en: 'Castle Stokeworth' },
      summary: {
        it: 'Un castello delle Terre della Corona, sede degli Stokeworth.',
        en: 'A castle in the Crownlands, the seat of the Stokeworths.',
      },
      visual: { art: 'castle-stokeworth', tint: 'green' },
    },
    // Books only. The Prophet (site chapter 227), Aeron Greyjoy preaches on
    // the shore at Pebbleton (A Wiki of Ice and Fire, Chapter 1, Place row
    // and synopsis: his narration, owner check). The show never goes
    // there; no season-5 episode adapts the chapter, so the season's first
    // episode, 41, only orders it, as it does Pate's prologue.
    {
      id: 'pebbleton',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 227,
      name: { it: 'Pebbleton', en: 'Pebbleton' },
      summary: {
        it: 'Un borgo sulla costa di Grande Wyk, nelle Isole di Ferro.',
        en: 'A town on the coast of Great Wyk, in the Iron Islands.',
      },
      visual: { art: 'pebbleton', tint: 'sand' },
    },
    // Books only. The Prophet (site chapter 227), Aeron is brought to Lord
    // Goodbrother's hall at Hammerhorn (A Wiki of Ice and Fire, Chapter 1,
    // Place row and synopsis: his narration, owner check). Episode 41 only
    // orders it.
    {
      id: 'hammerhorn',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 227,
      name: { it: 'Hammerhorn', en: 'Hammerhorn' },
      summary: {
        it: 'Il castello dei Buonfratello su Grande Wyk, nelle Isole di Ferro.',
        en: 'The Goodbrothers’ castle on Great Wyk, in the Iron Islands.',
      },
      visual: { art: 'hammerhorn', tint: 'ocher' },
    },
    // Books only. The Prophet (site chapter 227), Aeron's sermon calls every
    // captain to Nagga's Hill on Old Wyk, where the old kings were chosen
    // (A Wiki of Ice and Fire, Chapter 1, synopsis: a paraphrase of his
    // call, owner check). The kingsmoot is held there in The Drowned Man
    // (245). The show holds its kingsmoot in "The Door" (55), where no line
    // read says the place (#1990); episode 41 only orders it.
    {
      id: 'old-wyk',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 227,
      name: { it: 'Vecchia Wyk', en: 'Old Wyk' },
      summary: {
        it: 'Un’isola delle Isole di Ferro, dove un tempo si sceglievano i re.',
        en: 'An island of the Iron Islands, where the kings were chosen of old.',
      },
      visual: { art: 'old-wyk', tint: 'azure' },
    },
    // Books only. The Kraken's Daughter (site chapter 237), Asha at Ten
    // Towers, where Rodrik Harlaw offers to give her the castle (A Wiki of
    // Ice and Fire, Chapter 11, synopsis: a paraphrase of his offer). The
    // Prophet (227) lists it among the places mentioned only (owner
    // check). The show never goes there; episode 42 only orders it.
    {
      id: 'ten-towers',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 237,
      name: { it: 'Dieci Torri', en: 'Ten Towers' },
      summary: {
        it: 'Il castello degli Harlaw sull’isola di Harlaw, nelle Isole di Ferro.',
        en: 'The Harlaws’ castle on the island of Harlaw, in the Iron Islands.',
      },
      visual: { art: 'ten-towers', tint: 'violet' },
    },
    // Books only. Brienne I (site chapter 230), the hedge knights agree to
    // ride with Brienne to Duskendale (A Wiki of Ice and Fire, Chapter 4,
    // synopsis: a paraphrase; owner check). She reaches it in Brienne II
    // (235). The show never goes there; episode 43, which adapts Brienne
    // I, only orders it. The stories of Robett Glover's capture near
    // Duskendale, ordered at 26, name it before it opens (`nameSaidAt`).
    {
      id: 'duskendale',
      kind: 'place',
      source: 'chapter',
      nameSaidAt: 26,
      revealedAtEpisode: 43,
      revealedAtChapter: 230,
      name: { it: 'Duskendale', en: 'Duskendale' },
      summary: {
        it: 'Una città portuale delle Terre della Corona, sulla strada da Approdo del Re.',
        en: 'A port town in the Crownlands, on the road from King’s Landing.',
      },
      visual: { art: 'duskendale', tint: 'blue' },
    },
    // Books only. Brienne III (site chapter 240), Nimble Dick offers to lead
    // Brienne to a smugglers' cove past Crackclaw Point and warns her of
    // the Whispers (A Wiki of Ice and Fire, Chapter 14, synopsis: a
    // paraphrase of his warning, owner check). She reaches the ruin in
    // Brienne IV (246). Episode 43, which adapts Brienne III, only orders
    // it. `commonWord`: the Italian "Sussurri" is an ordinary word, and the
    // Whispering Wood's "Bosco dei Sussurri" holds it.
    {
      id: 'the-whispers',
      kind: 'place',
      source: 'chapter',
      commonWord: true,
      revealedAtEpisode: 43,
      revealedAtChapter: 240,
      name: { it: 'Sussurri', en: 'the Whispers' },
      summary: {
        it: 'Un’antica rocca sulla costa, oltre Punta della Chela Spezzata.',
        en: 'An old keep on the coast, past Crackclaw Point.',
      },
      visual: { art: 'the-whispers', tint: 'ocher' },
    },
    // Books only. The Queenmaker (site chapter 247), Arianne's party waits
    // at the hidden well of Shandystone (A Wiki of Ice and Fire, Chapter
    // 21, Place row and synopsis: her narration, owner check). The show
    // never goes there; episode 42, which adapts the chapter, only orders
    // it.
    {
      id: 'shandystone',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 247,
      name: { it: 'Shandystone', en: 'Shandystone' },
      summary: {
        it: 'Un pozzo nascosto nel deserto di Dorne.',
        en: 'A hidden well in the desert of Dorne.',
      },
      visual: { art: 'shandystone', tint: 'orange' },
    },
    // Books only. The Queenmaker (site chapter 247), Myrcella asks Garin why
    // they call him "an orphan of the Greenblood" (A Wiki of Ice and Fire,
    // Chapter 21, synopsis), on the ride to the river. The Captain of the
    // Guards (228) lists it among the places mentioned only (owner check).
    // Episode 42 only orders it.
    {
      id: 'greenblood',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 247,
      name: { it: 'Sangue Verde', en: 'the Greenblood' },
      summary: {
        it: 'Un fiume di Dorne, percorso dalle chiatte degli orfani.',
        en: 'A river of Dorne, worked by the orphans’ barges.',
      },
      visual: { art: 'greenblood', tint: 'green' },
    },
    // Books only. Jaime III (site chapter 253), Jaime's host guests at
    // Castle Hayford on its first night out of King's Landing (A Wiki of
    // Ice and Fire, Chapter 27, Place row and synopsis: his narration,
    // owner check). The show never goes there; episode 42, which adapts
    // Jaime III, only orders it.
    {
      id: 'hayford',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 253,
      name: { it: 'Hayford', en: 'Hayford' },
      summary: {
        it: 'Un castello delle Terre della Corona, a una giornata da Approdo del Re.',
        en: 'A castle in the Crownlands, a day’s ride from King’s Landing.',
      },
      visual: { art: 'hayford', tint: 'sand' },
    },
    // Books only. Jaime III (site chapter 253): the chapter's Place row
    // lists Sow's Horn, and its synopsis has the company visit it and meet
    // Ser Roger Hogg (A Wiki of Ice and Fire, Chapter 27: Jaime's
    // narration, owner check). The show names it in no season-5 episode
    // (a season-4 map marks it, which is not a naming); episode 42, which
    // adapts Jaime III, only orders it.
    {
      id: 'sows-horn',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 253,
      name: { it: 'Corno di Scrofa', en: 'Sow’s Horn' },
      summary: {
        it: 'Un piccolo seggio nelle Terre della Corona.',
        en: 'A small seat in the Crownlands.',
      },
      visual: { art: 'sows-horn', tint: 'ocher' },
    },
    // Books only. The Reaver (site chapter 255), the ironborn fleet takes
    // the Shield Islands (A Wiki of Ice and Fire, Chapter 29, Place row and
    // synopsis: Victarion's narration, owner check). The show never goes
    // there; no season-5 episode adapts the chapter, so episode 44, which
    // adapts the chapters on either side of it (28 and 32), only orders
    // it.
    {
      id: 'shield-islands',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 44,
      revealedAtChapter: 255,
      name: { it: 'Isole Scudo', en: 'the Shield Islands' },
      summary: {
        it: 'Quattro isole alla foce del Mander, al largo dell’Altopiano.',
        en: 'Four islands at the mouth of the Mander, off the Reach.',
      },
      visual: { art: 'shield-islands', tint: 'green' },
    },
    // Books only. Brienne V (site chapter 251), Septon Meribald tells the
    // party of the broken men they may meet on their way to the Quiet Isle
    // (A Wiki of Ice and Fire, Chapter 25, synopsis: a paraphrase, owner
    // check). Cersei III (238) lists it among the places mentioned only
    // (owner check). Brienne reaches it in Brienne VI (257). The show
    // never names it: the villagers of "The Broken Man" (57) live in an
    // unnamed place of their own (#1990). Episode 43, which adapts the
    // chapters before and after Brienne V (24 and 28), only orders it.
    {
      id: 'quiet-isle',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 43,
      revealedAtChapter: 251,
      name: { it: 'Isola Silenziosa', en: 'the Quiet Isle' },
      summary: {
        it: 'Un’isola al largo della costa della Baia dei Granchi.',
        en: 'An island off the shore of the Bay of Crabs.',
      },
      visual: { art: 'quiet-isle', tint: 'blue' },
    },
    // #1838: a place both media name in the stage and neither visits
    // (#1035, #1476), at its first naming in each medium.
    //
    // Show: "Kill the Boy" (episode 45), Tyrion asks Jorah, "Not the
    // Rhoyne?" (Game of Thrones Wiki, Kill the Boy, quoted in its notes).
    // Books: The Queenmaker (site chapter 247), Garin tells Myrcella of
    // the "mother" river his people mourn, the Rhoyne (A Wiki of Ice and
    // Fire, Chapter 21, synopsis: a paraphrase, owner check).
    {
      id: 'rhoyne',
      kind: 'place',
      revealedAtEpisode: 45,
      revealedAtChapter: 247,
      name: { it: 'Rhoyne', en: 'the Rhoyne' },
      summary: {
        it: 'Un grande fiume di Essos.',
        en: 'A great river of Essos.',
      },
      visual: { art: 'rhoyne', tint: 'teal' },
    },
    // #1838 end.
  ],
}

/**
 * The log entry of every season-5 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_4_PLACES` has season 4's (#1838).
 */
export const SEASON_5_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  // #1838: the fifth stage's places.
  'house-of-black-and-white': {
    form: 'order',
    region: 'essos',
    landmark: {
      it: 'Un tempio di pietra con una scalinata che scende all’acqua',
      en: 'A stone temple with steps down to the water',
    },
    log: {
      it: 'Arya Stark ci arriva in barca appena giunta a Braavos, e alla fine le viene permesso di entrare e di restare.',
      en: 'Arya Stark is brought here by boat when she reaches Braavos, and in the end she is let in to stay.',
    },
    filedHere: ['waif'],
  },
  'water-gardens': {
    form: 'castle',
    region: 'dorne',
    landmark: {
      it: 'Archi di pietra rosa sopra una fila di vasche',
      en: 'Pink stone arches above a row of pools',
    },
    log: {
      it: 'Una delle persone più vicine a Oberyn Martell viene qui dal principe di Dorne a chiedere vendetta, e il principe la nega.',
      en: 'One of those closest to Oberyn Martell comes here to the prince of Dorne to demand vengeance, and the prince refuses.',
    },
    filedHere: ['doran-martell', 'areo-hotah', 'trystane-martell'],
  },
  'hardhome': {
    form: 'town',
    region: 'beyond-the-wall',
    // #1984: the landmark is what the first drawing shows, which both media
    // support: huts on the shore under high ground.
    landmark: {
      it: 'Capanne su una spiaggia di sassi, sotto un promontorio',
      en: 'Huts on a stony beach below a headland',
    },
    // #1984: shared since the books' side opens at 311, so the log holds
    // only what both media tell at their gates: where it lies, and that the
    // free folk fleeing the dead make for it. Jon's plans for them, the
    // show's landing and the army of the dead (48) and Cotter Pyke's letter
    // (330) are later or one medium's, told in the stories and in the show's
    // drawing stage.
    log: {
      it: 'Si trova sulla costa, molto oltre la Barriera. I bruti in fuga dai morti cercano di raggiungerla.',
      en: 'It lies on the coast, far beyond the Wall. The free folk who flee the dead make for it.',
    },
    filedHere: [],
  },
  'castle-stokeworth': {
    form: 'castle',
    region: 'the-crownlands',
    landmark: {
      it: 'Un castello oltre i suoi prati',
      en: 'A castle beyond its grassy grounds',
    },
    log: {
      it: 'È il castello degli Stokeworth; la figlia minore della castellana era stata promessa a Bronn.',
      en: 'It is the castle of the Stokeworths, whose lady’s younger daughter was promised to Bronn.',
    },
    filedHere: [],
  },
  'pebbleton': {
    form: 'town',
    region: 'the-iron-islands',
    landmark: {
      it: 'Una torre di pietra sopra le case e le barche sulla spiaggia',
      en: 'A stone tower above houses and boats on the beach',
    },
    log: {
      it: 'Aeron Greyjoy predica qui dopo la morte di re Balon, e chiama tutti i capitani delle Isole di Ferro a scegliere il nuovo re.',
      en: 'Aeron Greyjoy preaches here after King Balon’s death, and calls every captain of the Iron Islands to choose the next king.',
    },
    filedHere: [],
  },
  'hammerhorn': {
    form: 'castle',
    region: 'the-iron-islands',
    landmark: {
      it: 'Un castello tozzo e squadrato in cima a una scogliera',
      en: 'A squat, square castle on top of a cliff',
    },
    log: {
      it: 'Lord Gorold Buonfratello manda a chiamare qui Aeron Greyjoy, e Aeron viene a sapere che un altro dei fratelli Greyjoy si è preso il trono delle Isole di Ferro.',
      en: 'Lord Gorold Goodbrother sends for Aeron Greyjoy here, and Aeron learns that another of the Greyjoy brothers has taken the throne of the Iron Islands.',
    },
    filedHere: [],
  },
  'old-wyk': {
    form: 'island',
    region: 'the-iron-islands',
    landmark: {
      it: 'Enormi costole bianche che spuntano da una collina sopra il mare',
      en: 'Huge white ribs rising from a hill above the sea',
    },
    log: {
      it: 'Aeron Greyjoy chiama tutti i capitani delle Isole di Ferro su quest’isola, alla collina dove gli uomini di ferro sceglievano i loro re.',
      en: 'Aeron Greyjoy calls every captain of the Iron Islands to this island, to the hill where the ironborn once chose their kings.',
    },
    filedHere: ['euron-greyjoy'],
    // The Drowned Man (site chapter 245): the kingsmoot on Nagga's Hill.
    // The books' alone (the record's `source`); episode 42 only orders it.
    visits: [
      {
        episode: 42,
        chapter: 245,
        value: {
          it: 'I capitani si radunano qui per l’Acclamazione di Re. I pretendenti fanno le loro promesse, e i capitani scelgono il nuovo re delle Isole di Ferro.',
          en: 'The captains gather here for the kingsmoot. The claimants make their offers, and the captains choose the new king of the Iron Islands.',
        },
      },
    ],
  },
  'ten-towers': {
    form: 'castle',
    region: 'the-iron-islands',
    landmark: {
      it: 'Un castello con molte torri, sulla costa',
      en: 'A castle with many towers, on the coast',
    },
    log: {
      it: 'Asha Greyjoy aspetta qui i capitani che dovrebbero sostenere la sua pretesa al trono. Lo zio Rodrik Harlaw le dice che saranno pochi, e le offre invece il castello.',
      en: 'Asha Greyjoy waits here for captains to back her claim to the throne. Her uncle Rodrik Harlaw tells her that few will come, and offers her the castle instead.',
    },
    filedHere: [],
  },
  'duskendale': {
    form: 'town',
    region: 'the-crownlands',
    landmark: {
      it: 'Un castello tozzo sopra un porto e i tetti della città',
      en: 'A squat castle above a harbour and the town’s roofs',
    },
    log: {
      it: 'Brienne di Tarth parte da Approdo del Re per questa città in cerca di Sansa Stark.',
      en: 'Brienne of Tarth sets out for the town from King’s Landing in search of Sansa Stark.',
    },
    filedHere: [],
    // Brienne II (site chapter 235): the books' alone; episode 44, the
    // one after the record's own, only orders it.
    visits: [
      {
        episode: 44,
        chapter: 235,
        value: {
          it: 'Brienne arriva in città e chiede al castello di Dontos Hollard e di Sansa Stark. Le dicono che molti, prima di lei, hanno fatto le stesse domande.',
          en: 'Brienne reaches the town and asks at the castle after Dontos Hollard and Sansa Stark. She is told that many have asked the same before her.',
        },
      },
    ],
  },
  'the-whispers': {
    form: 'ruin',
    region: 'the-crownlands',
    landmark: {
      it: 'Mura e torri crollate sull’orlo di una scogliera',
      en: 'Fallen walls and towers on the edge of a cliff',
    },
    log: {
      it: 'Dick lo Svelto si offre di guidare Brienne di Tarth fino a una vecchia caletta di contrabbandieri oltre Punta della Chela Spezzata, e la mette in guardia dalla rocca.',
      en: 'Nimble Dick offers to guide Brienne of Tarth to an old smugglers’ cove past Crackclaw Point, and warns her about the keep.',
    },
    filedHere: [],
    // Brienne IV (site chapter 246): the books' alone; episode 44, the
    // one after the record's own, only orders it.
    visits: [
      {
        episode: 44,
        chapter: 246,
        value: {
          it: 'Brienne raggiunge le rovine con Dick lo Svelto. Ad aspettarli ci sono tre dei Bravi Camerati: uno di loro uccide Dick, e Brienne li uccide tutti e tre.',
          en: 'Brienne reaches the ruins with Nimble Dick. Three of the Brave Companions are waiting there: one of them kills Dick, and Brienne kills all three.',
        },
      },
    ],
  },
  'shandystone': {
    form: 'desert',
    region: 'dorne',
    landmark: {
      it: 'Un pozzo di pietra tra le dune e le rocce',
      en: 'A stone well among dunes and rocks',
    },
    log: {
      it: 'Arianne Martell e i suoi compagni aspettano qui Myrcella Baratheon, per portare la principessa a farsi incoronare regina.',
      en: 'Arianne Martell waits here with her companions for Myrcella Baratheon, to take the princess away to be crowned queen.',
    },
    filedHere: ['gerold-dayne'],
  },
  'greenblood': {
    form: 'river',
    region: 'dorne',
    landmark: {
      it: 'Un fiume lento con una chiatta ormeggiata alla riva',
      en: 'A slow river with a barge moored at the bank',
    },
    log: {
      it: 'Arianne Martell porta Myrcella Baratheon al fiume per salire su una chiatta. Sulla chiatta li aspetta Areo Hotah con i balestrieri, e ser Arys Oakheart muore caricando la barca.',
      en: 'Arianne Martell brings Myrcella Baratheon to the river to board a barge. Areo Hotah is waiting on the barge with crossbowmen, and Ser Arys Oakheart dies charging it.',
    },
    filedHere: [],
  },
  'hayford': {
    form: 'castle',
    region: 'the-crownlands',
    landmark: { it: 'Un castello lungo la strada', en: 'A castle by the road' },
    log: {
      it: 'L’esercito di Jaime Lannister si ferma qui la prima notte fuori da Approdo del Re. Tyrek Lannister ne sarebbe signore per matrimonio, se non fosse scomparso dai tempi della rivolta in città.',
      en: 'Jaime Lannister’s host stops here on its first night out of King’s Landing. Tyrek Lannister would be its lord by marriage, were he not missing since the riot in the city.',
    },
    filedHere: [],
  },
  'sows-horn': {
    form: 'town',
    region: 'the-crownlands',
    landmark: {
      it: 'Una torre dalle mura spesse sopra un piccolo villaggio',
      en: 'A thick-walled tower over a small village',
    },
    log: {
      it: 'L’esercito di Jaime Lannister passa di qui, uscito da Approdo del Re, e incontra ser Roger Hogg.',
      en: 'Jaime Lannister’s host passes through on its way from King’s Landing and meets Ser Roger Hogg here.',
    },
    filedHere: [],
  },
  'shield-islands': {
    form: 'island',
    region: 'the-reach',
    landmark: {
      it: 'Isole basse con torri di guardia e fuochi di segnalazione',
      en: 'Low islands with watchtowers and beacon fires',
    },
    log: {
      it: 'La flotta degli uomini di ferro conquista le isole in battaglia, e il nuovo re delle Isole di Ferro ne fa signori quattro dei suoi capitani.',
      en: 'The ironborn fleet takes the islands in battle, and the new king of the Iron Islands makes four of the ironborn captains their lords.',
    },
    filedHere: [],
  },
  'quiet-isle': {
    form: 'island',
    region: 'the-riverlands',
    landmark: {
      it: 'Un’isola con un tempio in cima e terrazze coltivate',
      en: 'An island with a sept on top and terraced fields',
    },
    log: {
      it: 'Septon Meribald guida Brienne di Tarth e i suoi compagni verso l’isola, lungo la costa.',
      en: 'Septon Meribald leads Brienne of Tarth and her companions towards the island, along the shore.',
    },
    filedHere: [],
    // Brienne VI (site chapter 257): the books' alone; episode 44 only
    // orders it.
    visits: [
      {
        episode: 44,
        chapter: 257,
        value: {
          it: 'Brienne arriva sull’isola con septon Meribald e parla in privato con il Confratello Anziano, che guida i confratelli dell’isola.',
          en: 'Brienne reaches the island with Septon Meribald and talks in private with the Elder Brother, who leads the island’s brothers.',
        },
      },
    ],
  },
  'rhoyne': {
    form: 'river',
    region: 'essos',
    landmark: {
      it: 'Un fiume largo e lento tra rive basse',
      en: 'A wide, slow river between low banks',
    },
    log: {
      it: 'È un grande fiume di Essos.',
      en: 'It is a great river of Essos.',
    },
    filedHere: ['lemore'],
  },
  // #1838 end.
}
