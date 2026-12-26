import {
  allied,
  inAlliance,
  inFleet,
  reopened,
} from '~/data/series/one-piece/steps'
import type { CharacterDossier, LocalizedText } from '~/data/types'

import { dressrosaChronicles } from './dressrosa.chronicle'
import { dressrosaRelationships } from './dressrosa.relationships'
import type { OnePieceAffiliation, OnePieceSaga } from './saga'

/**
 * The Dressrosa saga, episodes 575 to 746: an island half frozen and half on
 * fire, then a kingdom of living toys and a colosseum.
 */

/** The first step the three of the Chinjao family share. */
const CHINJAO_FAMILY: OnePieceAffiliation = {
  episode: 633,
  chapter: 708,
  factions: ['chinjao-family'],
  value: {
    it: 'Famiglia Chinjao, Paese dei Fiori',
    en: 'Chinjao family, Kano Country',
  },
}

/**
 * The steps the four of the gym alliance share. `crew` is each one's line in
 * the crew the alliance becomes.
 */
const gymAlliance = (crew: LocalizedText): OnePieceAffiliation[] => [
  // The alliance is formed on Orlumbus's ship.
  {
    episode: 744,
    chapter: 799,
    factions: ['xxx-gym-alliance'],
    value: {
      it: 'Alleanza della Palestra di Arti Marziali XXX',
      en: 'XXX Gym Martial Arts Alliance',
    },
  },
  {
    episode: 745,
    chapter: 800,
    factions: ['xxx-gym-alliance', 'straw-hat-grand-fleet'],
    value: inFleet({
      it: 'Alleanza della Palestra di Arti Marziali XXX',
      en: 'XXX Gym Martial Arts Alliance',
    }),
  },
  // The cover of chapter 888 gives the four a new name. Episode 885 adapts
  // it; no page says that the name is spoken there.
  {
    episode: 855,
    chapter: 888,
    source: 'chapter',
    factions: ['xxx-gym-alliance', 'straw-hat-grand-fleet'],
    value: inFleet(crew),
  },
  {
    episode: 885,
    chapter: 906,
    source: 'episode',
    factions: ['xxx-gym-alliance', 'straw-hat-grand-fleet'],
    value: inFleet(crew),
  },
]

const KAIDO_FALLEN = {
  it: 'Pirati delle Cento Bestie, governatore generale; caduto a Wano; un tempo dei Pirati Rocks',
  en: 'Beasts Pirates, governor-general; fell at Wano; once of the Rocks Pirates',
}

const DIAMANTE_ARMY = {
  it: 'Pirati di Donquijote, ufficiale dell’Armata Diamante',
  en: 'Donquixote Pirates, Diamante Army officer',
}

// The family's ranks are told late: Wicca gives Diamante's and Pica's rank at
// 652 (chapter 722), and the three armies and who serves in each are laid out
// at 664 (chapter 732). A member filed before then has a plain role, and the
// rank is a dated affiliation (#225, #277).
interface Opening {
  chapter: number
  episode: number
}

interface RoleStep extends Opening {
  value: LocalizedText
}

/** A role in the Donquixote crew, over with it: ch 793 / ep 736 (#2008). */
const untilCrewEnds = (
  opens: Opening,
  role: LocalizedText,
  former: LocalizedText,
): RoleStep[] => [
  { ...opens, value: role },
  { episode: 736, chapter: 793, value: former },
]

/** The role of its officers, from the gate of their own record. */
const donquixoteOfficer = (episode: number, chapter: number): RoleStep[] =>
  untilCrewEnds(
    { episode, chapter },
    {
      it: 'Membro della famiglia Donquijote',
      en: 'Member of the Donquixote family',
    },
    {
      it: 'Ex membro della famiglia Donquijote',
      en: 'Former member of the Donquixote family',
    },
  )

const DONQUIXOTE_PIRATES = {
  it: 'Pirati di Donquijote',
  en: 'Donquixote Pirates',
}

const TREBOL_ARMY = {
  it: 'Pirati di Donquijote, ufficiale dell’Armata Trebol',
  en: 'Donquixote Pirates, Trebol Army officer',
}

const WANO = { it: 'Paese di Wano', en: 'Wano Country' }

// Dagama's, Abdullah's and Jeet's status: they lose in the colosseum and
// share the dungeon until the toys turn back.
const DROPPED_AT_657: CharacterDossier['status'] = [
  { episode: 633, chapter: 704, value: 'alive' },
  // Episode 657 adapts chapter 725: the beaten fighters are dropped into the
  // dungeon under the ring.
  { episode: 657, chapter: 725, value: 'captured' },
  // Episode 677 adapts chapter 743: Sugar faints and every toy in the country
  // turns back.
  { episode: 677, chapter: 743, value: 'alive' },
]

const DRESSROSA = { it: 'Dressrosa', en: 'Dressrosa' }

export const dressrosa: OnePieceSaga = {
  name: { it: 'Saga di Dressrosa', en: 'Dressrosa Saga' },
  entries: [
    {
      id: 'koala',
      kind: 'character',
      revealedAtEpisode: 541,
      revealedAtChapter: 626,
      // Rounded up to 626, where Fisher Tiger, whom the text names, was filed.
      // He opens at 620 since #703; this chapter was not re-checked.
      name: { it: 'Koala', en: 'Koala' },
      summary: {
        it: 'Una bambina fuggita da Mary Geoise quando Fisher Tiger ha liberato gli schiavi, che i Pirati del Sole prendono a bordo per riportarla a casa.',
        en: 'A little girl who escaped Mary Geoise when Fisher Tiger freed the slaves, and whom the Sun Pirates take aboard to bring home.',
      },
      visual: { art: 'koala', tint: 'orange' },
    },
    {
      id: 'punk-hazard-arc',
      kind: 'arc',
      revealedAtEpisode: 579,
      revealedAtChapter: 654,
      name: { it: 'Punk Hazard', en: 'Punk Hazard' },
      summary: {
        it: 'Il primo tratto del Nuovo Mondo per la ciurma di Cappello di Paglia, che riemerge su un mare rosso che sembra in fiamme.',
        en: 'The Straw Hats’ first stretch of the New World, where they surface onto a red sea that seems to be on fire.',
      },
      visual: { art: 'punk-hazard-arc', tint: 'vermilion' },
    },
    {
      id: 'kinemon',
      kind: 'character',
      revealedAtEpisode: 598,
      revealedAtChapter: 672,
      name: { it: 'Kin’emon', en: 'Kin’emon' },
      summary: {
        it: 'Un samurai tagliato in pezzi che continua a parlare, trovato nella metà ghiacciata dell’isola mentre cerca il resto del proprio corpo e suo figlio.',
        en: 'A samurai chopped into pieces who goes on talking, found in the frozen half of the island looking for the rest of his body and for his son.',
      },
      visual: { art: 'kinemon', tint: 'red' },
    },
    {
      id: 'punk-hazard',
      kind: 'place',
      revealedAtEpisode: 579,
      revealedAtChapter: 655,
      name: { it: 'Punk Hazard', en: 'Punk Hazard' },
      summary: {
        it: 'Un’isola in fiamme del Nuovo Mondo, oltre un mare di fuoco, chiusa da una recinzione del Governo Mondiale dietro cui gli edifici si sono fusi.',
        en: 'A burning island in the New World beyond a sea of fire, closed off by a World Government fence behind which the buildings have melted.',
      },
      visual: { art: 'punk-hazard', tint: 'yellow' },
    },
    {
      id: 'brownbeard',
      kind: 'character',
      revealedAtEpisode: 584,
      revealedAtChapter: 661,
      name: { it: 'Barbabruna', en: 'Brownbeard' },
      summary: {
        it: 'Un ex pirata con il corpo di alligatore dalla vita in giù, a capo di una banda di centauri che sorveglia l’isola.',
        en: 'A former pirate with an alligator’s body from the waist down, at the head of a band of centaurs that guards the island.',
      },
      visual: { art: 'brownbeard', tint: 'ocher' },
    },
    {
      id: 'caesar-clown',
      kind: 'character',
      // Only "the Master", a shape of gas, from 584. Smoker names him at the
      // end of 588 (chapter 663); he is shown in full at 589 (#148, #384).
      revealedAtEpisode: 588,
      revealedAtChapter: 663,
      name: { it: 'Caesar Clown', en: 'Caesar Clown' },
      // Buggy the Clown.
      shortNames: { drop: ['Clown'] },
      summary: {
        it: 'Uno scienziato fatto di gas, padrone di un laboratorio su un’isola vietata, che Smoker riconosce come un ex collega di Vegapunk.',
        en: 'A scientist made of gas, master of a laboratory on a forbidden island, whom Smoker names as a former colleague of Vegapunk.',
      },
      visual: { art: 'caesar-clown', tint: 'acid' },
    },
    {
      id: 'monet',
      kind: 'character',
      // Named at 587 (chapter 662). The chapter stays at 664, later than it
      // needs to be (#384).
      revealedAtEpisode: 587,
      revealedAtChapter: 664,
      name: { it: 'Monet', en: 'Monet' },
      summary: {
        it: 'Una donna con le ali al posto delle braccia e le zampe da uccello, che torna in volo al laboratorio per dire al suo padrone che i pirati sull’isola sono i Cappello di Paglia.',
        en: 'A woman with wings for arms and a bird’s legs who flies back to the laboratory to tell its master that the pirates on the island are the Straw Hats.',
      },
      visual: { art: 'monet', tint: 'ice' },
    },
    {
      id: 'vergo',
      kind: 'character',
      revealedAtEpisode: 598,
      revealedAtChapter: 672,
      name: { it: 'Vergo', en: 'Vergo' },
      summary: {
        it: 'Un uomo alto con un pezzo di cibo incollato alla guancia, che compare nel laboratorio senza preavviso e mette a terra Law come se non gli costasse nulla.',
        en: 'A tall man with a scrap of food stuck to his cheek, who turns up in the laboratory without warning and knocks Law down as though it cost him nothing.',
      },
      visual: { art: 'vergo', tint: 'sand' },
    },
    {
      id: 'momonosuke',
      kind: 'character',
      revealedAtEpisode: 609,
      revealedAtChapter: 685,
      name: { it: 'Momonosuke', en: 'Momonosuke' },
      // The family he is heir to. Records share it, so the scan does not read
      // it as a short name.
      shortNames: {
        add: [
          // Kin'emon names the family before he tells whose heir the boy is.
          { episode: 767, chapter: 816, name: { it: 'Kozuki', en: 'Kozuki' } },
        ],
      },
      summary: {
        it: 'Un bambino arrivato sull’isola insieme agli altri bambini, che si è infilato in una stanza dove nessuno può entrare e si è trasformato in un piccolo drago.',
        en: 'A boy who came to the island with the other children, slipped into a room nobody may enter and turned into a small dragon.',
      },
      visual: { art: 'momonosuke', tint: 'pink' },
    },
    {
      id: 'baby-5',
      kind: 'character',
      revealedAtEpisode: 608,
      revealedAtChapter: 682,
      name: { it: 'Baby 5', en: 'Baby 5' },
      summary: {
        it: 'Una ragazza della cerchia di Do Flamingo che trasforma il braccio in un cannone e giura che questa volta non lo perdonerà.',
        en: 'A young woman in Doflamingo’s household who turns her arm into a cannon and swears she will not forgive him this time.',
      },
      visual: { art: 'baby-5', tint: 'wine' },
    },
    // Atmos's epithet, Water Buffalo, says his name at episode 465.
    {
      id: 'buffalo',
      kind: 'character',
      revealedAtEpisode: 618,
      revealedAtChapter: 692,
      name: { it: 'Buffalo', en: 'Buffalo' },
      nameSaidAt: 465,
      summary: {
        it: 'Un uomo tondo come una palla che si mette a girare su sé stesso come un’elica e decolla portandosi dietro la compagna di viaggio.',
        en: 'A man as round as a ball who spins himself like a propeller and takes off, carrying his travelling companion along with him.',
      },
      visual: { art: 'buffalo', tint: 'teal' },
    },
    {
      id: 'dressrosa-arc',
      kind: 'arc',
      revealedAtEpisode: 629,
      revealedAtChapter: 700,
      name: { it: 'Dressrosa', en: 'Dressrosa' },
      summary: {
        it: 'Un regno del Nuovo Mondo che dal mare appare come una muraglia di rocce enormi, governato da un pirata che loda uno dei suoi per come manda avanti il colosseo.',
        en: 'A New World kingdom that looks like a wall of huge rocks from the sea, ruled by a pirate who praises one of his men for running its colosseum.',
      },
      visual: { art: 'dressrosa-arc', tint: 'flamingo' },
    },
    {
      // The wiki has her from chapter 704; 706 stays because her log has clauses
      // that chapter 704 could not be shown to tell (#2306).
      id: 'rebecca',
      kind: 'character',
      revealedAtEpisode: 634,
      revealedAtChapter: 706,
      name: { it: 'Rebecca', en: 'Rebecca' },
      summary: {
        it: 'Una gladiatrice del colosseo delle corride con l’armatura leggera e una lunga treccia: non ha mai perso un incontro, e gli altri combattenti le dicono che tutti aspettano di vederla battuta.',
        en: 'A gladiator of the Corrida Colosseum in light armour with a long braid: she has never lost a match, and the other fighters tell her everyone is waiting to see her beaten.',
      },
      visual: { art: 'rebecca', tint: 'pink' },
    },
    {
      id: 'issho',
      kind: 'character',
      // Unnamed at the roulette table (630, 631); an aide says his name at 634.
      revealedAtEpisode: 634,
      revealedAtChapter: 706,
      name: { it: 'Issho', en: 'Issho' },
      // His admiral’s name.
      shortNames: { add: ['Fujitora'] },
      summary: {
        it: 'Un cieco in serie vincente alla roulette che, quando gli uomini della casa lo imbrogliano, li schiaccia sotto un peso improvviso. Poi si scopre che è un ammiraglio della Marina.',
        en: 'A blind man on a winning streak at roulette who, when the house’s men cheat him, crushes them under a sudden weight. He turns out to be a Marine admiral.',
      },
      visual: { art: 'issho', tint: 'violet' },
    },
    {
      id: 'bartolomeo',
      kind: 'character',
      // Only a silhouette when Dagama names him at 633, and not fully seen at
      // 634. He walks into the ring, named and shown, at the end of 635; the
      // manga shows him only as a shadow in chapter 705 and in full at 706
      // (#257).
      revealedAtEpisode: 635,
      revealedAtChapter: 706,
      nameSaidAt: 633,
      name: { it: 'Bartolomeo', en: 'Bartolomeo' },
      summary: {
        it: 'Un pirata con la cresta verde, diventato famigerato in un solo anno, che l’annunciatore del colosseo presenta come brutale e folle mentre lui entra nel ring del blocco B e manda tutti all’inferno.',
        en: 'A green-crested pirate who became infamous in a single year, whom the colosseum’s announcer calls brutal and crazy as he walks into the ring for Block B and tells everyone to go to hell.',
      },
      visual: { art: 'bartolomeo', tint: 'acid' },
    },
    {
      id: 'riku-doldo-iii',
      kind: 'character',
      revealedAtEpisode: 659,
      revealedAtChapter: 727,
      name: { it: 'Riku Dold III', en: 'Riku Doldo III' },
      // He says his name in the dungeon one chapter before the record opens.
      shortNames: {
        add: [{ episode: 658, chapter: 726, name: { it: 'Riku', en: 'Riku' } }],
        drop: ['Riku'],
      },
      summary: {
        it: 'Il vecchio re di Dressrosa, cacciato dal trono dieci anni fa, che ora gira per il colosseo con la barba lunga e un altro nome.',
        en: 'The old king of Dressrosa, driven from his throne ten years ago, who now walks the colosseum long-bearded and under another name.',
      },
      visual: { art: 'riku-doldo-iii', tint: 'ivory' },
    },
    {
      id: 'trebol',
      kind: 'character',
      revealedAtEpisode: 629,
      revealedAtChapter: 700,
      name: { it: 'Trebol', en: 'Trebol' },
      summary: {
        it: 'Un uomo enorme e appiccicoso che sghignazza alle spalle del re di Dressrosa e cola giù dal soffitto per raggiungerlo.',
        en: 'An enormous sticky man who sniggers at the king of Dressrosa’s shoulder and drips down from the ceiling to reach him.',
      },
      visual: { art: 'trebol', tint: 'acid' },
    },
    {
      id: 'cavendish',
      kind: 'character',
      // Episode 633 ends as he appears; episode 634 has his caption, with crew,
      // epithets and bounty, so the record waits for it.
      revealedAtEpisode: 634,
      revealedAtChapter: 704,
      name: { it: 'Cavendish', en: 'Cavendish' },
      summary: {
        it: 'Un pirata nella sala d’attesa del colosseo, che avverte Lucy che c’è un limite di peso per l’equipaggiamento.',
        en: 'A pirate in the colosseum’s waiting room, who warns Lucy that there is a weight limit on gear.',
      },
      visual: { art: 'cavendish', tint: 'ivory' },
    },
    {
      id: 'sai',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 708,
      name: { it: 'Sai', en: 'Sai' },
      summary: {
        it: 'Un giovane della famiglia Chinjao, una banda del Paese dei Fiori, che al colosseo prende le difese di Lucy davanti allo staff e poi si infuria quando Lucy lo ringrazia.',
        en: 'A young man of the Chinjao family, a gang from Kano Country, who stands up for Lucy against the colosseum staff, then flies into a rage when Lucy thanks him.',
      },
      visual: { art: 'sai', tint: 'blue' },
    },
    {
      id: 'don-chinjao',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 708,
      name: { it: 'Don Chinjao', en: 'Don Chinjao' },
      summary: {
        it: 'Un vecchio calvo con la testa ammaccata, a capo della famiglia Chinjao, una banda del Paese dei Fiori, che si iscrive al torneo del colosseo.',
        en: 'An old man with a dented bald head who leads the Chinjao family, a gang from Kano Country, and enters the colosseum tournament.',
      },
      visual: { art: 'don-chinjao', tint: 'teal' },
    },
    {
      id: 'ideo',
      kind: 'character',
      // The anime moves Gatz's introduction of Block C up to 639, which
      // adapts chapter 710; the manga gives his epithet and titles in
      // chapter 715. The pair says nothing about the chapters between, so
      // the record stays out of the chapter table (#386).
      revealedAtEpisode: 639,
      revealedAtChapter: 715,
      unanchored: true,
      name: { it: 'Ideo', en: 'Ideo' },
      summary: {
        it: 'Un combattente dalle braccia lunghe, due volte campione del Torneo Centrale di Lotta del Nuovo Mondo, che il colosseo presenta fra i combattenti del blocco C.',
        en: 'A fighter with long arms, twice champion of the New World Central Fighting Tournament, whom the colosseum announces among the fighters of Block C.',
      },
      visual: { art: 'ideo', tint: 'orange' },
    },
    {
      id: 'blue-gilly',
      kind: 'character',
      revealedAtEpisode: 636,
      revealedAtChapter: 708,
      name: { it: 'Blue Gilly', en: 'Blue Gilly' },
      // An ordinary word (the East Blue).
      shortNames: { drop: ['Blue'] },
      summary: {
        it: 'Un combattente dalle gambe lunghissime, iscritto al Blocco B del torneo del colosseo.',
        en: 'A fighter with enormously long legs, entered in Block B of the colosseum tournament.',
      },
      visual: { art: 'blue-gilly', tint: 'cyan' },
    },
    {
      id: 'elizabello-ii',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 708,
      name: { it: 'Elizabello II', en: 'Elizabello II' },
      summary: {
        it: 'Il re di Prodence, che si iscrive di persona al torneo del colosseo per vincere il Frutto Foco Foco.',
        en: 'The king of Prodence, who enters the colosseum tournament himself to win the Flame-Flame Fruit.',
      },
      visual: { art: 'elizabello-ii', tint: 'yellow' },
    },
    {
      id: 'hajrudin',
      kind: 'character',
      // Gatz announces him at 639, which adapts chapter 710; the manga makes
      // the same announcement in chapter 714. Like Ideo, kept out of the
      // chapter table (#386).
      revealedAtEpisode: 639,
      revealedAtChapter: 714,
      unanchored: true,
      name: { it: 'Hajrudin', en: 'Hajrudin' },
      summary: {
        it: 'Un gigante di Erbaf, presentato al colosseo come il più temibile dei mercenari pirati, tra i combattenti del blocco C.',
        en: 'A giant from Elbaph, announced at the colosseum as the most formidable pirate mercenary, among the fighters of Block C.',
      },
      visual: { art: 'hajrudin', tint: 'sand' },
    },
    {
      id: 'bastille',
      kind: 'character',
      // He comes back into the story outside the colosseum in chapter 717,
      // which 647 adapts; until then he is a face in the Marineford line.
      revealedAtEpisode: 647,
      revealedAtChapter: 717,
      name: { it: 'Bastille', en: 'Bastille' },
      summary: {
        it: 'Un viceammiraglio con una maschera di metallo cornuta e una spada enorme, che aspetta fuori dal colosseo con i suoi marine e non capisce perché nessuno degli sconfitti sia ancora uscito.',
        en: 'A vice admiral in a horned metal mask carrying a huge sword, who waits outside the colosseum with his Marines and cannot see why none of the losers has come out.',
      },
      visual: { art: 'bastille', tint: 'teal' },
    },
    {
      id: 'maynard',
      kind: 'character',
      revealedAtEpisode: 634,
      revealedAtChapter: 708,
      name: { it: 'Maynard', en: 'Maynard' },
      summary: {
        it: 'Un viceammiraglio della Marina che si iscrive sotto copertura al torneo del colosseo e studia da vicino chi è venuto a combattere a Dressrosa.',
        en: 'A Marine vice admiral who enters the colosseum tournament undercover and gets a close look at who has come to fight in Dressrosa.',
      },
      visual: { art: 'maynard', tint: 'ivory' },
    },
    {
      id: 'hack',
      kind: 'character',
      revealedAtEpisode: 636,
      revealedAtChapter: 708,
      name: { it: 'Hack', en: 'Hack' },
      summary: {
        it: 'Un uomo-pesce che il colosseo presenta fra i combattenti del blocco B come maestro di karate degli uomini-pesce ed esperto di jujitsu degli uomini-pesce.',
        en: 'A fish-man whom the colosseum introduces among the fighters of Block B as a master of fish-man karate and a martial artist of fish-man jujutsu.',
      },
      visual: { art: 'hack', tint: 'cyan' },
    },
    {
      id: 'violet',
      kind: 'character',
      revealedAtEpisode: 640,
      revealedAtChapter: 712,
      // She goes by Violet in the crew; the title stays the name she is met under
      // (owner, #2342, on Aokiji), and so does the id, which is in the URL.
      name: { it: 'Violet', en: 'Violet' },
      // Her real name: Monet calls her "Princess Viola" in the flashback of
      // ch. 728 (ep. 660).
      shortNames: {
        add: [
          { episode: 660, chapter: 728, name: { it: 'Viola', en: 'Viola' } },
        ],
      },
      summary: {
        it: 'Una ballerina con il ventaglio che lavora per il re di Dressrosa e con gli occhi vede attraverso qualunque cosa.',
        en: 'A fan dancer in the service of the king of Dressrosa whose eyes see through anything.',
      },
      visual: { art: 'violet', tint: 'violet' },
    },
    {
      id: 'sugar',
      kind: 'character',
      // Named with a picture of her by Kyros at 663 (chapter 731). Cotton says
      // the name at 648 without showing her (#277).
      revealedAtEpisode: 663,
      revealedAtChapter: 731,
      name: { it: 'Sugar', en: 'Sugar' },
      summary: {
        it: 'Una bambina della famiglia Donquijote che siede accanto a Do Flamingo mangiando uva, e non batte ciglio quando Baby 5 lo attacca.',
        en: 'A small girl of the Donquixote family who sits beside Doflamingo eating grapes, and does not react when Baby 5 attacks him.',
      },
      visual: { art: 'sugar', tint: 'lavender' },
    },
    {
      id: 'diamante',
      kind: 'character',
      // The palace scene of episode 629, chapter 700, shows him only as a
      // shadow; the colosseum's screen presents him at 632/702.
      revealedAtEpisode: 632,
      revealedAtChapter: 702,
      // "Diamante" is Italian for diamond, which is Jozu’s epithet from 461.
      commonWord: true,
      name: { it: 'Diamante', en: 'Diamante' },
      summary: {
        it: 'Un uomo altissimo e magro della famiglia Donquijote, con un cappello chiaro, che il colosseo presenta come il suo eroe.',
        en: 'A very tall, thin man of the Donquixote family in a light-coloured hat, whom the colosseum presents as its hero.',
      },
      visual: { art: 'diamante', tint: 'red' },
    },
    {
      id: 'pica',
      kind: 'character',
      // Until 651 he is only a shape in shadow. Wicca names him with a picture
      // of him at 652 (chapter 722) (#277).
      revealedAtEpisode: 652,
      revealedAtChapter: 722,
      name: { it: 'Pica', en: 'Pica' },
      summary: {
        it: 'Un uomo enorme della famiglia Donquijote che siede sul seggio di picche a palazzo, con il volto nell’ombra.',
        en: 'A huge man of the Donquixote family who sits in the spade seat in the palace, his face in shadow.',
      },
      visual: { art: 'pica', tint: 'sand' },
    },
    {
      id: 'senor-pink',
      kind: 'character',
      revealedAtEpisode: 635,
      revealedAtChapter: 711,
      name: { it: 'Senor Pink', en: 'Señor Pink' },
      // An ordinary word (pink snow).
      shortNames: { drop: ['Pink'] },
      summary: {
        it: 'Un omone della famiglia Donquijote con la cuffietta da neonato, gli occhiali da sole, il bavaglino e il ciuccio in bocca, che la famiglia schiera nel torneo del colosseo.',
        en: 'A big man of the Donquixote family in a baby’s bonnet, sunglasses and a bib, with a dummy in his mouth, whom the family puts forward for the colosseum tournament.',
      },
      visual: { art: 'senor-pink', tint: 'flamingo' },
    },
    {
      id: 'dellinger',
      kind: 'character',
      revealedAtEpisode: 635,
      revealedAtChapter: 711,
      name: { it: 'Dellinger', en: 'Dellinger' },
      summary: {
        it: 'Un ragazzino della famiglia Donquijote con un berretto bianco a corna, che il colosseo mostra sul suo schermo tra i combattenti che affronteranno i vincitori di ogni blocco.',
        en: 'A boy of the Donquixote family in a white cap with horns, whom the colosseum shows on its screen among the fighters the winner of each block will face.',
      },
      visual: { art: 'dellinger', tint: 'magenta' },
    },
    {
      id: 'lao-g',
      kind: 'character',
      revealedAtEpisode: 635,
      revealedAtChapter: 711,
      name: { it: 'Lao G', en: 'Lao G' },
      summary: {
        it: 'Un vecchio basso e calvo della famiglia Donquijote, con la barba, gli occhi ridotti a due fessure, una tuta blu con una freccia bianca e i guanti bianchi.',
        en: 'A short, bald old man of the Donquixote family, with a beard, eyes narrowed to slits, a blue jumpsuit with a white arrow and white gloves.',
      },
      visual: { art: 'lao-g', tint: 'green' },
    },
    {
      id: 'machvise',
      kind: 'character',
      revealedAtEpisode: 635,
      revealedAtChapter: 711,
      name: { it: 'Machvise', en: 'Machvise' },
      summary: {
        it: 'Un uomo enorme e tondo della famiglia Donquijote, con un alto berretto rosso a visiera, che il colosseo mostra sul suo schermo tra i combattenti che affronteranno i vincitori di ogni blocco.',
        en: 'A huge round man of the Donquixote family in a tall red peaked cap, whom the colosseum shows on its screen among the fighters the winner of each block will face.',
      },
      visual: { art: 'machvise', tint: 'ocher' },
    },
    {
      id: 'jora',
      kind: 'character',
      // At 635 she is only a voice on the Sunny. She names herself on board
      // at 644 (chapter 714) (#277).
      revealedAtEpisode: 644,
      revealedAtChapter: 714,
      name: { it: 'Jora', en: 'Jora' },
      summary: {
        it: 'Una donna grossa della famiglia Donquijote, con un vestito viola a fiori e gli occhiali rosa a punta, che passa il tempo a palazzo giocando a carte con Lao G.',
        en: 'A large woman of the Donquixote family in a flowered purple dress and pointed pink glasses, who passes her time at the palace playing cards with Lao G.',
      },
      visual: { art: 'jora', tint: 'violet' },
    },
    {
      id: 'orlumbus',
      kind: 'character',
      revealedAtEpisode: 636,
      revealedAtChapter: 712,
      name: { it: 'Orlumbus', en: 'Orlumbus' },
      summary: {
        it: 'Un uomo enorme con un lungo cappotto da marina, uno dei grandi nomi riuniti nella sala d’attesa del colosseo per il Frutto Foco Foco.',
        en: 'A huge man in a long naval coat, one of the big names gathered in the colosseum’s waiting room for the Flame-Flame Fruit.',
      },
      visual: { art: 'orlumbus', tint: 'azure' },
    },
    {
      id: 'gladius',
      kind: 'character',
      // First named, and captioned, at 653 (chapter 723) (#277).
      revealedAtEpisode: 653,
      revealedAtChapter: 723,
      name: { it: 'Gladius', en: 'Gladius' },
      summary: {
        it: 'Un uomo della famiglia Donquijote con il cilindro nero, gli occhialoni e una maschera borchiata sulla bocca, che spara a Baby 5 quando lei si scaglia contro Do Flamingo.',
        en: 'A man of the Donquixote family in a black top hat, goggles and a studded mask over his mouth, who shoots Baby 5 when she turns on Doflamingo.',
      },
      visual: { art: 'gladius', tint: 'wine' },
    },
    {
      id: 'leo',
      kind: 'character',
      revealedAtEpisode: 641,
      revealedAtChapter: 711,
      name: { it: 'Leo', en: 'Leo' },
      summary: {
        it: 'Una voce nascosta nel bosco di Green Bit, che chiede ai marine se sono buoni o cattivi e pretende le loro armi. Quando rifiutano, piccoli esseri troppo veloci per essere visti li spogliano di fucili, mantelli e cappelli.',
        en: 'A hidden voice in the Green Bit forest that asks the Marines whether they are good people or bad and demands their weapons. When they refuse, little people too fast to see strip them of guns, capes and hats.',
      },
      visual: { art: 'leo', tint: 'green' },
    },
    {
      id: 'kyros',
      kind: 'character',
      // Rebecca names him at 634 as a colosseum legend nobody has seen, and
      // the dwarves say the Thunder Soldier is Kyros at 673. His past, as the
      // champion and then the king's captain of the guard, is told at 675,
      // which adapts chapter 742 (#386).
      revealedAtEpisode: 675,
      revealedAtChapter: 742,
      name: { it: 'Kyros', en: 'Kyros' },
      summary: {
        it: 'Il soldatino di legno con una gamba sola che guida la rivolta contro il re, e che a Dressrosa aveva un nome che nessuno ricorda più.',
        en: 'The one-legged wooden soldier who leads the rising against the king, a man who had a name in Dressrosa that nobody remembers now.',
      },
      visual: { art: 'kyros', tint: 'azure' },
    },
    {
      id: 'mansherry',
      kind: 'character',
      revealedAtEpisode: 693,
      revealedAtChapter: 755,
      name: { it: 'Mansherry', en: 'Mansherry' },
      summary: {
        it: 'La principessa del Regno di Tontatta, che Leo chiama egoista e irascibile, e che i Tontatta partono per liberare dalla fabbrica insieme ai loro compagni.',
        en: 'The princess of the Tontatta Kingdom, whom Leo calls selfish and short-tempered, and whom the Tontatta set out to free from the factory along with their friends.',
      },
      visual: { art: 'mansherry', tint: 'pink' },
    },
    {
      id: 'kanjuro',
      kind: 'character',
      // Until episode 691 he is only Kin’emon’s comrade caught in Dressrosa:
      // nobody sees him, his brush or his power. He appears in chapter 754,
      // but 691 runs on into chapter 755 (the ladders), so 755 is the chapter
      // that reaches all of it, and no other entry opens earlier.
      revealedAtEpisode: 691,
      revealedAtChapter: 755,
      name: { it: 'Kanjuro', en: 'Kanjuro' },
      summary: {
        it: 'Un samurai con un pennello grande quanto un remo, che disegna male qualunque cosa e poi la fa prendere vita.',
        en: 'A samurai with a brush as big as an oar, who draws everything badly and then brings it to life.',
      },
      visual: { art: 'kanjuro', tint: 'ocher' },
    },
    {
      id: 'donquixote-rosinante',
      kind: 'character',
      // The commander reveal is chapter 764, episode 703, and episode 704
      // adapts chapter 765. The chapter stays at 768 on purpose: later than
      // it needs to be, and nothing here needs it lower (#390).
      revealedAtEpisode: 704,
      revealedAtChapter: 768,
      name: { it: 'Donquijote Rosinante', en: 'Donquixote Rosinante' },
      summary: {
        it: 'Un uomo altissimo travestito da clown che la famiglia crede muto, e che in realtà è un comandante della Marina.',
        en: 'A very tall man dressed as a clown whom the family takes for mute, and who is in truth a Marine commander.',
      },
      visual: { art: 'donquixote-rosinante', tint: 'red' },
    },
    {
      id: 'kaido',
      kind: 'character',
      revealedAtEpisode: 739,
      revealedAtChapter: 795,
      name: { it: 'Kaido', en: 'Kaido' },
      summary: {
        it: 'Un Imperatore che cade dal cielo sopra una base pirata e si rialza intatto, perché nessuno al mondo è ancora riuscito a ucciderlo.',
        en: 'An Emperor who falls out of the sky onto a pirate base and gets up unhurt, because nobody in the world has managed to kill him yet.',
      },
      visual: { art: 'kaido', tint: 'wine' },
    },
    {
      id: 'mocha',
      kind: 'character',
      revealedAtEpisode: 591,
      revealedAtChapter: 665,
      name: { it: 'Mocia', en: 'Mocha' },
      summary: {
        it: 'Una bambina grande come una gigante fra quelle tenute nel laboratorio, che supplica i pirati di portarla via di lì.',
        en: 'A little girl grown as big as a giant, one of the children kept in the laboratory, who begs the pirates to get her out.',
      },
      visual: { art: 'mocha', tint: 'lavender' },
    },
    {
      id: 'rock-and-scotch',
      kind: 'character',
      revealedAtEpisode: 592,
      revealedAtChapter: 666,
      name: { it: 'Rock e Scotch', en: 'Rock and Scotch' },
      summary: {
        it: 'Due sicari giganti e pelosi che nessuno ha mai visto in faccia, noti soltanto per le impronte sulla neve più grandi di un uomo.',
        en: 'Two huge furry assassins whom nobody has ever seen face to face, known only by footprints in the snow bigger than a man.',
      },
      visual: { art: 'rock-and-scotch', tint: 'ice' },
    },
    {
      id: 'smiley',
      kind: 'character',
      revealedAtEpisode: 594,
      revealedAtChapter: 673,
      name: { it: 'Smiley', en: 'Smiley' },
      summary: {
        it: 'Un’enorme massa di melma velenosa, liberata dal lato in fiamme dell’isola, che il padrone del laboratorio chiama il suo animale.',
        en: 'A huge mass of poisonous slime, let loose on the burning half of the island, which the master of the laboratory calls his pet.',
      },
      visual: { art: 'smiley', tint: 'magenta' },
    },
    {
      id: 'dressrosa',
      kind: 'place',
      revealedAtEpisode: 629,
      revealedAtChapter: 700,
      name: { it: 'Dressrosa', en: 'Dressrosa' },
      summary: {
        it: 'Il regno dell’amore e della passione nel Nuovo Mondo, visto dal mare come un’isola rocciosa, di cui il pirata Do Flamingo è il re.',
        en: 'The kingdom of love and passion in the New World, seen from the sea as a rocky island, with the pirate Doflamingo for its king.',
      },
      visual: { art: 'dressrosa', tint: 'red' },
    },
    {
      id: 'spartan',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Spartan', en: 'Spartan' },
      summary: {
        it: 'Un enorme gladiatore del colosseo, che nella sala d’attesa prende per un insulto l’arrivo di un ometto venuto a combattere e glielo fa sapere a pugni.',
        en: 'A huge gladiator of the colosseum, who takes it as an insult that a little man has come to fight and tells him so with his fists in the waiting room.',
      },
      visual: { art: 'spartan', tint: 'orange' },
    },
    {
      id: 'kelly-funk',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Kelly Funk', en: 'Kelly Funk' },
      summary: {
        it: 'Un assassino a torso nudo con i guantoni da boxe, il maggiore di due fratelli, che nella sala d’attesa del colosseo attacca briga con un rivale accusandolo di comprarsi gli alleati.',
        en: 'A bare-chested assassin in boxing gloves, the elder of two brothers, who picks a quarrel in the colosseum’s waiting room by accusing a rival of buying himself allies.',
      },
      visual: { art: 'kelly-funk', tint: 'red' },
    },
    {
      id: 'bobby-funk',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Bobby Funk', en: 'Bobby Funk' },
      summary: {
        it: 'Un omone barbuto con un cappello a tesa larga, il minore di due fratelli assassini, che sta alle spalle del fratello più basso e ricorda a tutti che un combattimento è una faccenda personale.',
        en: 'A huge bearded man in a broad-brimmed hat, the younger of two assassin brothers, who stands behind his shorter brother and reminds everyone that a fight is a personal matter.',
      },
      visual: { art: 'bobby-funk', tint: 'ocher' },
    },
    {
      id: 'dagama',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Dagama', en: 'Dagama' },
      summary: {
        it: 'Un gladiatore del Regno di Prodence, venuto al torneo del colosseo con il suo re, che viene accusato di tramare alleanze e indica gli altri combattenti famigerati presenti nella sala.',
        en: 'A gladiator from the Prodence Kingdom, come to the colosseum tournament with his king, who is accused of plotting alliances and points to the other notorious fighters in the room.',
      },
      visual: { art: 'dagama', tint: 'yellow' },
    },
    {
      id: 'suleiman',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Suleiman', en: 'Suleiman' },
      summary: {
        it: 'Un criminale di guerra di prima classe, reduce della battaglia navale di Dias e noto come il tagliatore di teste, tra i nomi famigerati iscritti al torneo del colosseo.',
        en: 'A class-A war criminal who fought in the Sea Battle of Dias, known as the Beheader, one of the notorious names entered in the colosseum tournament.',
      },
      visual: { art: 'suleiman', tint: 'violet' },
    },
    {
      id: 'abdullah',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Abdullah', en: 'Abdullah' },
      summary: {
        it: 'Un ex cacciatore di taglie che insieme al suo compagno ha fatto saltare in aria un’istituzione governativa, e che ora è tra i nomi famigerati iscritti al torneo del colosseo.',
        en: 'A former bounty hunter who, with his partner, bombed a government institution, and who is now one of the notorious names entered in the colosseum tournament.',
      },
      visual: { art: 'abdullah', tint: 'wine' },
    },
    {
      id: 'jeet',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 704,
      name: { it: 'Jeet', en: 'Jeet' },
      summary: {
        it: 'Un ex cacciatore di taglie che con il suo compagno Abdullah ha fatto saltare in aria un’istituzione governativa, e che con lui si è iscritto al torneo del colosseo.',
        en: 'A former bounty hunter who bombed a government institution with his partner Abdullah, and who has entered the colosseum tournament with him.',
      },
      visual: { art: 'jeet', tint: 'teal' },
    },
    {
      id: 'boo',
      kind: 'character',
      revealedAtEpisode: 633,
      revealedAtChapter: 708,
      name: { it: 'Boo', en: 'Boo' },
      summary: {
        it: 'Un gladiatore con i capelli arancioni legati in due code, arrivato al colosseo con la sua famiglia dal Paese dei Fiori, che trattiene il fratello irascibile quando uno sconosciuto li ringrazia per l’aiuto.',
        en: 'A gladiator with his orange hair tied in two ponytails, who comes to the colosseum with his family from Kano Country and holds his hot-headed brother back when a stranger thanks them for their help.',
      },
      visual: { art: 'boo', tint: 'orange' },
    },
    {
      id: 'gambia',
      kind: 'character',
      revealedAtEpisode: 634,
      revealedAtChapter: 705,
      name: { it: 'Gambia', en: 'Gambia' },
      summary: {
        it: 'Un pirata con qualche dente in meno e una croce tatuata sul petto, che nel colosseo sorprende uno sconosciuto a riferire i nomi degli altri combattenti in un lumacofono, e fa una domanda di troppo.',
        en: 'A gap-toothed pirate with a cross tattooed on his chest, who catches a stranger in the colosseum reporting the names of other fighters over a transponder snail, and asks one question too many.',
      },
      visual: { art: 'gambia', tint: 'sand' },
    },
    {
      id: 'tank-lepanto',
      kind: 'character',
      revealedAtEpisode: 636,
      revealedAtChapter: 707,
      name: { it: 'Tank Lepanto', en: 'Tank Lepanto' },
      // Capone Bege’s Fire Tank Pirates.
      shortNames: { drop: ['Tank'] },
      summary: {
        it: 'Un omone con la barba a punta e due gambe cortissime, che comanda l’esercito di Dressrosa e nel torneo del colosseo combatte per chi lo paga.',
        en: 'A huge man with a pointed beard on legs far too short for him, who commands the army of Dressrosa and fights in the colosseum tournament for whoever pays him.',
      },
      visual: { art: 'tank-lepanto', tint: 'ocher' },
    },
    {
      id: 'gatz',
      kind: 'character',
      revealedAtEpisode: 638,
      revealedAtChapter: 709,
      name: { it: 'Gats', en: 'Gatz' },
      summary: {
        it: 'L’annunciatore del colosseo, con l’elmo piumato e la corazza dorata, che racconta ogni incontro al pubblico e fa una gran fatica a restare imparziale.',
        en: 'The colosseum announcer, in a plumed helmet and a golden breastplate, who calls every bout for the crowd and has a hard time staying impartial.',
      },
      visual: { art: 'gatz', tint: 'yellow' },
    },
    {
      id: 'green-bit',
      kind: 'place',
      revealedAtEpisode: 639,
      revealedAtChapter: 710,
      name: { it: 'Green Bit', en: 'Green Bit' },
      summary: {
        it: 'Un’isoletta a nord di Dressrosa, unita a lei da un lungo ponte di ferro, dove una foresta selvaggia cresce dietro una riva piena di relitti.',
        en: 'A small island north of Dressrosa, joined to it by a long iron bridge, where a wild forest grows behind a shore full of wrecks.',
      },
      visual: { art: 'green-bit', tint: 'green' },
    },
    {
      id: 'wicca',
      kind: 'character',
      revealedAtEpisode: 640,
      revealedAtChapter: 711,
      name: { it: 'Wicca', en: 'Wicca' },
      summary: {
        it: 'Una donnina alta un palmo, con una coda folta e un grande cappello blu, che ruba una spada in una città portuale, si fa acchiappare dal proprietario e poi gli racconta quello che ha scoperto.',
        en: 'A woman no taller than a hand, with a bushy tail and a big blue hat, who steals a sword in a port town, is caught by its owner, and then tells him what she has found out.',
      },
      visual: { art: 'wicca', tint: 'blue' },
    },
    {
      id: 'ucy',
      kind: 'character',
      revealedAtEpisode: 644,
      revealedAtChapter: 714,
      name: { it: 'Ucy', en: 'Ucy' },
      summary: {
        it: 'Un toro da combattimento dal manto scuro che nel colosseo ha ucciso dei condannati a morte, finché un piccolo gladiatore barbuto non gli salta in groppa e gli dà un nome.',
        en: 'A dark fighting bull that has killed condemned prisoners in the colosseum, until a small bearded gladiator jumps on its back and gives it a name.',
      },
      visual: { art: 'ucy', tint: 'vermilion' },
    },
    {
      id: 'jean-ango',
      kind: 'character',
      revealedAtEpisode: 645,
      revealedAtChapter: 715,
      name: { it: 'Jean Ango', en: 'Jean Ango' },
      summary: {
        it: 'Un cacciatore di taglie con un sombrero sormontato da un cactus, che resta in piedi quando i combattenti intorno a lui crollano e raccoglie dal ring le loro armi per rilanciarle come proiettili.',
        en: 'A bounty hunter in a cactus-topped sombrero who stays on his feet when the fighters around him fall, and picks their weapons up off the ring to throw back as his bullets.',
      },
      visual: { art: 'jean-ango', tint: 'green' },
    },
    {
      id: 'scarlett',
      kind: 'character',
      revealedAtEpisode: 651,
      revealedAtChapter: 742,
      name: { it: 'Scarlet', en: 'Scarlett' },
      summary: {
        it: 'La madre di Rebecca, che vendeva fiori in città insieme alla sua bambina finché una notte il palazzo non prese fuoco, e che fuggì con lei prima di uscire da sola a cercare qualcosa da mangiare.',
        en: 'Rebecca’s mother, who sold flowers in town with her little girl until the night the palace caught fire, and fled with her before going out alone to find them something to eat.',
      },
      visual: { art: 'scarlett', tint: 'red' },
    },
    {
      id: 'kyuin',
      kind: 'character',
      revealedAtEpisode: 692,
      revealedAtChapter: 755,
      name: { it: 'Swuuush', en: 'Kyuin' },
      summary: {
        it: 'Una donna enorme con una maschera da lottatore e la scritta SMILE sul vestito, che dirige una fabbrica e risucchia con un aspirapolvere gli operai che provano a scappare.',
        en: 'A huge woman in a wrestler’s mask with the word SMILE across her dress, who runs a factory and sucks up the workers who try to escape it with a vacuum machine.',
      },
      visual: { art: 'kyuin', tint: 'violet' },
    },
    {
      id: 'trafalgar-lami',
      kind: 'character',
      revealedAtEpisode: 701,
      revealedAtChapter: 762,
      name: { it: 'Trafalgar Lami', en: 'Trafalgar Lami' },
      summary: {
        it: 'La sorellina di Law a Flevance, la Città Bianca, che adora le feste e si ammala del veleno del piombo ambrato che sta uccidendo tutta la città.',
        en: 'Law’s little sister in Flevance, the White Town, who loves festivals and falls ill with the amber lead poison that is killing the whole town.',
      },
      visual: { art: 'trafalgar-lami', tint: 'ivory' },
    },
    {
      id: 'donquixote-homing',
      kind: 'character',
      revealedAtEpisode: 702,
      revealedAtChapter: 763,
      name: { it: 'Donquijote Homing', en: 'Donquixote Homing' },
      summary: {
        it: 'Un Nobile Mondiale che a Mary Geoise dichiara di essere un essere umano e rinuncia al proprio rango, e porta moglie e figli a vivere fra la gente comune, dove vengono braccati per quello che erano.',
        en: 'A World Noble who declares at Mary Geoise that he is a human being and gives up his rank, then takes his wife and sons to live among ordinary people, where they are hunted for what they used to be.',
      },
      visual: { art: 'donquixote-homing', tint: 'green' },
    },
    {
      id: 'diez-barrels',
      kind: 'character',
      revealedAtEpisode: 704,
      revealedAtChapter: 765,
      name: { it: 'Diez Barrels', en: 'Diez Barrels' },
      summary: {
        it: 'Un ex ufficiale della Marina passato alla pirateria, che beve con la sua ciurma in una città fantasma in attesa di vendere alla Marina un frutto del diavolo per cinque miliardi di berry.',
        en: 'A former Marine officer turned pirate, drinking with his crew in a ghost town while he waits to sell a Devil Fruit to the Marines for five billion berries.',
      },
      visual: { art: 'diez-barrels', tint: 'ocher' },
    },
  ],

  dossiers: {
    'koala': {
      relationships: dressrosaRelationships.koala,
      chronicle: dressrosaChronicles.koala,
      role: [
        {
          episode: 541,
          chapter: 626,
          value: {
            it: 'Bambina liberata dalla schiavitù',
            en: 'Child freed from slavery',
          },
        },
        // Grown up and a revolutionary in chapter 731, the pair of her
        // affiliation.
        {
          episode: 663,
          chapter: 731,
          value: {
            it: 'Membro dell’Armata Rivoluzionaria',
            en: 'Revolutionary Army member',
          },
        },
      ],
      log: {
        it: 'Tre anni dopo essere fuggita da Mary Geoise vive su un’isola lontana da casa, e gli abitanti chiedono ai Pirati del Sole di riportarla dai genitori. A bordo ringrazia Fisher Tiger, sorride sempre e pulisce il ponte senza fermarsi, perché ha paura che la uccidano se smette. Tiger copre il marchio da schiava sulla sua schiena con il simbolo del sole, le dice che può piangere e promette che la porteranno a casa.',
        en: 'Three years after escaping Mary Geoise she lives on an island far from home, and the islanders ask the Sun Pirates to take her back to her parents. Aboard she thanks Fisher Tiger, keeps smiling and scrubs the deck without a break, because she is afraid they will kill her if she stops. Tiger covers the slave mark on her back with the sun, tells her she may cry and promises they will take her home.',
      },
      status: [{ episode: 541, value: 'alive' }],
      affiliation: [
        {
          episode: 541,
          value: {
            it: 'Ex schiava, a bordo della nave dei Pirati del Sole',
            en: 'Former slave, aboard the Sun Pirates’ ship',
          },
        },
        {
          // Shown grown up and captioned as a revolutionary at 663 (chapter
          // 731). The officer rank is only in a magazine.
          episode: 663,
          chapter: 731,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, assistente maestra di karate degli uomini-pesce',
            en: 'Revolutionary Army, assistant Fish-Man Karate instructor',
          },
        },
      ],
      origin: [
        {
          // Named, with the caption "THE GRAND LINE - FOOLSHOUT ISLAND", when
          // the Sun Pirates reach it at 543.
          episode: 543,
          value: {
            it: 'Isola di Foolshout, Rotta Maggiore',
            en: 'Foolshout Island, Grand Line',
          },
        },
      ],
    },
    // No `devilFruit` line: the story shows him dress people in whatever he
    // likes long before it ever names the fruit that lets him, and the field
    // holds fruit ids now. Naming one here would print a name the viewer has
    // not been given; the line comes back when the story gives it.
    'kinemon': {
      relationships: dressrosaRelationships.kinemon,
      chronicle: dressrosaChronicles.kinemon,
      role: { it: 'Samurai di Wano', en: 'Samurai of Wano' },
      log: {
        it: 'È stato tagliato in tre, e la testa, il busto e le gambe finiscono in angoli diversi dell’isola. Non sopporta i pirati e glielo dice in faccia, poi si inginocchia per ringraziare chi gli riporta il busto. Con la spada taglia anche le fiamme, ed è venuto sull’isola per suo figlio, senza il quale non intende ripartire.',
        en: 'He has been cut into three, and his head, his torso and his legs end up in different corners of the island. He cannot stand pirates and says so to their faces, then kneels to thank the one who brings back his torso. He cuts flame itself with his sword, and he came to the island for his son, whom he will not leave without.',
      },
      status: [{ episode: 598, chapter: 672, value: 'alive' }],
      affiliation: [
        {
          episode: 598,
          chapter: 672,
          value: {
            it: 'Samurai di Wano, in cerca di suo figlio',
            en: 'Samurai of Wano, in search of his son',
          },
        },
        // He and the boy are reunited.
        {
          episode: 622,
          chapter: 696,
          value: {
            it: 'Samurai di Wano, con suo figlio',
            en: 'Samurai of Wano, with his son',
          },
        },
        // He says so himself, on Zou.
        {
          episode: 767,
          chapter: 816,
          factions: ['kozuki-family'],
          value: {
            it: 'Samurai di Wano al servizio della famiglia Kozuki',
            en: 'Samurai of Wano, retainer of the Kozuki family',
          },
        },
        ...allied(
          {
            episode: 772,
            chapter: 820,
            factions: ['kozuki-family'],
            value: {
              it: 'Samurai di Wano al servizio della famiglia Kozuki',
              en: 'Samurai of Wano, retainer of the Kozuki family',
            },
          },
          // Orochi's ghost story names the Nine Red Scabbards in chapter 932,
          // episode 927.
          {
            episode: 927,
            chapter: 932,
            factions: ['nine-red-scabbards', 'kozuki-family'],
            value: {
              it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki',
              en: 'Nine Red Scabbards, retainer of the Kozuki family',
            },
          },
        ),
      ],
      origin: [{ episode: 598, value: WANO }],
      epithet: [
        { episode: 598, value: { it: 'Volpe di Fuoco', en: 'Foxfire' } },
      ],
    },
    'brownbeard': {
      relationships: dressrosaRelationships.brownbeard,
      role: [
        {
          episode: 584,
          chapter: 661,
          value: {
            it: 'Capo dei centauri di Punk Hazard',
            en: 'Boss of the Punk Hazard centaurs',
          },
        },
        // He turns on Caesar, as his affiliation says.
        {
          episode: 600,
          chapter: 674,
          value: {
            it: 'Ex capo dei centauri di Punk Hazard',
            en: 'Former boss of the Punk Hazard centaurs',
          },
        },
      ],
      log: {
        it: 'Comanda i centauri che sorvegliano l’isola, e ha una taglia che risale ai suoi anni da pirata. Scambia ogni straniero per un complice del samurai che sta facendo a pezzi i suoi uomini, e ordina di sparare prima che qualcuno possa spiegarsi.',
        en: 'He commands the centaurs who guard the island, and he has a bounty from his years as a pirate. He takes every stranger for an accomplice of the samurai who has been cutting down his men, and gives the order to shoot before anyone can explain.',
      },
      status: [
        { episode: 584, value: 'alive' },
        // Episode 622 adapts chapter 696, where he gives himself up to the G-5
        // Marines: they can cure him, and jail beats Caesar's lab.
        { episode: 622, chapter: 696, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 584,
          chapter: 661,
          value: {
            it: 'Punk Hazard, capo dei centauri',
            en: 'Punk Hazard, boss of the centaurs',
          },
        },
        // He tells the Straw Hats whom he serves.
        {
          episode: 589,
          chapter: 664,
          factions: ['punk-hazard-laboratory'],
          value: {
            it: 'Laboratorio di Punk Hazard, capo dei centauri',
            en: 'Punk Hazard laboratory, boss of the centaurs',
          },
        },
        // Caesar had him attacked, and he comes back to fight him.
        {
          episode: 600,
          chapter: 674,
          factions: ['independent'],
          value: {
            it: 'Ex capo dei centauri di Punk Hazard, in rivolta contro Caesar',
            en: 'Former boss of the Punk Hazard centaurs, turned on Caesar',
          },
        },
        {
          episode: 622,
          chapter: 696,
          factions: ['independent'],
          value: {
            it: 'In arresto per mano della Marina',
            en: 'Under Marine arrest',
          },
        },
      ],
      bounty: [{ episode: 584, value: 80_060_000 }],
    },
    'caesar-clown': {
      relationships: dressrosaRelationships['caesar-clown'],
      chronicle: dressrosaChronicles['caesar-clown'],
      role: { it: 'Scienziato di Punk Hazard', en: 'Scientist of Punk Hazard' },
      log: {
        it: 'I suoi uomini lo chiamano Maestro, e lui dà gli ordini dal laboratorio sotto forma di gas. Quando i marine della G-5 si fanno strada fino all’isola, fa nascondere le navi ormeggiate davanti e si rifiuta di farsi vedere. Smoker trova le lettere CC su una nave nascosta accanto al laboratorio e fa il suo nome: uno scienziato che un tempo lavorava con Vegapunk.',
        en: 'His men call him the Master, and he gives his orders from the laboratory as a shape of gas. When the G-5 Marines force their way to the island, he has the ships moored at the front hidden and refuses to show himself. Smoker finds the letters CC on a ship hidden beside the laboratory and names him: a scientist who once worked with Vegapunk.',
      },
      status: [
        { episode: 588, chapter: 663, value: 'alive' },
        // Episode 621 adapts chapter 695, where Usopp's last shot locks him in
        // seastone handcuffs as Buffalo flies off with him; he stays a hostage.
        { episode: 621, chapter: 695, value: 'captured' },
        // Episode 843 adapts chapter 872, where Bege hands him back his heart
        // and he flies off a free man.
        { episode: 843, chapter: 872, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 588,
          chapter: 663,
          factions: ['punk-hazard-laboratory'],
          value: {
            it: 'Punk Hazard, padrone del laboratorio',
            en: 'Punk Hazard, master of the laboratory',
          },
        },
        // Law names Joker, the man Caesar answers to, as Doflamingo.
        {
          episode: 599,
          chapter: 673,
          factions: ['punk-hazard-laboratory'],
          value: {
            it: 'Punk Hazard, padrone del laboratorio; al servizio di Do Flamingo',
            en: 'Punk Hazard, master of the laboratory; Doflamingo’s employee',
          },
        },
        {
          episode: 623,
          chapter: 697,
          factions: ['independent'],
          value: { it: 'Ostaggio di Law', en: 'Law’s hostage' },
        },
        // Chapter 813, episode 764: Sanji leaves him chained inside Bege's body,
        // and Bege leaves Zou with them both.
        {
          episode: 764,
          chapter: 813,
          factions: ['independent'],
          value: {
            it: 'Prigioniero di Capone Bege',
            en: 'Capone Bege’s prisoner',
          },
        },
        {
          episode: 795,
          chapter: 834,
          factions: ['independent'],
          value: { it: 'Prigioniero di Big Mom', en: 'Big Mom’s prisoner' },
        },
        // Bege hands him back his heart and he flies off, as his status.
        {
          episode: 843,
          chapter: 872,
          factions: ['independent'],
          value: {
            it: 'Di nuovo libero, dopo la prigionia da Big Mom',
            en: 'Free again, after his captivity under Big Mom',
          },
        },
        // The cover of chapter 1078. No episode shows it.
        {
          episode: 1111,
          chapter: 1078,
          source: 'chapter',
          factions: ['neo-mads'],
          value: { it: 'NEO MADS, fondatore', en: 'NEO MADS, founder' },
        },
      ],
      epithet: [
        { episode: 588, chapter: 663, value: { it: 'Maestro', en: 'Master' } },
      ],
      devilFruit: [{ episode: 594, chapter: 664, value: ['gas-gas-fruit'] }],
      bounty: [{ episode: 589, value: 300_000_000 }],
    },
    'monet': {
      relationships: dressrosaRelationships.monet,
      chronicle: dressrosaChronicles.monet,
      role: [
        {
          episode: 587,
          chapter: 664,
          value: {
            it: 'Assistente del laboratorio',
            en: 'Laboratory assistant',
          },
        },
        // Doflamingo’s agent at Caesar’s side from chapter 673, the pair of her
        // affiliation.
        {
          episode: 599,
          chapter: 673,
          value: { it: 'Agente di Do Flamingo', en: 'Doflamingo’s agent' },
        },
      ],
      log: {
        it: 'Torna in volo al laboratorio e fa rapporto al suo padrone: il drago che sorvegliava l’isola e i centauri sono stati battuti, e i pirati presi con la loro nave avevano dei compagni sul lato in fiamme, che arriveranno fra pochi minuti. Li ha riconosciuti: gli mostra il giornale con le foto dei Cappello di Paglia.',
        en: 'She flies back to the laboratory and reports to its master: the dragon that guarded the island and the centaurs are beaten, and the pirates taken with their ship had friends on the burning side, who will be there in minutes. She knows who they are: she shows him the newspaper with the Straw Hats’ pictures.',
      },
      status: [
        { episode: 587, value: 'alive' },
        // Episode 620 adapts chapter 694: Caesar stabs her heart.
        { episode: 620, chapter: 694, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 587,
          chapter: 664,
          factions: ['punk-hazard-laboratory'],
          value: {
            it: 'Punk Hazard, assistente del laboratorio',
            en: 'Punk Hazard, laboratory assistant',
          },
        },
        // Vergo says at 598 that Monet is the agent watching Caesar; at 599 Law
        // names the man behind them as Doflamingo.
        {
          episode: 599,
          chapter: 673,
          factions: ['independent'],
          value: {
            it: 'Agente di Do Flamingo al fianco di Caesar',
            en: 'Doflamingo’s agent at Caesar’s side',
          },
        },
        // His crew is named here, and Baby 5 and Buffalo wait for her with
        // Caesar and Vergo.
        {
          episode: 618,
          chapter: 692,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, agente al fianco di Caesar',
            en: 'Donquixote Pirates, agent at Caesar’s side',
          },
        },
      ],
      devilFruit: [{ episode: 611, chapter: 685, value: ['snow-snow-fruit'] }],
    },
    'vergo': {
      relationships: dressrosaRelationships.vergo,
      chronicle: dressrosaChronicles.vergo,
      role: [
        {
          episode: 598,
          chapter: 672,
          value: {
            it: 'Vecchia conoscenza di Law',
            en: 'Law’s old acquaintance',
          },
        },
        // His rank and his master are told in chapter 673 (“Vergo and Joker”),
        // episode 599.
        {
          episode: 599,
          chapter: 673,
          value: {
            it: 'Viceammiraglio della G-5, uomo di Do Flamingo',
            en: 'G-5 vice admiral, Doflamingo’s man',
          },
        },
      ],
      log: {
        it: 'Arriva al laboratorio a bordo di una petroliera con un pezzo di cibo attaccato alla guancia, e Law lo riconosce subito. Lo mette a terra senza sforzo e pretende che lo chiami Vergo-san, non Vergo. Sa che Monet è stata mandata sull’isola per tenere d’occhio Caesar.',
        en: 'He arrives at the laboratory on a tanker with a scrap of food stuck to his cheek, and Law recognises him at once. He knocks Law down without effort and tells him to say Vergo-san, not Vergo. He knows that Monet was sent to the island to keep an eye on Caesar.',
      },
      status: [
        { episode: 598, chapter: 672, value: 'alive' },
        // Episode 620 only has an explosion. Episode 624 adapts chapter 698,
        // where the G-5 men say he died.
        { episode: 624, chapter: 698, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 599,
          chapter: 673,
          value: {
            it: 'Marina, viceammiraglio della G-5, in segreto uomo di Do Flamingo',
            en: 'Marines, vice admiral of G-5, secretly Doflamingo’s man',
          },
        },
        // His men still call him an impostor here; what they learn of him comes
        // later, so the step tells only the attack.
        {
          episode: 606,
          chapter: 680,
          value: {
            it: 'Uomo di Do Flamingo che si rivolta contro i suoi marine della G-5',
            en: 'Doflamingo’s man, turned on his own G-5 Marines',
          },
        },
        // His crew is named here. His seat keeps him among the Marines until he
        // dies.
        {
          episode: 618,
          chapter: 692,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, infiltrato nella Marina come viceammiraglio della G-5',
            en: 'Donquixote Pirates, planted in the Marines as vice admiral of G-5',
          },
        },
      ],
      epithet: [
        {
          episode: 606,
          chapter: 680,
          value: { it: 'Bambù Demoniaco', en: 'Demon Bamboo' },
        },
      ],
    },
    'momonosuke': {
      relationships: dressrosaRelationships.momonosuke,
      chronicle: dressrosaChronicles.momonosuke,
      role: [
        {
          episode: 609,
          chapter: 685,
          value: {
            it: 'Bambino trasformato in drago',
            en: 'Child turned into a dragon',
          },
        },
        // Kin’emon reveals whose son he is in chapter 817 (p. 4-7), episode
        // 768.
        {
          episode: 768,
          chapter: 817,
          value: {
            it: 'Erede della famiglia Kozuki',
            en: 'Heir of the Kozuki family',
          },
        },
        // Shogun in chapter 1051, episode 1078.
        {
          episode: 1078,
          chapter: 1051,
          value: { it: 'Shogun di Wano', en: 'Shogun of Wano' },
        },
      ],
      log: {
        it: 'Una bambina arrivata sulla stessa nave lo ha visto infilarsi nella stanza segreta del laboratorio e trasformarsi in un piccolo drago, e non lo ha detto a nessuno. Kin’emon cerca per tutta l’isola un figlio con lo stesso nome.',
        en: 'A girl who came on the same ship saw him slip into the laboratory’s secret room and turn into a small dragon, and kept it to herself. Kin’emon is searching the island for a son with the same name.',
      },
      status: [
        { episode: 609, value: 'alive' },
        // Episode 977 adapts chapter 974, where Kanjuro ties Shinobu up with
        // drawn snakes and captures Momonosuke.
        { episode: 977, chapter: 974, value: 'captured' },
        // Episode 998 adapts chapter 988, where his chains break on the Skull
        // Dome stage and Sanji passes him to Shinobu, who flies him away.
        { episode: 998, chapter: 988, value: 'alive' },
      ],
      affiliation: [
        // Momonosuke grieves his petrified father on the cart in chapter 694,
        // episode 620. Everybody takes him for his son, so nothing here may hint
        // at more.
        {
          episode: 620,
          chapter: 694,
          factions: ['independent'],
          value: { it: 'Figlio di Kin’emon', en: 'Kin’emon’s son' },
        },
        // Kin'emon tells whose son he is in chapter 817 (p. 4-7), adapted in
        // episode 768. Episode 726 does not show him and chapter 816 names only
        // the Kozuki family (#986).
        {
          episode: 768,
          chapter: 817,
          factions: ['kozuki-family'],
          value: {
            it: 'Kozuki Momonosuke, erede di Wano',
            en: 'Kozuki Momonosuke, heir of Wano',
          },
        },
        ...allied(
          {
            episode: 772,
            chapter: 820,
            factions: ['kozuki-family'],
            value: {
              it: 'Kozuki Momonosuke, erede di Wano',
              en: 'Kozuki Momonosuke, heir of Wano',
            },
          },
          // He tells Wano that he is its shogun: ch 1051 / ep 1078.
          {
            episode: 1078,
            chapter: 1051,
            factions: ['kozuki-family'],
            value: {
              it: 'Kozuki Momonosuke, shogun di Wano',
              en: 'Kozuki Momonosuke, shogun of Wano',
            },
          },
        ),
      ],
      origin: [{ episode: 620, value: WANO }],
      devilFruit: [{ episode: 611, value: ['artificial-dragon-dragon-fruit'] }],
    },
    'baby-5': {
      relationships: dressrosaRelationships['baby-5'],
      role: [
        {
          episode: 608,
          chapter: 682,
          value: {
            it: 'Sottoposta di Do Flamingo',
            en: 'Doflamingo’s subordinate',
          },
        },
        // Sai agrees to marry her and she stops fighting him in chapter 771,
        // episode 710 ("The Battle of Love").
        {
          episode: 710,
          chapter: 771,
          value: { it: 'Al fianco di Sai', en: 'At Sai’s side' },
        },
      ],
      log: {
        it: 'Piomba davanti a Do Flamingo con il braccio trasformato in un cannone e giura che questa volta non lo perdonerà. Le sparano, si rialza e lo attacca con un’ascia, e lui la schiva senza interrompere la telefonata. La chiama una testa calda e la manda sull’isola per i suoi affari.',
        en: 'She bursts in on Doflamingo with her arm turned into a cannon and swears she will not forgive him this time. She is shot down, gets up again and swings an axe at him, and he dodges without breaking off his phone call. He calls her hot-blooded and sends her to the island on his business.',
      },
      status: [{ episode: 608, value: 'alive' }],
      affiliation: [
        {
          episode: 618,
          chapter: 692,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, assassina e domestica',
            en: 'Donquixote Pirates, assassin and servant',
          },
        },
        // Sai says he will marry her in ch 771 / ep 710, as her role. She is not
        // in his fleet yet.
        {
          episode: 710,
          chapter: 771,
          factions: ['independent'],
          value: { it: 'Fidanzata di Sai', en: 'Sai’s fiancée' },
        },
        // Her page dates her in the Happo Navy from here.
        {
          episode: 745,
          chapter: 800,
          factions: ['happo-navy', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Naviglio degli Otto Tesori, fidanzata di Sai',
            en: 'Happo Navy, Sai’s fiancée',
          }),
        },
        // The wedding is on the cover of chapter 881, which the anime does not
        // adapt; its episode only orders the step.
        {
          episode: 853,
          chapter: 881,
          source: 'chapter',
          factions: ['happo-navy', 'chinjao-family', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Naviglio degli Otto Tesori; famiglia Chinjao, moglie di Sai',
            en: 'Happo Navy; Chinjao family, Sai’s wife',
          }),
        },
      ],
      devilFruit: [{ episode: 620, chapter: 692, value: ['arms-arms-fruit'] }],
    },
    'buffalo': {
      relationships: dressrosaRelationships.buffalo,
      role: untilCrewEnds(
        { episode: 618, chapter: 692 },
        {
          it: 'Combattente dei Pirati di Donquijote',
          en: 'Donquixote Pirates combatant',
        },
        {
          it: 'Ex combattente dei Pirati di Donquijote',
          en: 'Former Donquixote Pirates combatant',
        },
      ),
      log: {
        it: 'Porta in volo Baby 5 fino all’isola girando su sé stesso come un’elica, e chiude quasi ogni frase con lo stesso intercalare. Le dice che deve imparare a dire di no, e un attimo dopo le chiede dei soldi in prestito. Girando solleva un vento abbastanza forte da spazzare via parte del gas sull’isola.',
        en: 'He flies Baby 5 to the island by spinning like a propeller, and ends almost every sentence with the same verbal tic. He tells her she has to learn to say no, then asks to borrow money from her in the same breath. His spinning raises a wind strong enough to blow back the gas over the island.',
      },
      status: [
        { episode: 618, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Buffalo among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 618,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, combattente',
            en: 'Donquixote Pirates, combatant',
          },
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo dei Pirati di Donquijote, in arresto',
            en: 'Once of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [{ episode: 618, value: ['spin-spin-fruit'] }],
    },
    'rebecca': {
      relationships: dressrosaRelationships.rebecca,
      chronicle: dressrosaChronicles.rebecca,
      role: [
        {
          episode: 634,
          chapter: 706,
          value: { it: 'Gladiatrice del colosseo', en: 'Colosseum gladiator' },
        },
        // As her affiliation.
        {
          episode: 740,
          chapter: 796,
          value: {
            it: 'Principessa di Dressrosa',
            en: 'Princess of Dressrosa',
          },
        },
        {
          episode: 742,
          chapter: 797,
          value: { it: 'Figlia di Kyros', en: 'Kyros’ daughter' },
        },
      ],
      log: {
        it: 'Nel colosseo non ha mai perso un incontro, e altri due combattenti la prendono in giro dicendo che tutti aspettano di vederla battuta. Ringrazia il nuovo arrivato che ha messo al tappeto Spartan, un gladiatore che l’ha tormentata per anni, e gli racconta della statua di un campione che nel paese nessuno ricorda. Questo torneo sarà il suo ultimo, dice: vuole vincere il Frutto Foco Foco e uccidere Do Flamingo.',
        en: 'She has never lost a match in the colosseum, and two other fighters tease her that everyone is waiting to see her beaten. She thanks the newcomer who knocked out Spartan, a gladiator who bullied her for years, and tells him about the statue of a champion nobody in the country remembers. This tournament will be her last, she says: she means to win the Flame-Flame Fruit and kill Doflamingo.',
      },
      status: [
        { episode: 634, chapter: 706, value: 'alive' },
        // A convict gladiator, locked in the colosseum, in chapter 720
        // (episode 650); free once the ring falls into the port in chapter 744
        // (episode 679) (#2135).
        { episode: 650, chapter: 720, value: 'imprisoned' },
        { episode: 679, chapter: 744, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 634,
          chapter: 706,
          value: {
            it: 'Gladiatrice del colosseo di Dressrosa',
            en: 'Colosseum gladiator of Dressrosa',
          },
        },
        // Her grandfather says who he is in the dungeon.
        {
          episode: 658,
          chapter: 726,
          factions: ['riku-family'],
          value: {
            it: 'Gladiatrice del colosseo; famiglia Riku, nipote del re deposto',
            en: 'Colosseum gladiator; Riku family, granddaughter of the deposed king',
          },
        },
        // Ch 796 / ep 740, where the Riku family is restored.
        {
          episode: 740,
          chapter: 796,
          factions: ['riku-family', 'dressrosa-kingdom'],
          value: {
            it: 'Famiglia reale Riku, principessa',
            en: 'Riku royal family, princess',
          },
        },
        // She leaves the palace to live with Kyros.
        {
          episode: 742,
          chapter: 797,
          factions: ['riku-family'],
          value: { it: 'Famiglia reale Riku', en: 'Riku royal family' },
        },
      ],
      origin: [
        { episode: 651, chapter: 721, place: 'dressrosa', value: DRESSROSA },
      ],
      epithet: [
        {
          episode: 634,
          chapter: 706,
          value: { it: 'La Donna Invitta', en: 'the Undefeated Woman' },
        },
        {
          episode: 651,
          chapter: 721,
          value: {
            it: 'La Donna Invitta; La Principessa Fantasma',
            en: 'the Undefeated Woman; the Phantom Princess',
          },
        },
      ],
    },
    'issho': {
      relationships: dressrosaRelationships.issho,
      chronicle: dressrosaChronicles.issho,
      role: { it: 'Ammiraglio della Marina', en: 'Marine admiral' },
      log: {
        it: 'Al tavolo della roulette i croupier continuano a dire nero e lui continua a perdere, perché non può vedere la ruota. Quando i loro uomini gli si rivoltano contro chiede a un ragazzo di spostarsi, li schiaccia sotto un peso che lascia un buco nel pavimento, dice che certe brutture è meglio non vederle e si offre di pagare i danni. Più tardi un aiutante gli porge il mantello, e lui chiede navi e medici e vuole contare prima le persone da proteggere che i nemici.',
        en: 'At the roulette table the croupiers keep calling black and he keeps losing, because he cannot see the wheel. When their men turn on him he asks a young man to step aside, crushes them under a weight that leaves a hole in the floor, says some ugly things are better unseen and offers to pay for the repairs. Later an aide hands him his coat, and he asks for ships and medics and wants to count the people he has to protect before the enemy.',
      },
      status: [{ episode: 634, chapter: 706, value: 'alive' }],
      // Chapter 705 shows him put on his admiral's coat as Fujitora, before
      // his record's chapter: both steps sit at the record pair (#2135).
      affiliation: [
        {
          episode: 634,
          chapter: 706,
          factions: ['marines'],
          value: { it: 'Marina, ammiraglio', en: 'Marines, admiral' },
        },
      ],
      epithet: [
        {
          episode: 634,
          chapter: 706,
          value: { it: 'Fujitora', en: 'Fujitora' },
        },
      ],
      devilFruit: [{ episode: 634, value: ['press-press-fruit'] }],
    },
    'bartolomeo': {
      relationships: dressrosaRelationships.bartolomeo,
      chronicle: dressrosaChronicles.bartolomeo,
      role: { it: 'Capitano pirata', en: 'Pirate captain' },
      log: {
        it: 'Nel colosseo un viceammiraglio sotto copertura mette fuori combattimento Gambia, uno dei suoi uomini, e Bartolomeo lo stende a sua volta. Quando entra nel ring per il blocco B, l’annunciatore racconta che ha infilzato dei pirati e ha diffuso il video, che ha attaccato dei civili innocenti e che è primo nella classifica dei pirati che la gente vorrebbe veder sparire. Lui alza le braccia e manda tutti all’inferno.',
        en: 'In the colosseum a vice admiral undercover takes out Gambia, one of his men, and Bartolomeo floors the vice admiral in return. As he walks into the ring for Block B, the announcer tells how he skewered pirates and broadcast it, attacked innocent civilians and came first in a ranking of the pirates people most want gone. He raises his arms and tells everyone to go to hell.',
      },
      status: [{ episode: 635, chapter: 706, value: 'alive' }],
      affiliation: [
        {
          episode: 636,
          chapter: 706,
          factions: ['barto-club'],
          value: {
            it: 'Pirati Barto Club, capitano',
            en: 'Barto Club, captain',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['barto-club', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Pirati Barto Club, capitano',
            en: 'Barto Club, captain',
          }),
        },
      ],
      origin: [
        {
          episode: 650,
          chapter: 720,
          value: { it: 'East Blue', en: 'East Blue' },
        },
      ],
      epithet: [
        {
          episode: 636,
          chapter: 706,
          value: { it: 'Il Cannibale', en: 'the Cannibal' },
        },
      ],
      // His caption names the fruit as he wins Block B (chapter 709, page 16).
      devilFruit: [
        { episode: 638, chapter: 709, value: ['barrier-barrier-fruit'] },
      ],
      bounty: [{ episode: 636, chapter: 706, value: 150_000_000 }],
    },
    'riku-doldo-iii': {
      relationships: dressrosaRelationships['riku-doldo-iii'],
      chronicle: dressrosaChronicles['riku-doldo-iii'],
      role: [
        {
          episode: 659,
          chapter: 727,
          value: { it: 'Ex re di Dressrosa', en: 'Former king of Dressrosa' },
        },
        // Gatz announces his return to the throne in chapter 796, episode 740.
        {
          episode: 740,
          chapter: 796,
          value: { it: 'Re di Dressrosa', en: 'King of Dressrosa' },
        },
      ],
      log: {
        it: 'Regnava su un’isola tranquilla finché una notte il suo stesso esercito ha attaccato la sua gente e lui è stato costretto a lasciare il trono. Da allora in città nessuno pronuncia il suo nome senza sputare. Si iscrive al torneo del colosseo come un gladiatore qualunque, con la barba lunga e il nome di Ricky, e sugli spalti non lo riconosce nessuno.',
        en: 'He ruled a quiet island until the night his own army turned on his own people and he was made to give up the throne. Since then nobody in the city says his name without spitting. He enters the colosseum tournament like any other gladiator, long-bearded and calling himself Ricky, and nobody in the stands knows him.',
      },
      // He takes his helmet off in the scrap heap under the colosseum in
      // chapter 726, and episode 659 adapts chapter 727, the night his army
      // turned on his people. Every entry below opens at that pair.
      status: [
        { episode: 659, chapter: 727, value: 'captured' },
        // Episode 679 adapts chapter 744, where Kyros takes the chains off him
        // in the palace.
        { episode: 679, chapter: 744, value: 'alive' },
        // The townspeople tie him up on the old palace plateau in chapter 758
        // (episode 697) and release him in chapter 760 (episode 699) (#2135).
        { episode: 697, chapter: 758, value: 'captured' },
        { episode: 699, chapter: 760, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 659,
          chapter: 727,
          factions: ['riku-family'],
          value: {
            it: 'Famiglia reale Riku; ex re di Dressrosa, deposto',
            en: 'Riku royal family; former king of Dressrosa, deposed',
          },
        },
        // Ch 796 / ep 740: Doldo's return to the throne.
        {
          episode: 740,
          chapter: 796,
          factions: ['riku-family', 'dressrosa-kingdom'],
          value: {
            it: 'Famiglia reale Riku; re di Dressrosa, restaurato',
            en: 'Riku royal family; king of Dressrosa, restored',
          },
        },
      ],
      origin: [
        { episode: 659, chapter: 727, place: 'dressrosa', value: DRESSROSA },
      ],
      epithet: [
        { episode: 659, chapter: 727, value: { it: 'Ricky', en: 'Ricky' } },
      ],
    },
    'trebol': {
      relationships: dressrosaRelationships.trebol,
      chronicle: dressrosaChronicles.trebol,
      role: donquixoteOfficer(629, 700),
      log: {
        it: 'Baby 5 lo trova in cima a una torre, a ridere del panico di sotto, e deve ricordargli di non starle addosso. Lui le chiede del suo ultimo fidanzato, le propone di sposarlo, poi dice che scherzava. Cola giù dal soffitto per portare al suo capo la scatola che gli ha chiesto, e anche Do Flamingo deve dirgli di stare a distanza.',
        en: 'Baby 5 finds him at the top of a tower, laughing at the panic below, and has to remind him about personal space. He asks about her latest fiancé, proposes to her, then says he is joking. He drips down from the ceiling to bring his boss the box he asked for, and Doflamingo too has to tell him to keep his distance.',
      },
      status: [
        { episode: 629, chapter: 700, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Trebol among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 629,
          chapter: 700,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 652,
          chapter: 722,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, ufficiale supremo',
            en: 'Donquixote Pirates, elite officer',
          },
        },
        // The crew ends with the arrests: ch 793 / ep 736 (#2008).
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
            en: 'Once an elite officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      // His caption names the fruit (chapter 737, page 16).
      devilFruit: [
        { episode: 669, chapter: 737, value: ['stick-stick-fruit'] },
      ],
    },
    'cavendish': {
      relationships: dressrosaRelationships.cavendish,
      chronicle: dressrosaChronicles.cavendish,
      role: {
        it: 'Pirata iscritto al torneo del colosseo',
        en: 'Pirate in the colosseum tournament',
      },
      log: {
        it: 'È nella sala d’attesa del colosseo delle corride, tra i combattenti iscritti al torneo per il Frutto Foco Foco. Lucy cerca un’armatura da indossare, e quella che ha scelto pesa troppo. Cavendish gli si avvicina e lo avverte che c’è un limite di peso per l’equipaggiamento.',
        en: 'He is in the waiting room of the Corrida Colosseum, among the fighters entered in the tournament for the Flame-Flame Fruit. Lucy is looking for armour to wear, and what he has picked is too heavy. Cavendish comes up to him and warns him that there is a weight limit on gear.',
      },
      status: [
        { episode: 634, chapter: 704, value: 'alive' },
        // Episode 669 adapts chapter 737, where Sugar turns him into a toy
        // bound by contract and he is put to work in the underground port.
        { episode: 669, chapter: 737, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 634,
          chapter: 704,
          factions: ['beautiful-pirates'],
          value: {
            it: 'Pirati Splendidi, capitano',
            en: 'Beautiful Pirates, captain',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['beautiful-pirates', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Pirati Splendidi, capitano',
            en: 'Beautiful Pirates, captain',
          }),
        },
      ],
      epithet: [
        {
          episode: 634,
          chapter: 704,
          value: {
            it: 'Il Principe Pirata; Cavallo Bianco',
            en: 'the Pirate Prince; White Horse',
          },
        },
      ],
      bounty: [{ episode: 634, chapter: 704, value: 280_000_000 }],
    },
    'sai': {
      relationships: dressrosaRelationships.sai,
      role: [
        {
          episode: 633,
          chapter: 708,
          value: {
            it: 'Giovane della famiglia Chinjao',
            en: 'Young man of the Chinjao family',
          },
        },
        // Gatz introduces him as the thirteenth leader in chapter 715, episode
        // 645.
        {
          episode: 645,
          chapter: 715,
          value: {
            it: 'Tredicesimo capo del Naviglio degli Otto Tesori',
            en: 'Thirteenth leader of the Happo Navy',
          },
        },
      ],
      log: {
        it: 'Arriva al colosseo con il fratello Boo e con Don Chinjao, con un mantello scuro dal grande colletto bianco a gorgiera. Quando un addetto vuole squalificare Lucy, gli dice che la rissa l’ha cominciata Spartan e che è lui quello da cacciare. Poi Lucy lo ringrazia e lui si infuria, finché Boo non lo trascina via scusandosi: si scalda facilmente.',
        en: 'He comes to the colosseum with his brother Boo and Don Chinjao, in a dark cape with a great white ruff. When a member of the staff moves to disqualify Lucy, he says Spartan started the fight and is the one to throw out. Then Lucy thanks him and he flies into a rage, until Boo drags him off with an apology: he gets worked up easily.',
      },
      status: [
        { episode: 633, value: 'alive' },
        // Episode 657 adapts chapter 725, where the table he lies on for his
        // treatment drops him into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        CHINJAO_FAMILY,
        {
          episode: 645,
          chapter: 715,
          factions: ['happo-navy', 'chinjao-family'],
          value: {
            it: 'Naviglio degli Otto Tesori, tredicesimo capo; famiglia Chinjao',
            en: 'Happo Navy, thirteenth leader; Chinjao family',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['happo-navy', 'chinjao-family', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Naviglio degli Otto Tesori, tredicesimo capo; famiglia Chinjao',
            en: 'Happo Navy, thirteenth leader; Chinjao family',
          }),
        },
      ],
      origin: [
        { episode: 633, value: { it: 'Paese dei Fiori', en: 'Kano Country' } },
      ],
    },
    'don-chinjao': {
      chronicle: dressrosaChronicles['don-chinjao'],
      relationships: dressrosaRelationships['don-chinjao'],
      role: {
        it: 'Capo della famiglia Chinjao',
        en: 'Leader of the Chinjao family',
      },
      log: {
        it: 'Arriva al colosseo con Sai e Boo della famiglia Chinjao.',
        en: 'He comes to the colosseum with Sai and Boo of the Chinjao family.',
      },
      status: [
        { episode: 633, value: 'alive' },
        // Episode 657 adapts chapter 725: the tournament's losers, Chinjao
        // among them, are dropped into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        CHINJAO_FAMILY,
        // He led the Happo Navy before it is ever named, so he is in the family
        // alone.
        {
          episode: 645,
          chapter: 715,
          factions: ['chinjao-family'],
          formerFactions: ['happo-navy'],
          value: {
            it: 'Famiglia Chinjao, capo; dodicesimo capo del Naviglio degli Otto Tesori, in pensione',
            en: 'Chinjao family, head; retired twelfth leader of the Happo Navy',
          },
        },
      ],
      origin: [
        { episode: 633, value: { it: 'Paese dei Fiori', en: 'Kano Country' } },
      ],
      // The epithet is told in chapter 717, which 647 adapts (#277).
      epithet: [
        {
          episode: 647,
          chapter: 717,
          value: { it: 'La Trivella', en: 'the Drill' },
        },
      ],
      bounty: [{ episode: 645, value: 500_000_000 }],
    },
    'ideo': {
      relationships: dressrosaRelationships.ideo,
      role: { it: 'Combattente del colosseo', en: 'Colosseum fighter' },
      log: {
        it: 'Gats lo nomina fra i combattenti da tenere d’occhio nel blocco C: è stato due volte campione del Torneo Centrale di Lotta del Nuovo Mondo.',
        en: 'Gatz names him among the fighters to watch in Block C: he has twice been champion of the New World Central Fighting Tournament.',
      },
      status: [
        { episode: 639, value: 'alive' },
        // Episode 658 adapts chapter 726, where Ideo is shown in the
        // dungeon under the colosseum with the tournament's other losers.
        { episode: 658, chapter: 726, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        ...gymAlliance({
          it: 'Pirati di Ideo, capitano',
          en: 'Ideo Pirates, captain',
        }),
      ],
      epithet: [
        // The title of episode 645 says it, in the match of chapter 715.
        {
          episode: 645,
          chapter: 715,
          value: { it: 'Cannone Distruttore', en: 'Destruction Cannon' },
        },
      ],
    },
    'blue-gilly': {
      relationships: dressrosaRelationships['blue-gilly'],
      role: { it: 'Combattente del colosseo', en: 'Colosseum fighter' },
      log: {
        it: 'Partecipa al torneo del colosseo delle corride per il Frutto Foco Foco. Combatte nel Blocco B, dove trova tra gli avversari il re di Prodence, Bartolomeo e Bellamy.',
        en: 'He takes part in the tournament of the Corrida Colosseum for the Flame-Flame Fruit. He fights in Block B, where his opponents include the king of Prodence, Bartolomeo and Bellamy.',
      },
      status: [
        { episode: 636, chapter: 708, value: 'alive' },
        // Episode 657 adapts chapter 725: the tournament's losers, Blue Gilly
        // among them, are dropped into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 636,
          chapter: 708,
          value: { it: 'Combattente del colosseo', en: 'Colosseum fighter' },
        },
        {
          episode: 690,
          chapter: 755,
          value: {
            it: 'Combattente della Tribù dalle Gambe Lunghe',
            en: 'Longleg Tribe fighter',
          },
        },
        ...gymAlliance({ it: 'Pirati di Ideo', en: 'Ideo Pirates' }),
      ],
      origin: [
        {
          episode: 690,
          value: {
            it: 'Terre della Tribù dalle Gambe Lunghe',
            en: 'Longleg Tribe lands',
          },
        },
      ],
    },
    'elizabello-ii': {
      relationships: dressrosaRelationships['elizabello-ii'],
      role: { it: 'Re di Prodence', en: 'King of Prodence' },
      log: {
        it: 'Regna su Prodence e si iscrive al torneo come un gladiatore qualunque, con la corona in testa. È venuto con Dagama, il suo stratega, a vincere il Frutto Foco Foco per il suo regno. Nella sala d’attesa Dagama è accusato di stringere alleanze nel suo blocco, e risponde che lì dentro tramano tutti qualcosa.',
        en: 'He rules Prodence and enters the tournament like any other gladiator, crown and all. He has come with Dagama, his tactician, to win the Flame-Flame Fruit for his kingdom. In the waiting room Dagama is accused of forming alliances in his block, and answers that everyone there is plotting something.',
      },
      status: [
        { episode: 633, value: 'alive' },
        // Episode 657 adapts chapter 725: the tournament's losers, Elizabello
        // among them, are dropped into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 633,
          chapter: 708,
          factions: ['prodence-kingdom'],
          value: { it: 'Re di Prodence', en: 'King of Prodence' },
        },
      ],
      origin: [
        {
          episode: 633,
          value: { it: 'Regno di Prodence', en: 'Prodence Kingdom' },
        },
      ],
      epithet: [
        {
          // Announced with the Block B fighters, not in his first scene.
          episode: 636,
          chapter: 708,
          value: { it: 'Il Re Combattente', en: 'the Fighting King' },
        },
      ],
    },
    'hajrudin': {
      relationships: dressrosaRelationships.hajrudin,
      role: [
        {
          episode: 639,
          chapter: 714,
          value: { it: 'Mercenario gigante', en: 'Giant mercenary' },
        },
        // Captain of a ship of the Grand Fleet in chapter 800, episode 745.
        {
          episode: 745,
          chapter: 800,
          value: {
            it: 'Capitano di una nave della Grande Flotta di Cappello di Paglia',
            en: 'Captain of a ship of the Straw Hat Grand Fleet',
          },
        },
        // As his affiliation: the cover, then the anime.
        {
          episode: 867,
          chapter: 896,
          source: 'chapter',
          value: {
            it: 'Capitano dei Nuovi Pirati Giganti Guerrieri',
            en: 'Captain of the New Giant Warrior Pirates',
          },
        },
        {
          episode: 1159,
          chapter: 1129,
          source: 'episode',
          value: {
            it: 'Capitano dei Nuovi Pirati Giganti Guerrieri',
            en: 'Captain of the New Giant Warrior Pirates',
          },
        },
      ],
      log: {
        it: 'Viene da Erbaf, il celebre paese dei giganti. Al Colosseo Corrida l’annunciatore lo presenta tra i combattenti del blocco C come il più temibile dei mercenari pirati.',
        en: 'He comes from Elbaph, the famous country of the giants. At the Corrida Colosseum the announcer presents him among the fighters of Block C as the most formidable pirate mercenary of all.',
      },
      status: [
        { episode: 639, value: 'alive' },
        // Episode 657 adapts chapter 725: the tournament's losers, Hajrudin
        // among them, are dropped into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 639,
          chapter: 714,
          value: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
        },
        // He tells Luffy so on the ship. Neither medium gives the
        // crew's new name yet.
        {
          episode: 744,
          chapter: 799,
          value: {
            it: 'Vuole rifondare i Pirati Giganti Guerrieri con altri quattro giganti',
            en: 'Means to re-form the Giant Warrior Pirates with four other giants',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['straw-hat-grand-fleet'],
          value: {
            it: 'Grande Flotta di Cappello di Paglia, con altri quattro giganti',
            en: 'Straw Hat Grand Fleet, with four other giants',
          },
        },
        // Mohji tells Buggy that he has left, ch 803 / ep 752.
        {
          episode: 752,
          chapter: 803,
          factions: ['straw-hat-grand-fleet'],
          formerFactions: ['buggys-delivery'],
          value: {
            it: 'Grande Flotta di Cappello di Paglia, con altri quattro giganti; un tempo mercenario della Bagy’s Delivery',
            en: 'Straw Hat Grand Fleet, with four other giants; once a mercenary of Buggy’s Delivery',
          },
        },
        // The cover of chapter 896 prints the name. The anime does not adapt it;
        // its episode only orders the step.
        {
          episode: 867,
          chapter: 896,
          source: 'chapter',
          factions: ['new-giant-warrior-pirates', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Nuovi Pirati Giganti Guerrieri, capitano',
            en: 'New Giant Warrior Pirates, captain',
          }),
        },
        // The anime names the crew, and him as its captain, when Road is
        // unmasked.
        {
          episode: 1159,
          chapter: 1129,
          source: 'episode',
          factions: ['new-giant-warrior-pirates', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Nuovi Pirati Giganti Guerrieri, capitano',
            en: 'New Giant Warrior Pirates, captain',
          }),
        },
        // Learned on Elbaph, where the crew hears whose son he is.
        {
          episode: 1160,
          chapter: 1130,
          factions: [
            'new-giant-warrior-pirates',
            'straw-hat-grand-fleet',
            'elbaph-royal-family',
          ],
          value: {
            it: 'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia; figlio del re di Erbaf',
            en: 'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet; son of the King of Elbaph',
          },
        },
        // Road tells of his mother before the king’s portrait.
        {
          episode: 1167,
          chapter: 1137,
          factions: [
            'new-giant-warrior-pirates',
            'straw-hat-grand-fleet',
            'elbaph-royal-family',
          ],
          value: {
            it: 'Nuovi Pirati Giganti Guerrieri, capitano; Grande Flotta di Cappello di Paglia; figlio del re di Erbaf e di una donna che non era la regina',
            en: 'New Giant Warrior Pirates, captain; Straw Hat Grand Fleet; son of the King of Elbaph and of a woman who was not the queen',
          },
        },
      ],
      // Gatz calls him a warrior of Elbaph at 639 (chapter 710's pages) and in
      // chapter 714, which 644 adapts. The pin is that true pair: 639 with
      // 714 would hold chapters 712 and 713 below an episode they reach.
      origin: [
        {
          episode: 644,
          chapter: 714,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
    },
    'bastille': {
      relationships: dressrosaRelationships.bastille,
      chronicle: dressrosaChronicles.bastille,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'Aspetta fuori dal Colosseo Corrida con una folla di marine, pronto ad arrestare i criminali man mano che escono, ma centinaia di combattenti hanno perso nei blocchi A e B e nessuno è uscito. È furioso con il viceammiraglio Maynard, che si è infiltrato fra i combattenti di testa sua e da allora non si è più fatto sentire, e comincia a sospettare che dentro stia succedendo qualcosa.',
        en: 'He waits outside the Corrida Colosseum with a crowd of Marines, ready to arrest the criminals as they come out, but hundreds of fighters have lost in Blocks A and B and not one has left. He is angry with Vice Admiral Maynard, who went undercover as a fighter on his own and has not been heard from since, and he begins to suspect that something is going on inside.',
      },
      status: [{ episode: 647, value: 'alive' }],
      affiliation: [
        {
          episode: 647,
          chapter: 717,
          factions: ['marines'],
          value: { it: 'Marina, viceammiraglio', en: 'Marines, vice admiral' },
        },
      ],
      // The epithet is told in chapter 717, which 647 adapts (#277).
      epithet: [
        {
          episode: 647,
          chapter: 717,
          value: { it: 'Tagliasqualo', en: 'Shark Cutter' },
        },
      ],
    },
    'maynard': {
      relationships: dressrosaRelationships.maynard,
      chronicle: dressrosaChronicles.maynard,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'Ha la fama di non perdere mai di vista una preda. Si mescola ai gladiatori e studia i favoriti del torneo uno per uno. Ne riferisce i nomi ai colleghi con un lumacofono, e quando un pirata lo sorprende lo mette fuori combattimento.',
        en: 'He has a name for never losing sight of his quarry. He mixes with the gladiators and studies the tournament favourites one by one. He reports their names to his colleagues over a transponder snail, and when a pirate catches him at it he knocks him out.',
      },
      status: [{ episode: 634, value: 'alive' }],
      affiliation: [
        // Chapter 705 and episode 634 name him a vice admiral undercover
        // among the fighters, before his record's chapter: the step sits at
        // the record pair (#2135). It was a step of its own at 647.
        {
          episode: 634,
          chapter: 708,
          factions: ['marines'],
          value: {
            it: 'Marina, viceammiraglio, sotto copertura nel colosseo',
            en: 'Marines, vice admiral, undercover in the colosseum',
          },
        },
      ],
      epithet: [
        { episode: 634, value: { it: 'Il Cacciatore', en: 'the Pursuer' } },
      ],
    },
    'hack': {
      relationships: dressrosaRelationships.hack,
      role: {
        it: 'Maestro di karate degli uomini-pesce',
        en: 'Fish-man karate master',
      },
      log: {
        it: 'Quando l’annunciatore presenta i combattenti del blocco B, lo chiama maestro di karate degli uomini-pesce ed esperto di jujitsu degli uomini-pesce.',
        en: 'When the announcer introduces the fighters of Block B, he calls him a master of fish-man karate and a martial artist of fish-man jujutsu.',
      },
      status: [
        { episode: 636, chapter: 708, value: 'alive' },
        // Episode 657 adapts chapter 725: the tournament's losers, Hack
        // among them, are dropped into a dungeon under the colosseum.
        { episode: 657, chapter: 725, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 636,
          chapter: 708,
          value: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
        },
        // Sabo presents himself, Koala and Hack to Rebecca.
        {
          episode: 679,
          chapter: 744,
          factions: ['revolutionary-army'],
          value: {
            it: 'Gladiatore del colosseo; Armata Rivoluzionaria',
            en: 'Colosseum gladiator; Revolutionary Army',
          },
        },
      ],
    },
    'violet': {
      relationships: dressrosaRelationships.violet,
      chronicle: dressrosaChronicles.violet,
      role: [
        {
          episode: 640,
          chapter: 712,
          value: { it: 'Ballerina e informatrice', en: 'Dancer and informant' },
        },
        // Told as Princess Viola in chapter 728, episode 660.
        {
          episode: 660,
          chapter: 728,
          value: {
            it: 'Principessa di Dressrosa',
            en: 'Princess of Dressrosa',
          },
        },
        {
          episode: 742,
          chapter: 797,
          value: {
            it: 'Principessa ereditaria di Dressrosa',
            en: 'Crown princess of Dressrosa',
          },
        },
      ],
      log: {
        it: 'Balla per la famiglia che comanda l’isola e riferisce tutto quello che i suoi occhi trovano. Con lo sguardo entra anche nei pensieri di chi ha davanti e ne legge le intenzioni. Obbedisce senza discutere, ma c’è qualcosa nel modo in cui parla del re che non somiglia alla fedeltà.',
        en: 'She dances for the family that runs the island and reports whatever her eyes find. Her gaze goes into the thoughts of the person in front of her and reads what they mean to do. She obeys without argument, though something in the way she speaks of the king does not sound like loyalty.',
      },
      status: [
        { episode: 640, value: 'alive' },
        // Doflamingo binds her in strings in chapter 789 (episode 731), and
        // Law swaps her out of them in the same chapter (episode 732), as
        // owner ruling #1554 files a hold in a fight (#2135).
        { episode: 731, chapter: 789, value: 'captured' },
        { episode: 732, chapter: 789, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 640,
          chapter: 712,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, Violet',
            en: 'Donquixote Pirates, Violet',
          },
        },
        // "Princess Viola" in ch 728 / ep 660, as her role.
        {
          episode: 660,
          chapter: 728,
          factions: ['riku-family'],
          value: {
            it: 'Famiglia reale Riku, principessa',
            en: 'Riku royal family, princess',
          },
        },
        // Her father is king again.
        {
          episode: 740,
          chapter: 796,
          factions: ['riku-family', 'dressrosa-kingdom'],
          value: {
            it: 'Famiglia reale Riku, principessa',
            en: 'Riku royal family, princess',
          },
        },
        {
          episode: 742,
          chapter: 797,
          factions: ['riku-family', 'dressrosa-kingdom'],
          value: {
            it: 'Famiglia reale Riku, principessa ereditaria',
            en: 'Riku royal family, crown princess',
          },
        },
      ],
      // Violet is revealed as Riku's daughter in ch 728, ep 660; before that,
      // Dressrosa as her origin is the secret.
      origin: [
        { episode: 660, chapter: 728, place: 'dressrosa', value: DRESSROSA },
      ],
      epithet: [
        { episode: 660, chapter: 728, value: { it: 'Viola', en: 'Viola' } },
      ],
      devilFruit: [{ episode: 640, value: ['glare-glare-fruit'] }],
    },
    'sugar': {
      relationships: dressrosaRelationships.sugar,
      chronicle: dressrosaChronicles.sugar,
      role: donquixoteOfficer(663, 731),
      log: {
        it: 'Siede accanto a Do Flamingo fuori dal palazzo e mangia acini d’uva dalle dita mentre Baby 5 lo attacca. Quando lui lascia il palazzo, va a cercarlo e dice a Lao G che la sua stanza è vuota e la finestra spalancata.',
        en: 'She sits beside Doflamingo outside the palace and eats grapes off her fingers while Baby 5 attacks him. When he leaves the palace, she goes looking for him and tells Lao G that his room is empty and the window wide open.',
      },
      status: [
        { episode: 663, chapter: 731, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Sugar among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 663,
          chapter: 731,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: TREBOL_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [
        { episode: 663, chapter: 731, value: ['hobby-hobby-fruit'] },
      ],
    },
    'diamante': {
      relationships: dressrosaRelationships.diamante,
      chronicle: dressrosaChronicles.diamante,
      role: donquixoteOfficer(632, 702),
      log: {
        it: 'Do Flamingo gli lascia in custodia il frutto del diavolo che è il premio del torneo del colosseo. Quando il torneo va in onda, l’annunciatore lo presenta per ultimo, dopo altri quattro membri della famiglia, come l’eroe del colosseo.',
        en: 'Doflamingo leaves in his keeping the devil fruit that is the prize of the colosseum tournament. When the tournament is broadcast, the announcer presents him last, after four other members of the family, as the hero of the colosseum.',
      },
      status: [
        { episode: 632, chapter: 702, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Diamante among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 632,
          chapter: 702,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote; eroe del colosseo',
            en: 'Donquixote Pirates; colosseum hero',
          },
        },
        {
          episode: 652,
          chapter: 722,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, ufficiale supremo; eroe del colosseo',
            en: 'Donquixote Pirates, elite officer; colosseum hero',
          },
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
            en: 'Once an elite officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      epithet: [
        {
          episode: 632,
          chapter: 702,
          value: { it: 'Eroe del Colosseo', en: 'Hero of the Colosseum' },
        },
      ],
      devilFruit: [
        { episode: 668, chapter: 736, value: ['ripple-ripple-fruit'] },
      ],
    },
    'pica': {
      relationships: dressrosaRelationships.pica,
      chronicle: dressrosaChronicles.pica,
      role: donquixoteOfficer(652, 722),
      log: {
        it: 'Siede a palazzo con Diamante e Trebol mentre Do Flamingo affida a Diamante il premio del colosseo. I seggi dei membri più vicini della famiglia sono segnati con i semi delle carte, e il suo è quello di picche. Resta nell’ombra e non dice niente.',
        en: 'He sits in the palace with Diamante and Trebol while Doflamingo leaves the colosseum’s prize with Diamante. The seats of the family’s closest members are marked with card suits, and his is the spade. He stays in shadow and says nothing.',
      },
      status: [
        { episode: 652, chapter: 722, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Pica among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 652,
          chapter: 722,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, ufficiale supremo',
            en: 'Donquixote Pirates, elite officer',
          },
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale supremo dei Pirati di Donquijote, in arresto',
            en: 'Once an elite officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [
        { episode: 669, chapter: 737, value: ['stone-stone-fruit'] },
      ],
    },
    'senor-pink': {
      relationships: dressrosaRelationships['senor-pink'],
      role: untilCrewEnds(
        { episode: 635, chapter: 711 },
        {
          it: 'Gangster della famiglia Donquijote',
          en: 'Gangster of the Donquixote family',
        },
        {
          it: 'Ex gangster della famiglia Donquijote',
          en: 'Former gangster of the Donquixote family',
        },
      ),
      log: {
        it: 'Porta una cuffietta rosa, occhiali da aviatore, una sciarpa a pois e un bavaglino, con il ciuccio in bocca. Quando il colosseo trasmette il torneo, è il primo membro della famiglia a essere presentato, prima di Diamante.',
        en: 'He wears a pink bonnet, aviator sunglasses, a polka-dot scarf and a bib, with a dummy in his mouth. When the colosseum broadcasts the tournament, he is the first member of the family it presents, before Diamante.',
      },
      status: [
        { episode: 635, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Senor Pink among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 635,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: DIAMANTE_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [{ episode: 667, chapter: 735, value: ['swim-swim-fruit'] }],
    },
    'dellinger': {
      relationships: dressrosaRelationships.dellinger,
      role: donquixoteOfficer(635, 711),
      log: {
        it: 'Quando il colosseo apre il torneo, l’annunciatore lo presenta sullo schermo come uno dei quattro membri della famiglia Donquijote che affronteranno il vincitore di ogni blocco, dopo Senor Pink e prima di Lao G. Sullo schermo porta un berretto bianco con un corno per lato.',
        en: 'When the colosseum opens the tournament, the announcer presents him on the screen as one of the four members of the Donquixote family who will face the winner of each block, after Señor Pink and before Lao G. On the screen he wears a white cap with a horn on each side.',
      },
      status: [
        { episode: 635, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Dellinger among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 635,
          chapter: 711,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: DIAMANTE_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
    },
    'lao-g': {
      relationships: dressrosaRelationships['lao-g'],
      role: donquixoteOfficer(635, 711),
      log: {
        it: 'A palazzo gioca a carte con altri della famiglia. Quando Do Flamingo non si trova, pensa alla stanza al quarto piano, poi dice che è uscito di nuovo da solo. Quando i giornali riportano che Do Flamingo ha lasciato la Flotta dei Sette, risponde che la famiglia farà ciò che decide il suo capo. Al colosseo lo schermo lo presenta tra i combattenti della famiglia nel torneo, dopo Dellinger e prima di Machvise.',
        en: 'At the palace he plays cards with others of the family. When Doflamingo cannot be found, he guesses the room on the fourth floor, then says he has gone out on his own again. When the papers report that Doflamingo has quit the Seven Warlords, he answers that the family does as the Young Master decides. At the colosseum the screen presents him among the family’s fighters in the tournament, after Dellinger and before Machvise.',
      },
      status: [
        { episode: 635, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Lao G among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 635,
          chapter: 711,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: DIAMANTE_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
    },
    'machvise': {
      relationships: dressrosaRelationships.machvise,
      role: donquixoteOfficer(635, 711),
      log: {
        it: 'È a palazzo alle spalle di Do Flamingo quando Baby 5 lo attacca, e le dice di calmarsi. Quando Do Flamingo annuncia di aver lasciato la Flotta dei Sette, dice che se la Marina viene ad attaccare vuole combattere anche lui. Al torneo del colosseo l’annunciatore lo presenta sullo schermo come uno dei quattro membri della famiglia che affronteranno il vincitore di ogni blocco.',
        en: 'He is at the palace behind Doflamingo when Baby 5 attacks him, and tells her to calm down. When Doflamingo announces he has left the Seven Warlords, he says that if the Navy comes to attack, he wants to fight too. At the colosseum tournament the announcer presents him on the screen as one of the four members of the family the winner of each block will face.',
      },
      status: [
        { episode: 635, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Machvise among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 635,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: DIAMANTE_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [{ episode: 682, chapter: 747, value: ['ton-ton-fruit'] }],
    },
    'jora': {
      relationships: dressrosaRelationships.jora,
      role: donquixoteOfficer(644, 714),
      log: {
        it: 'Gioca a carte con Lao G a palazzo. Quando Trebol chiede per scherzo a Baby 5 di sposarlo e lei si domanda se lui abbia davvero bisogno di lei, lei e Lao G le dicono di lasciar perdere.',
        en: 'She plays cards with Lao G at the palace. When Trebol proposes to Baby 5 as a joke and she wonders whether he really needs her, she and Lao G tell her to leave it alone.',
      },
      status: [
        { episode: 644, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Jora among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 644,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: TREBOL_ARMY,
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [{ episode: 648, chapter: 718, value: ['art-art-fruit'] }],
    },
    'orlumbus': {
      relationships: dressrosaRelationships.orlumbus,
      // His fleet and rank are told in chapter 733, episode 665.
      role: [
        {
          episode: 636,
          chapter: 712,
          value: { it: 'Combattente del colosseo', en: 'Colosseum fighter' },
        },
        {
          episode: 665,
          chapter: 733,
          value: {
            it: 'Ammiraglio della Grande Flotta Yonta Maria',
            en: 'Yonta Maria Grand Fleet admiral',
          },
        },
      ],
      log: {
        it: 'Si è iscritto al torneo del colosseo delle corride per vincere il Frutto Foco Foco. Nella sala d’attesa il suo nome viene fatto insieme a quelli degli altri combattenti famosi arrivati da tanti paesi. C’è chi lo chiama un esploratore fasullo.',
        en: 'He has entered the tournament of the Corrida Colosseum to win the Flame-Flame Fruit. In the waiting room his name comes up with those of the other famous fighters who have come from many countries. Some call him a phony explorer.',
      },
      status: [{ episode: 636, value: 'alive' }],
      affiliation: [
        {
          episode: 636,
          chapter: 712,
          value: { it: 'Combattente del colosseo', en: 'Colosseum fighter' },
        },
        {
          episode: 665,
          chapter: 733,
          factions: ['yonta-maria-grand-fleet'],
          value: {
            it: 'Grande Flotta Yonta Maria, ammiraglio',
            en: 'Yonta Maria Grand Fleet, admiral',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['yonta-maria-grand-fleet', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Grande Flotta Yonta Maria, ammiraglio',
            en: 'Yonta Maria Grand Fleet, admiral',
          }),
        },
      ],
      // The cover story of chapter 904, episode 885, takes him home.
      origin: [
        {
          episode: 885,
          chapter: 904,
          value: { it: 'Regno di Standing', en: 'Standing Kingdom' },
        },
      ],
    },
    'gladius': {
      relationships: dressrosaRelationships.gladius,
      role: donquixoteOfficer(653, 723),
      log: {
        it: 'Porta un lungo cappotto nero con le borchie dorate, gli occhialoni e una maschera bianca sulla metà inferiore del viso. Quando Baby 5 attacca Do Flamingo fuori dal palazzo, le spara per calmarla.',
        en: 'He wears a long black coat studded with gold, goggles and a white mask over the lower half of his face. When Baby 5 attacks Doflamingo outside the palace, he shoots her to calm her down.',
      },
      status: [
        { episode: 653, chapter: 723, value: 'alive' },
        // Episode 735 adapts chapter 792, where the Marines round up the
        // Donquixote officers, Gladius among them, in seastone.
        { episode: 735, chapter: 792, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 653,
          chapter: 723,
          factions: ['donquixote-pirates'],
          value: DONQUIXOTE_PIRATES,
        },
        {
          episode: 664,
          chapter: 732,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, ufficiale dell’Armata Pica',
            en: 'Donquixote Pirates, Pica Army officer',
          },
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
            en: 'Once an officer of the Donquixote Pirates, under arrest',
          },
        },
      ],
      devilFruit: [{ episode: 673, chapter: 740, value: ['pop-pop-fruit'] }],
    },
    'leo': {
      relationships: dressrosaRelationships.leo,
      role: { it: 'Guerriero di Tontatta', en: 'Tontatta warrior' },
      log: {
        it: 'Si nasconde nel bosco di Green Bit e chiama una squadra di marine a caccia dei Cappello di Paglia: sono buoni o cattivi? Rispondono buoni, e lui ordina di consegnare le armi. Quando rifiutano, fucili, mantelli e cappelli spariscono loro di dosso più in fretta di quanto l’occhio riesca a seguire, e una vocina dice che così imparano.',
        en: 'He hides in the Green Bit forest and calls out to a squad of Marines hunting the Straw Hats: are they good people or bad? They say good, and he tells them to hand over their weapons. When they refuse, guns, capes and hats vanish off them faster than the eye can follow, and a little voice says that will teach them.',
      },
      // At 640 he is only a voice; episode 641 adapts chapter 711, where he
      // is first seen, captioned as a Tontatta warrior.
      status: [{ episode: 641, chapter: 711, value: 'alive' }],
      affiliation: [
        {
          episode: 641,
          chapter: 711,
          factions: ['tontatta'],
          value: {
            it: 'Regno di Tontatta, guerriero',
            en: 'Tontatta Kingdom, warrior',
          },
        },
        {
          episode: 744,
          chapter: 799,
          factions: ['tontatta'],
          value: {
            it: 'Regno di Tontatta, capo del Corpo Tonta',
            en: 'Tontatta Kingdom, Tonta Corps leader',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['tontatta', 'straw-hat-grand-fleet'],
          value: {
            it: 'Regno di Tontatta; Grande Flotta di Cappello di Paglia',
            en: 'Tontatta Kingdom; Straw Hat Grand Fleet',
          },
        },
      ],
      origin: [
        {
          episode: 641,
          chapter: 711,
          place: 'green-bit',
          value: { it: 'Green Bit, Dressrosa', en: 'Green Bit, Dressrosa' },
        },
      ],
      devilFruit: [
        { episode: 641, chapter: 711, value: ['stitch-stitch-fruit'] },
      ],
    },
    'kyros': {
      relationships: dressrosaRelationships.kyros,
      chronicle: dressrosaChronicles.kyros,
      role: [
        {
          episode: 675,
          chapter: 742,
          value: {
            it: 'Soldatino di legno di Dressrosa',
            en: 'Wooden soldier of Dressrosa',
          },
        },
        // Human again when Sugar faints, chapter 743, episode 677.
        {
          episode: 677,
          chapter: 743,
          value: {
            it: 'Ex comandante dell’esercito di Dressrosa',
            en: 'Former commander of Dressrosa’s army',
          },
        },
      ],
      log: {
        it: 'Per tutti è il Soldatino, un soldatino giocattolo con una gamba sola, un pattino a rotelle e un fucile giocattolo, che guida la lotta contro il re. Il suo vero nome è Kyros: ha vinto tremila incontri nel colosseo, poi lo ha lasciato su richiesta del re per diventare capitano della guardia. Nessuno se lo ricorda, e lui combatte lo stesso per una famiglia che non sa più chi sia.',
        en: 'To everyone he is the Thunder Soldier, a one-legged toy soldier on a roller skate with a toy rifle, who leads the fight against the king. His real name is Kyros: he won three thousand bouts in the colosseum, then left it at the king’s wish to become captain of the guard. Nobody remembers him, and he fights all the same for a family that no longer knows who he is.',
      },
      status: [{ episode: 675, value: 'alive' }],
      affiliation: [
        {
          episode: 675,
          chapter: 742,
          factions: ['riku-family'],
          value: {
            it: 'Famiglia reale Riku, ex comandante dell’esercito; un tempo campione imbattuto del colosseo',
            en: 'Riku royal family, former army commander; once the colosseum’s undefeated champion',
          },
        },
      ],
      origin: [
        { episode: 675, chapter: 742, place: 'dressrosa', value: DRESSROSA },
      ],
      epithet: [
        { episode: 675, value: { it: 'Soldatino', en: 'Thunder Soldier' } },
      ],
    },
    'mansherry': {
      // Leo's intent is told at 647/717 but waits for her own 693/755 gate;
      // the rescue and hostility states first appear at 714/774. Rescuer is a
      // completed act, Hostility does not claim captivity after the rescue.
      // The wiki says "Giolla", the archive keeps `jora`/Jora. Two cards, not
      // padded to four. No romance inferred.
      relationships: [
        {
          // Rescue effort is told at 647/717; the wiki's character entry
          // opens at 693/755, so the connection waits for that later gate.
          episode: 693,
          chapter: 755,
          value: [
            {
              character: 'leo',
              type: { it: 'Tentativo di soccorso', en: 'Rescue effort' },
              summary: {
                it: 'Leo vuole liberare Mansherry dalla prigionia.',
                en: 'Leo wants to free Mansherry from captivity.',
              },
            },
          ],
        },
        {
          episode: 714,
          chapter: 774,
          value: [
            {
              character: 'leo',
              type: { it: 'Soccorritore', en: 'Rescuer' },
              summary: {
                it: 'Leo sconfigge Jora e libera Mansherry.',
                en: 'Leo defeats Jora and frees Mansherry.',
              },
            },
            {
              character: 'jora',
              type: { it: 'Ostilità', en: 'Hostility' },
              summary: {
                it: 'Jora la colpisce per costringerla a curare gli ufficiali sconfitti.',
                en: 'Jora uses violence to force Mansherry to heal the defeated officers.',
              },
            },
          ],
        },
      ],
      role: {
        it: 'Principessa del Regno di Tontatta',
        en: 'Princess of the Tontatta Kingdom',
      },
      log: {
        it: 'Leo la chiama antipatica, egoista, cattiva, lunatica e irascibile, ma i Tontatta vogliono salvarla lo stesso, perché è una di loro. Credono che sia tenuta nella fabbrica insieme ai loro compagni. Lì chi comanda dice ai Tontatta che è malata, che solo gli SMILE che coltivano possono guarirla e che non possono vederla: una bugia che li tiene al lavoro.',
        en: 'Leo calls her obnoxious, selfish, mean, moody and short-tempered, and still the Tontatta mean to save her, because she is one of them. They believe she is held at the factory with their friends. There the men in charge tell the Tontatta that she is ill, that only the SMILEs they grow can cure her and that they may not see her: a lie that keeps them at work.',
      },
      // Leo names her at 647, over a shadowed picture of her. She is first
      // seen, in a cell, in chapter 755, which episode 693 adapts. Episode 693
      // also adapts chapter 756 p. 3-5, so an entry at 693 that tells those
      // pages needs a chapter of its own.
      status: [
        { episode: 693, chapter: 755, value: 'captured' },
        // Episode 714 adapts chapter 774, where Leo knocks Jora down and
        // catches her as Jora lets go of her.
        { episode: 714, chapter: 774, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 693,
          chapter: 755,
          factions: ['tontatta'],
          value: {
            it: 'Regno di Tontatta, principessa',
            en: 'Tontatta Kingdom, princess',
          },
        },
      ],
      origin: [
        {
          episode: 693,
          chapter: 755,
          place: 'green-bit',
          value: { it: 'Green Bit, Dressrosa', en: 'Green Bit, Dressrosa' },
        },
      ],
      devilFruit: [{ episode: 714, chapter: 774, value: ['heal-heal-fruit'] }],
    },
    'kanjuro': {
      relationships: dressrosaRelationships.kanjuro,
      role: [
        {
          episode: 691,
          chapter: 755,
          value: { it: 'Samurai di Wano', en: 'Samurai of Wano' },
        },
        // He reveals himself as the spy in chapter 974, episode 977.
        {
          episode: 977,
          chapter: 974,
          value: { it: 'Spia di Orochi', en: 'Orochi’s spy' },
        },
      ],
      log: {
        it: 'È il compagno che i soldati di Dressrosa hanno catturato mentre copriva la fuga di Kin’emon. Kin’emon lo ritrova nella discarica sotto la città, nascosto dentro un muro, dove si è sfamato con i cavoli che disegna e fa prendere vita. Porta sulle spalle un pennello grande quanto un remo. Per uscire disegna un uccello sul muro e lo fa prendere vita, ma è disegnato così male che sembra a malapena in grado di volare.',
        en: 'He is the comrade Dressrosa’s soldiers caught while he covered Kin’emon’s escape. Kin’emon finds him in the scrap heap under the town, hiding inside a wall, where he has fed himself on cabbages he draws and brings to life. He carries a brush as big as an oar on his back. To get out he draws a bird on the wall and brings it to life, but it is drawn so badly that it hardly looks able to fly.',
      },
      status: [
        { episode: 691, value: 'alive' },
        // Episode 994 adapts chapter 986 (pages 2-3): Kiku cuts him down and
        // Kin'emon drops his hat on him as they leave.
        { episode: 994, chapter: 986, value: 'presumed-dead' },
        // Episode 1024 adapts chapter 1008: the Oden who greets the Scabbards
        // is his drawing, and he is still alive to work it.
        { episode: 1024, chapter: 1008, value: 'alive' },
        // Episode 1055 adapts chapter 1030: he collapses after his last
        // drawing.
        { episode: 1055, chapter: 1030, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 691,
          chapter: 755,
          factions: ['independent'],
          value: {
            it: 'Samurai di Wano, compagno di Kin’emon',
            en: 'Samurai of Wano, Kin’emon’s companion',
          },
        },
        // The heir is named as his master too, ch 817 / ep 768.
        {
          episode: 768,
          chapter: 817,
          factions: ['kozuki-family'],
          value: {
            it: 'Samurai di Wano al servizio della famiglia Kozuki',
            en: 'Samurai of Wano, retainer of the Kozuki family',
          },
        },
        inAlliance({
          episode: 772,
          chapter: 820,
          factions: ['kozuki-family'],
          value: {
            it: 'Samurai di Wano al servizio della famiglia Kozuki',
            en: 'Samurai of Wano, retainer of the Kozuki family',
          },
        }),
        // Among the six Scabbards Zoro has met, ch 939 p. 6 / ep 936.
        inAlliance({
          episode: 936,
          chapter: 939,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: {
            it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki',
            en: 'Nine Red Scabbards, retainer of the Kozuki family',
          },
        }),
        // He reveals himself as the spy, and a Kurozumi, in ch 974 / ep 977.
        {
          episode: 977,
          chapter: 974,
          factions: ['kurozumi-family'],
          value: {
            it: 'Famiglia Kurozumi, spia di Orochi, smascherato',
            en: 'Kurozumi family, Orochi’s spy, exposed',
          },
        },
      ],
      origin: [{ episode: 691, value: WANO }],
      epithet: [
        {
          episode: 691,
          value: { it: 'Acquazzone della Sera', en: 'Evening Shower' },
        },
      ],
      // Not at 691, where the drawings first come alive: nobody calls that a
      // Devil Fruit until chapter 974, page 4. Episode 976 shows a spy without
      // a name given one, and 977 shows it is him.
      devilFruit: [
        { episode: 977, chapter: 974, value: ['brush-brush-fruit'] },
      ],
    },
    'donquixote-rosinante': {
      relationships: dressrosaRelationships['donquixote-rosinante'],
      chronicle: dressrosaChronicles['donquixote-rosinante'],
      role: {
        it: 'Corazon dei Pirati di Donquijote',
        en: 'Corazon of the Donquixote Pirates',
      },
      log: {
        it: 'Nella famiglia lo chiamano Corazon e lo credono muto, e lui lascia che lo credano. Inciampa, sputa il tè e dà fuoco al proprio mantello. A un bambino malato della famiglia però parla, e gli dice che vuole fermare il proprio fratello maggiore, l’uomo che la comanda. Poi lo porta via e lascia scritto che va a curarlo. Quando il bambino gli chiede se è un marine, risponde di no.',
        en: 'In the family they call him Corazon and take him for mute, and he lets them. He trips, spits out his tea and sets his own cloak on fire. To a sick boy in the family he speaks, and says he wants to stop his own older brother, the man who runs it. Then he carries the boy away, leaving a note that he has gone to cure him. When the boy asks whether he is a Marine, he answers no.',
      },
      status: [{ episode: 704, value: 'deceased' }],
      affiliation: [
        {
          episode: 704,
          factions: ['donquixote-pirates', 'marines'],
          value: {
            it: 'Pirati di Donquijote, ufficiale supremo Corazon, in segreto comandante della Marina',
            en: 'Donquixote Pirates, elite officer Corazon, secretly a Marine commander',
          },
        },
      ],
      origin: [
        {
          episode: 704,
          chapter: 768,
          place: 'mary-geoise',
          value: { it: 'Mary Geoise', en: 'Mary Geoise' },
        },
      ],
      epithet: [{ episode: 704, value: { it: 'Corazon', en: 'Corazon' } }],
      devilFruit: [{ episode: 704, value: ['calm-calm-fruit'] }],
    },
    'kaido': {
      relationships: dressrosaRelationships.kaido,
      chronicle: dressrosaChronicles.kaido,
      role: [
        {
          episode: 739,
          chapter: 795,
          value: {
            it: 'Imperatore del Nuovo Mondo',
            en: 'Emperor of the New World',
          },
        },
        // The new Emperors replace him in chapter 1053, episode 1080.
        {
          episode: 1080,
          chapter: 1053,
          value: { it: 'Ex Imperatore', en: 'Former Emperor' },
        },
      ],
      log: {
        it: 'Si butta da un’isola del cielo in cerca di un posto dove morire, cade sul rifugio dei Pirati di Kidd aprendo una buca nel terreno e ne risale imprecando perché è ancora vivo. È uno dei quattro Imperatori che si dividono il Nuovo Mondo, e ha una ciurma che prende il nome dalle bestie. È stato sconfitto, catturato e condannato a morte molte volte, ma ogni esecuzione è fallita, e nessuno è mai riuscito a ucciderlo, nemmeno lui stesso.',
        en: 'He jumps off a sky island looking for a place to die, lands on the Kid Pirates’ hideout, leaving a hole in the ground, and climbs out of it cursing that he is still alive. He is one of the four Emperors who divide the New World between them, and his crew takes its name from beasts. He has been defeated, captured and sentenced to death many times, but every execution failed, and nobody has managed to kill him, not even himself.',
      },
      status: [
        { episode: 739, value: 'alive' },
        // Ch 1050 / ep 1077: fate unresolved after the magma chamber eruption.
        { episode: 1077, chapter: 1050, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 739,
          factions: ['beasts-pirates', 'emperors'],
          value: {
            it: 'Pirati delle Cento Bestie; Imperatore',
            en: 'Beasts Pirates; Emperor',
          },
        },
        // Ch 922 p.10 / ep 913: the chapter "Governor-General Kaidou of the
        // Beasts Pirates" tells the rank; the crew's debut (ch 795) does not.
        {
          episode: 913,
          chapter: 922,
          factions: ['beasts-pirates', 'emperors'],
          value: {
            it: 'Pirati delle Cento Bestie, governatore generale; Imperatore',
            en: 'Beasts Pirates, governor-general; Emperor',
          },
        },
        // Sengoku counts him in the old crew; its tie is over (#2017).
        {
          episode: 958,
          chapter: 957,
          factions: ['beasts-pirates', 'emperors'],
          formerFactions: ['rocks-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, governatore generale; Imperatore; un tempo dei Pirati Rocks',
            en: 'Beasts Pirates, governor-general; Emperor; once of the Rocks Pirates',
          },
        },
        {
          episode: 1080,
          chapter: 1053,
          factions: ['beasts-pirates'],
          value: KAIDO_FALLEN,
        },
        // The crew counts him by chapter 1156 and ends in chapter 1165.
        ...reopened(KAIDO_FALLEN, {
          group: 'rocks-pirates',
          chapters: [1156, 1165],
          kept: ['beasts-pirates'],
        }),
      ],
      epithet: [
        {
          episode: 739,
          value: {
            it: 'Kaido delle Cento Bestie; La Creatura più Forte',
            en: 'Kaido of the Beasts; the Strongest Creature',
          },
        },
      ],
      devilFruit: [
        {
          episode: 1014,
          chapter: 999,
          value: ['fish-fish-fruit-mythical-model-azure-dragon'],
        },
      ],
      bounty: [{ episode: 958, value: 4_611_100_000 }],
    },
    'mocha': {
      relationships: dressrosaRelationships.mocha,
      chronicle: dressrosaChronicles.mocha,
      role: {
        it: 'Bambina tenuta nel laboratorio di Punk Hazard',
        en: 'Child kept in the Punk Hazard laboratory',
      },
      log: {
        it: 'È una dei bambini del laboratorio cresciuti fino alla taglia di un gigante, anche se sull’isola era arrivata piccola come tutti gli altri. Supplica Nami di aiutarla, e Nami decide di salvare i bambini. Quando i più grandi cominciano a crollare chiedendo la caramella di ogni giorno, si scopre che non li ha mai trattenuti lì nessuna malattia.',
        en: 'She is one of the laboratory children who have grown to a giant’s size, though she came to the island as small as all the others. She begs Nami for help, and Nami decides to save the children. When the biggest children start collapsing and asking for their daily candy, it turns out that no illness was ever what kept them there.',
      },
      status: [{ episode: 591, value: 'alive' }],
      affiliation: [
        {
          episode: 591,
          value: {
            it: 'Bambini rapiti di Punk Hazard',
            en: 'Punk Hazard’s stolen children',
          },
        },
        {
          episode: 622,
          value: {
            it: 'Bambini rapiti di Punk Hazard, affidati alla Marina per tornare a casa',
            en: 'Punk Hazard’s stolen children, in the Marines’ care on the way home',
          },
        },
      ],
    },
    'rock-and-scotch': {
      relationships: dressrosaRelationships['rock-and-scotch'],
      chronicle: dressrosaChronicles['rock-and-scotch'],
      role: {
        it: 'Sicari al soldo di Caesar Clown',
        en: 'Assassins in Caesar Clown’s pay',
      },
      log: {
        it: 'Nessuno li ha mai visti in faccia: di loro si sa soltanto che hanno impronte enormi, che sono giganti pelosi simili a bestie e che uccidono chiunque per il giusto prezzo. Il padrone del laboratorio li manda a caccia dei pirati sulle montagne innevate, e loro annunciano via radio di averne già uccisi tre. Poi puntano i fucili sul capo delle guardie, che sperava che qualcuno venisse a liberarlo, perché anche il suo nome è sulla loro lista.',
        en: 'Nobody has ever seen their faces: all anyone knows is that their footprints are huge, that they are furry, beast-like giants, and that they will kill anyone for the right price. The master of the laboratory sends them after the pirates on the snowy mountains, and they radio in that they have already killed three of them. Then they turn their rifles on the guard captain, who had hoped somebody was coming to free him, because his name is on their list too.',
      },
      status: [{ episode: 592, value: 'alive' }],
      affiliation: [
        {
          episode: 592,
          value: {
            it: 'Yeti Cool Brothers, sicari al soldo di Caesar Clown',
            en: 'Yeti Cool Brothers, assassins in Caesar Clown’s pay',
          },
        },
      ],
      epithet: [
        {
          episode: 592,
          value: {
            it: 'Gli Assassini dei Monti Innevati',
            en: 'the Snow Mountain Killers',
          },
        },
      ],
    },
    // No `devilFruit` line: the anime shows the slime take an axolotl's
    // shape but never names the fruit that gives it one. The name is only in
    // a caption box of chapter 673 that episode 599 does not adapt.
    'smiley': {
      relationships: dressrosaRelationships.smiley,
      chronicle: dressrosaChronicles.smiley,
      role: { it: 'Animale di Caesar Clown', en: 'Caesar Clown’s pet' },
      log: {
        it: 'Gli uomini del laboratorio aprono una porta sul lato in fiamme dell’isola, come gli è stato ordinato, e dall’edificio esce qualcosa di enorme che uccide quasi tutti. Chi riesce a scappare soffoca nel gas che si porta dietro. Il suo padrone lo chiama il suo animale, una creatura fatta di melma, gli dà il nome di Smiley e annuncia che da quel momento nessuno potrà più lasciare l’isola.',
        en: 'The laboratory’s men open a door on the burning half of the island, as they were ordered to, and out of the building comes something huge that kills almost all of them. Whoever manages to run chokes on the gas it trails. Its master calls it his pet, a creature made of slime, names it Smiley and announces that from now on nobody can leave the island.',
      },
      status: [
        { episode: 594, value: 'alive' },
        // Episode 602 adapts chapter 676, where it explodes.
        { episode: 602, chapter: 676, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 594,
          chapter: 673,
          factions: ['punk-hazard-laboratory'],
          value: {
            it: 'Punk Hazard, animale di Caesar Clown',
            en: 'Punk Hazard, Caesar Clown’s pet',
          },
        },
      ],
    },
    'spartan': {
      relationships: dressrosaRelationships.spartan,
      chronicle: dressrosaChronicles.spartan,
      role: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
      log: {
        it: 'Gladiatore del colosseo delle corride, ne ha vinto il torneo mensile cinquantuno volte. Nella sala d’attesa prende per un insulto l’arrivo di un nuovo concorrente piccolo e barbuto, e lo attacca a pugni. Finisce piantato nel pavimento dopo una sola proiezione, e la colpa della rissa ricade su di lui.',
        en: 'A gladiator of the Corrida Colosseum, he has won its monthly tournament fifty-one times. In the waiting room he takes the arrival of a small, bearded newcomer as an insult, and goes at him with his fists. He ends up planted in the floor after a single throw, and the blame for the fight falls on him.',
      },
      status: [{ episode: 633, chapter: 704, value: 'alive' }],
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          value: {
            it: 'Colosseo delle corride, gladiatore',
            en: 'Corrida Colosseum, gladiator',
          },
        },
      ],
    },
    'gatz': {
      relationships: dressrosaRelationships.gatz,
      chronicle: dressrosaChronicles.gatz,
      role: {
        it: 'Annunciatore del colosseo delle corride',
        en: 'Announcer of the Corrida Colosseum',
      },
      log: {
        it: 'Dalla sua postazione presenta al pubblico il premio del torneo e i combattenti, e racconta gli incontri colpo per colpo. Dovrebbe restare imparziale, ma quando tifa per qualcuno che cade non riesce a nasconderlo. Quando il re combattente ripulisce il ring con un pugno solo, sta già per proclamarlo vincitore.',
        en: 'From his booth he presents the tournament’s prize and its fighters to the crowd, and calls the bouts blow by blow. He is supposed to stay impartial, but when someone he is rooting for goes down he cannot hide it. When the fighting king clears the ring with a single punch, he is about to declare him the winner.',
      },
      status: [{ episode: 638, chapter: 709, value: 'alive' }],
      affiliation: [
        {
          episode: 638,
          chapter: 709,
          value: {
            it: 'Colosseo delle corride, annunciatore',
            en: 'Corrida Colosseum, announcer',
          },
        },
      ],
    },
    'ucy': {
      relationships: dressrosaRelationships.ucy,
      chronicle: dressrosaChronicles.ucy,
      role: {
        it: 'Toro da combattimento del colosseo',
        en: 'Colosseum fighting bull',
      },
      log: {
        it: 'È un toro da combattimento dal manto scuro che nel colosseo ha ucciso dei condannati a morte, e l’annunciatore lo chiama il tristo mietitore dell’arena. Nel blocco C un piccolo gladiatore con la barba lo doma, gli sale in groppa e lo chiama Ucy, e insieme travolgono un avversario dopo l’altro fra gli applausi. Poi vanno a sbattere contro un gigante, che li schiaccia tutti e due a terra.',
        en: 'He is a dark fighting bull who has killed condemned prisoners in the colosseum, and the announcer calls him the arena’s Grim Reaper. In block C a small bearded gladiator tames him, climbs on his back and names him Ucy, and together they flatten one opponent after another to cheers. Then they run into a giant, who smashes them both into the ground.',
      },
      status: [{ episode: 644, value: 'alive' }],
      affiliation: [
        {
          episode: 644,
          value: {
            it: 'Colosseo delle corride, toro da combattimento; cavalcatura di Lucy',
            en: 'Corrida Colosseum, fighting bull; Lucy’s mount',
          },
        },
      ],
      epithet: [
        { episode: 644, value: { it: 'Brutal Bull', en: 'Brutal Bull' } },
      ],
    },
    'kelly-funk': {
      relationships: dressrosaRelationships['kelly-funk'],
      chronicle: dressrosaChronicles['kelly-funk'],
      role: {
        it: 'Assassino, il maggiore dei fratelli Funk',
        en: 'Assassin, the elder Funk brother',
      },
      log: {
        it: 'Lui e il fratello minore Bobby sono i fratelli Funk, assassini venuti al colosseo per contendersi il Frutto Foco Foco. Nella sala d’attesa accusa Dagama di accordarsi con i più forti del suo blocco e di ricorrere alle mazzette. Dagama ribatte che anche i due fratelli devono essere lì per ordine del proprio paese, e chiede se abbiano comprato il posto nello stesso blocco; è una coincidenza, risponde Bobby.',
        en: 'He and his younger brother Bobby are the Funk Brothers, assassins come to the colosseum to fight for the Flame-Flame Fruit. In the waiting room he accuses Dagama of conspiring with the strongest fighters in his block and resorting to bribes. Dagama answers that the brothers must be there on their country’s orders too, and asks whether they bought their places in the same block; it is a coincidence, Bobby says.',
      },
      status: [
        { episode: 633, chapter: 704, value: 'alive' },
        // Episode 658 adapts chapter 726: more of the losers are dropped
        // into the dungeon under the ring.
        { episode: 658, chapter: 726, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints and every toy in the
        // country turns back.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          factions: ['funk-brothers'],
          value: { it: 'Fratelli Funk', en: 'Funk Brothers' },
        },
      ],
      origin: [
        {
          episode: 645,
          value: { it: 'Regno di Mogaro', en: 'Mogaro Kingdom' },
        },
      ],
      // The fruit is told in chapter 716, which 646 adapts whole.
      devilFruit: [
        { episode: 646, chapter: 716, value: ['jacket-jacket-fruit'] },
      ],
    },
    'bobby-funk': {
      relationships: dressrosaRelationships['bobby-funk'],
      chronicle: dressrosaChronicles['bobby-funk'],
      role: {
        it: 'Assassino, il minore dei fratelli Funk',
        en: 'Assassin, the younger Funk brother',
      },
      log: {
        it: 'È il minore dei fratelli Funk, due assassini, e supera di tutta la testa il fratello Kelly. Quando Kelly se la prende con Dagama perché si compra gli alleati, Bobby aggiunge soltanto che un combattimento è una faccenda personale. Alla domanda se i due abbiano pagato qualcuno per finire nello stesso blocco, risponde che è solo una coincidenza.',
        en: 'He is the younger of the Funk Brothers, a pair of assassins, and stands head and shoulders above his brother Kelly. When Kelly rounds on Dagama for buying allies, Bobby adds only that a fight is a personal matter. Asked whether the two of them paid somebody off to share a block, he says it is just a coincidence.',
      },
      // A toy until 677 (chapter 743), but the show only reveals it as he
      // turns back, so no capture is filed.
      status: [{ episode: 633, chapter: 704, value: 'alive' }],
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          factions: ['funk-brothers'],
          value: { it: 'Fratelli Funk', en: 'Funk Brothers' },
        },
      ],
      origin: [
        {
          episode: 645,
          value: { it: 'Regno di Mogaro', en: 'Mogaro Kingdom' },
        },
      ],
    },
    'dagama': {
      relationships: dressrosaRelationships.dagama,
      chronicle: dressrosaChronicles.dagama,
      role: {
        it: 'Gladiatore del Regno di Prodence',
        en: 'Gladiator from the Prodence Kingdom',
      },
      log: {
        it: 'Viene dal Regno di Prodence, ed è al colosseo con il suo re per vincere il Frutto Foco Foco, che darebbe a qualunque paese il coltello dalla parte del manico nella diplomazia. Kelly Funk lo accusa di stringere alleanze nel suo blocco, e lui risponde facendo i nomi dei combattenti famigerati che si trovano nella sala.',
        en: 'He comes from the Prodence Kingdom, and is at the colosseum with his king to win the Flame-Flame Fruit, which would give any country the upper hand in diplomacy. Kelly Funk accuses him of forming alliances in his block, and he answers by naming the notorious fighters in the room.',
      },
      status: DROPPED_AT_657,
      affiliation: [
        // Chapter 704 tells only his kingdom; 706 calls him the tactician.
        {
          episode: 633,
          chapter: 704,
          source: 'chapter',
          factions: ['prodence-kingdom'],
          value: { it: 'Regno di Prodence', en: 'Prodence Kingdom' },
        },
        {
          episode: 633,
          chapter: 706,
          factions: ['prodence-kingdom'],
          value: {
            it: 'Regno di Prodence, stratega',
            en: 'Prodence Kingdom, tactician',
          },
        },
      ],
      origin: [
        {
          episode: 633,
          value: { it: 'Regno di Prodence', en: 'Prodence Kingdom' },
        },
      ],
    },
    'suleiman': {
      relationships: dressrosaRelationships.suleiman,
      chronicle: dressrosaChronicles.suleiman,
      role: { it: 'Criminale di guerra', en: 'War criminal' },
      log: {
        it: 'È un criminale di guerra di prima classe che ha combattuto nella battaglia navale di Dias, e lo chiamano il tagliatore di teste. Si è iscritto al torneo del colosseo per il Frutto Foco Foco, insieme agli altri nomi famigerati della sala d’attesa. Dagama lo indica quando vuole dimostrare che lì dentro tutti stanno tramando qualcosa.',
        en: 'He is a class-A war criminal who fought in the Sea Battle of Dias, and he is known as the Beheader. He has entered the colosseum tournament for the Flame-Flame Fruit, along with the other notorious names in the waiting room. Dagama points to him when he sets out to prove that everyone there is plotting something.',
      },
      // Never shown in the dungeon or as a toy, so no capture is filed.
      status: [{ episode: 633, chapter: 704, value: 'alive' }],
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          value: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
        },
        {
          episode: 744,
          chapter: 799,
          factions: ['beautiful-pirates'],
          value: { it: 'Pirati Splendidi', en: 'Beautiful Pirates' },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['beautiful-pirates', 'straw-hat-grand-fleet'],
          value: inFleet({ it: 'Pirati Splendidi', en: 'Beautiful Pirates' }),
        },
      ],
      epithet: [
        {
          episode: 633,
          chapter: 704,
          value: { it: 'Il tagliatore di teste', en: 'the Beheader' },
        },
      ],
    },
    'abdullah': {
      relationships: dressrosaRelationships.abdullah,
      chronicle: dressrosaChronicles.abdullah,
      role: { it: 'Ex cacciatore di taglie', en: 'Former bounty hunter' },
      log: {
        it: 'Lui e il suo compagno Jeet erano cacciatori di taglie, finché non hanno fatto saltare in aria un’istituzione governativa. Adesso si sono iscritti insieme al torneo del colosseo per il Frutto Foco Foco. Dagama li conta tra i nomi famigerati della sala d’attesa che di sicuro stanno tramando qualcosa.',
        en: 'He and his partner Jeet were bounty hunters until they bombed a government institution. Now the two of them have entered the colosseum tournament together, for the Flame-Flame Fruit. Dagama counts them among the notorious names in the waiting room who must surely be plotting something.',
      },
      status: DROPPED_AT_657,
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          value: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
        },
        ...gymAlliance({ it: 'Pirati di Ideo', en: 'Ideo Pirates' }),
      ],
    },
    'jeet': {
      relationships: dressrosaRelationships.jeet,
      chronicle: dressrosaChronicles.jeet,
      role: { it: 'Ex cacciatore di taglie', en: 'Former bounty hunter' },
      log: {
        it: 'Era un cacciatore di taglie insieme al suo compagno Abdullah, finché i due non hanno fatto saltare in aria un’istituzione governativa. Si sono iscritti insieme al torneo del colosseo, tra i combattenti famigerati radunati per il Frutto Foco Foco. Dagama li nomina tutti e due di fila quando elenca chi, nella sala, di sicuro sta tramando qualcosa.',
        en: 'He was a bounty hunter with his partner Abdullah until the two of them bombed a government institution. They have entered the colosseum tournament together, among the notorious fighters gathered for the Flame-Flame Fruit. Dagama names them in one breath when he lists the people in the room who must be plotting something.',
      },
      status: DROPPED_AT_657,
      affiliation: [
        {
          episode: 633,
          chapter: 704,
          value: { it: 'Gladiatore del colosseo', en: 'Colosseum gladiator' },
        },
        ...gymAlliance({ it: 'Pirati di Ideo', en: 'Ideo Pirates' }),
      ],
    },
    'boo': {
      relationships: dressrosaRelationships.boo,
      chronicle: dressrosaChronicles.boo,
      role: {
        it: 'Gladiatore della famiglia Chinjao',
        en: 'Chinjao family gladiator',
      },
      log: {
        it: 'Arriva al colosseo con il resto della famiglia Chinjao, una banda del Paese dei Fiori. Quando uno sconosciuto con la barba finta stende un enorme gladiatore e un addetto fa per cacciarlo, Boo e suo fratello dicono che ha cominciato quello grosso. Il fratello si scaglia contro lo sconosciuto solo perché li ha ringraziati, ed è Boo a trattenerlo e a scusarsi: suo fratello, dice, si scalda facilmente.',
        en: 'He arrives at the colosseum with the rest of the Chinjao family, a gang from Kano Country. When a stranger in a fake beard knocks down a huge gladiator and a staff member moves to throw him out, Boo and his brother say the big man started it. His brother flies at the stranger for thanking them, and Boo is the one who holds him back and apologises: his brother, he says, is easily excited.',
      },
      status: [
        { episode: 633, value: 'alive' },
        // Episode 658 adapts chapter 726, where Boo is shown in the
        // dungeon under the colosseum with the tournament's other losers.
        { episode: 658, chapter: 726, value: 'captured' },
        // Episode 677 adapts chapter 743: Sugar faints, and every toy in the
        // country turns back into a person, memories and all.
        { episode: 677, chapter: 743, value: 'alive' },
      ],
      affiliation: [
        CHINJAO_FAMILY,
        {
          episode: 645,
          chapter: 715,
          factions: ['happo-navy', 'chinjao-family'],
          value: {
            it: 'Naviglio degli Otto Tesori, vicecomandante; famiglia Chinjao',
            en: 'Happo Navy, vice-leader; Chinjao family',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['happo-navy', 'chinjao-family', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Naviglio degli Otto Tesori, vicecomandante; famiglia Chinjao',
            en: 'Happo Navy, vice-leader; Chinjao family',
          }),
        },
      ],
      origin: [
        { episode: 633, value: { it: 'Paese dei Fiori', en: 'Kano Country' } },
      ],
    },
    'gambia': {
      relationships: dressrosaRelationships.gambia,
      chronicle: dressrosaChronicles.gambia,
      role: {
        it: 'Ufficiale di stato maggiore dei Pirati Barto Club',
        en: 'Barto Club staff officer',
      },
      log: {
        it: 'È l’ufficiale di stato maggiore dei Pirati Barto Club e ha una taglia di 67 milioni. Nel colosseo sorprende un uomo che prende appunti e parla degli altri concorrenti in un lumacofono, e gli chiede con chi stia parlando. Un attimo dopo è a terra privo di sensi.',
        en: 'He is the staff officer of the Barto Club and carries a bounty of 67 million. In the colosseum he catches a man taking notes and talking about the other competitors into a transponder snail, and asks him who he is talking to. A moment later he is lying unconscious.',
      },
      status: [{ episode: 634, chapter: 705, value: 'alive' }],
      affiliation: [
        {
          episode: 634,
          chapter: 705,
          factions: ['barto-club'],
          value: {
            it: 'Pirati Barto Club, ufficiale di stato maggiore',
            en: 'Barto Club, staff officer',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['barto-club', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Pirati Barto Club, ufficiale di stato maggiore',
            en: 'Barto Club, staff officer',
          }),
        },
      ],
      epithet: [
        { episode: 634, value: { it: 'Il Missionario', en: 'the Missionary' } },
      ],
      bounty: [{ episode: 634, value: 67_000_000 }],
    },
    'tank-lepanto': {
      relationships: dressrosaRelationships['tank-lepanto'],
      chronicle: dressrosaChronicles['tank-lepanto'],
      role: {
        it: 'Comandante dell’Esercito di autodifesa di Dressrosa',
        en: 'Captain of Dressrosa’s Self-Defence Army',
      },
      log: {
        it: 'È il comandante dell’Esercito di autodifesa di Dressrosa, e lo mettono fra i nomi da tenere d’occhio nel blocco B. Sul ring si schiera con gli uomini di un re straniero e apre loro la strada verso il pirata che vogliono eliminare per primo. Quando gli chiedono perché il comandante dell’esercito di Dressrosa aiuti degli stranieri, risponde che è il denaro a far girare il mondo, e che preferisce i soldi facili a un grande sogno.',
        en: 'He is the military captain of Dressrosa’s Self-Defence Army, and he is counted among the names to watch in block B. In the ring he sides with a foreign king’s men and clears their way to the pirate they want out first. Asked why the captain of Dressrosa’s army is helping foreigners, he says that money makes the world go round, and that he would rather take easy money than chase a big dream.',
      },
      status: [
        { episode: 636, chapter: 707, value: 'alive' },
        // Episode 658 adapts chapter 726, where Tank is shown in the
        // dungeon under the colosseum with the tournament's other losers.
        { episode: 658, chapter: 726, value: 'captured' },
        // Episode 686 adapts chapter 750, where the manga first shows him out
        // of the dungeon, on the old King's Plateau with Riku and Viola.
        { episode: 686, chapter: 750, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 636,
          chapter: 707,
          factions: ['dressrosa-kingdom'],
          value: {
            it: 'Esercito di autodifesa di Dressrosa, comandante',
            en: 'Dressrosa Self-Defence Army, military captain',
          },
        },
        {
          episode: 658,
          chapter: 726,
          factions: ['dressrosa-kingdom'],
          value: {
            it: 'Esercito di autodifesa di Dressrosa, comandante; fedele al re deposto',
            en: 'Dressrosa Self-Defence Army, military captain; loyal to the deposed king',
          },
        },
        {
          episode: 740,
          chapter: 796,
          factions: ['dressrosa-kingdom'],
          value: {
            it: 'Esercito di autodifesa di Dressrosa, comandante; fedele a re Riku',
            en: 'Dressrosa Self-Defence Army, military captain; loyal to King Riku',
          },
        },
      ],
      origin: [
        { episode: 636, chapter: 707, place: 'dressrosa', value: DRESSROSA },
      ],
    },
    'wicca': {
      relationships: dressrosaRelationships.wicca,
      chronicle: dressrosaChronicles.wicca,
      role: { it: 'Ricognitrice dei Tontatta', en: 'Tontatta scout' },
      log: {
        it: 'È una delle creature minuscole che gli isolani scambiano per fate e a cui lasciano offerte. Fa la ricognitrice, e quando un pirata la acchiappa con la sua spada gli racconta che viene dalla tribù dei Tontatta e che la famiglia Donquijote sta andando ad attaccare la nave della sua ciurma. Con una caviglia slogata non può correre, e gli chiede di portarla al campo di fiori.',
        en: 'She is one of the tiny people the islanders take for fairies and leave offerings to. She is a scout, and once a pirate has caught her with his sword she tells him that she comes from the Tontatta tribe and that the Donquixote Family is on its way to attack his crew’s ship. With a sprained ankle she cannot run, so she asks him to carry her to the flower field.',
      },
      status: [{ episode: 640, chapter: 711, value: 'alive' }],
      affiliation: [
        // Her people’s kingdom is named one episode after her record opens; the
        // chapters name both together.
        {
          episode: 640,
          chapter: 711,
          source: 'episode',
          value: {
            it: 'Tribù dei Tontatta, squadra dei ricognitori',
            en: 'Tontatta tribe, scouting unit',
          },
        },
        {
          episode: 640,
          chapter: 711,
          source: 'chapter',
          factions: ['tontatta'],
          value: {
            it: 'Regno di Tontatta, squadra dei ricognitori',
            en: 'Tontatta Kingdom, scouting unit',
          },
        },
        {
          episode: 641,
          chapter: 711,
          source: 'episode',
          factions: ['tontatta'],
          value: {
            it: 'Regno di Tontatta, squadra dei ricognitori',
            en: 'Tontatta Kingdom, scouting unit',
          },
        },
        {
          episode: 745,
          chapter: 800,
          factions: ['tontatta', 'straw-hat-grand-fleet'],
          value: inFleet({
            it: 'Regno di Tontatta, squadra dei ricognitori',
            en: 'Tontatta Kingdom, scouting unit',
          }),
        },
      ],
      origin: [
        {
          episode: 641,
          chapter: 711,
          place: 'green-bit',
          value: { it: 'Green Bit, Dressrosa', en: 'Green Bit, Dressrosa' },
        },
      ],
    },
    'jean-ango': {
      relationships: dressrosaRelationships['jean-ango'],
      chronicle: dressrosaChronicles['jean-ango'],
      role: { it: 'Cacciatore di taglie', en: 'Bounty hunter' },
      log: {
        it: 'Molti pirati del Nuovo Mondo ce l’hanno con lui, dice il cronista, e lui si definisce un cecchino i cui proiettili sono le armi che trova in giro. Quando un gladiatore lo insegue per avergli mandato in prigione il compagno, gli rivolge contro quelle armi e lo deride: un vero amico avrebbe assaltato la prigione, come ha fatto un idiota due anni fa. Poi si ritrova in mano l’elmo di un combattente travestito e ripete una voce: Cappello di Paglia Rufy sarebbe nel torneo in incognito.',
        en: 'Many pirates of the New World bear him a grudge, the announcer says, and he calls himself a sniper whose bullets are whatever weapons he finds lying about. When a gladiator comes after him for sending his partner to prison, he turns those weapons on him and sneers that a real friend would have raided the prison, as some idiot did two years ago. Then he gets hold of a disguised fighter’s helmet and repeats a rumour: Straw Hat Luffy is secretly in the tournament.',
      },
      status: [{ episode: 645, value: 'alive' }],
      affiliation: [
        {
          episode: 645,
          value: {
            it: 'Cacciatore di taglie, gladiatore del colosseo',
            en: 'Bounty hunter, colosseum gladiator',
          },
        },
      ],
      epithet: [
        { episode: 645, value: { it: 'Il Bandito', en: 'the Bandit' } },
      ],
    },
    'kyuin': {
      relationships: dressrosaRelationships.kyuin,
      chronicle: dressrosaChronicles.kyuin,
      role: untilCrewEnds(
        { episode: 692, chapter: 755 },
        {
          it: 'Direttrice della fabbrica di Smile',
          en: 'SMILE Factory manager',
        },
        {
          it: 'Ex direttrice della fabbrica di Smile',
          en: 'Former SMILE Factory manager',
        },
      ),
      log: {
        it: 'È la direttrice della fabbrica di Smile, e dice ai piccoli operai che sono nati per essere soltanto schiavi. Quando si ribellano e cercano di aprire la porta della fabbrica, li ferma con un aspirapolvere e ne risucchia diversi. Non ha intenzione di lasciarli andare.',
        en: 'She is the manager of the SMILE Factory, and she tells the little workers they were born to be nothing but slaves. When they rise and try to open the factory door, she stops them with a vacuum machine and sucks several of them up. She does not intend to let them go.',
      },
      status: [{ episode: 692, value: 'alive' }],
      affiliation: [
        {
          episode: 692,
          chapter: 755,
          factions: ['donquixote-pirates'],
          value: {
            it: 'Pirati di Donquijote, direttrice della fabbrica di Smile',
            en: 'Donquixote Pirates, manager of the SMILE Factory',
          },
        },
        {
          episode: 736,
          chapter: 793,
          factions: ['independent'],
          value: {
            it: 'Un tempo direttrice della fabbrica di Smile per i Pirati di Donquijote',
            en: 'Once manager of the SMILE Factory for the Donquixote Pirates',
          },
        },
      ],
    },
    'scarlett': {
      relationships: dressrosaRelationships.scarlett,
      chronicle: dressrosaChronicles.scarlett,
      role: { it: 'Madre di Rebecca', en: 'Rebecca’s mother' },
      log: {
        it: 'Vendeva fiori in città insieme alla sua bambina, e poi mangiavano insieme. La notte in cui il palazzo andò a fuoco fuggì con lei, e più tardi uscì da sola a cercare da mangiare e non tornò più viva. Un soldatino giocattolo la riportò alla figlia, e spiegò alla bambina che la madre era una persona importante: per questo il nuovo re cerca anche lei.',
        en: 'She sold flowers in town with her little girl, and afterwards they ate together. The night the palace caught fire she fled with her, and later she went out alone to find food and did not come back alive. A toy soldier carried her back to her daughter and told the girl that her mother was somebody important, which is why the new king is after her too.',
      },
      status: [{ episode: 651, value: 'deceased' }],
      affiliation: [
        {
          episode: 651,
          value: {
            it: 'Antica nobiltà di Dressrosa',
            en: 'Former nobility of Dressrosa',
          },
        },
        {
          episode: 667,
          factions: ['riku-family'],
          value: {
            it: 'Famiglia reale Riku, principessa',
            en: 'Riku royal family, princess',
          },
        },
        {
          episode: 675,
          factions: ['riku-family'],
          value: {
            it: 'Famiglia reale Riku, ex principessa; moglie di Kyros',
            en: 'Riku royal family, former princess; Kyros’ wife',
          },
        },
      ],
      // Rebecca's flashback shows her mother living in Dressrosa in ch 721, ep
      // 651. The entry keeps her record's pair, 651 and 742: it cannot open
      // before the record in either unit.
      origin: [
        { episode: 651, chapter: 742, place: 'dressrosa', value: DRESSROSA },
      ],
    },
    'trafalgar-lami': {
      relationships: dressrosaRelationships['trafalgar-lami'],
      chronicle: dressrosaChronicles['trafalgar-lami'],
      role: { it: 'Sorella minore di Law', en: 'Law’s younger sister' },
      log: {
        it: 'Vive nella Città Bianca, Flevance, dove il padre fa il medico, ed è molto legata al fratello maggiore Law. Adora le feste. Il veleno del piombo ambrato, che colpisce ogni generazione della città nello stesso momento, la costringe a letto in ospedale. Quando i soldati dei paesi vicini arrivano a finire Flevance, danno fuoco all’ospedale, e lei muore lì dentro.',
        en: 'She lives in the White Town, Flevance, where her father is a doctor, and is close to her big brother Law. She loves festivals. The amber lead poison, which strikes every generation of the town at once, leaves her bedridden in hospital. When the soldiers of the neighbouring countries come to finish Flevance, they set the hospital on fire, and she dies inside.',
      },
      status: [{ episode: 701, value: 'deceased' }],
      affiliation: [
        {
          episode: 701,
          value: {
            it: 'Flevance, figlia di un medico',
            en: 'Flevance, a doctor’s daughter',
          },
        },
      ],
      origin: [{ episode: 701, value: { it: 'Flevance', en: 'Flevance' } }],
    },
    'donquixote-homing': {
      relationships: dressrosaRelationships['donquixote-homing'],
      chronicle: dressrosaChronicles['donquixote-homing'],
      role: { it: 'Ex Nobile Mondiale', en: 'Former World Noble' },
      log: {
        it: 'È il padre di Do Flamingo, un Drago Celeste che non si è mai creduto più di un essere umano, e un giorno rinuncia al proprio rango e lascia Mary Geoise con la moglie e i due figli. Nel paese dove si stabiliscono la gente scopre che cosa erano, dà fuoco alla loro casa e dà loro la caccia, e Mary Geoise rifiuta di riprenderli. La moglie muore di malattia; anni dopo Do Flamingo racconta a Rufy e a Law di aver ucciso lui stesso suo padre.',
        en: 'He is Doflamingo’s father, a Celestial Dragon who never believed himself more than a human being, and one day he gives up his rank and leaves Mary Geoise with his wife and two sons. In the country where they settle, people find out what the family was, burn their house and hunt them, and Mary Geoise refuses to take them back. His wife dies of illness; years later Doflamingo tells Luffy and Law that he killed his father himself.',
      },
      status: [{ episode: 702, chapter: 763, value: 'deceased' }],
      affiliation: [
        {
          episode: 702,
          chapter: 763,
          factions: ['world-nobles'],
          value: {
            it: 'Nobili Mondiali, Draghi Celesti (ha rinunciato al rango)',
            en: 'World Nobles, Celestial Dragons (gave up his rank)',
          },
        },
      ],
      origin: [
        {
          episode: 702,
          chapter: 763,
          place: 'mary-geoise',
          value: { it: 'Mary Geoise', en: 'Mary Geoise' },
        },
      ],
    },
    'diez-barrels': {
      relationships: dressrosaRelationships['diez-barrels'],
      chronicle: dressrosaChronicles['diez-barrels'],
      role: {
        it: 'Capitano pirata, ex ufficiale della Marina',
        en: 'Pirate captain, former Marine officer',
      },
      log: {
        it: 'Era un ufficiale della Marina e adesso è un pirata, e in qualche modo gli è capitato fra le mani il Frutto Ope Ope. Ha fissato uno scambio con la Marina per cinque miliardi di berry, e aspetta la consegna con la ciurma in una città fantasma su un’isola vicina al luogo dello scambio. Fra un bicchiere e l’altro ricorda che un medico, con quel frutto, diventerebbe famoso in tutto il mondo, ma lui ha intenzione di venderlo.',
        en: 'He was a Marine officer and is now a pirate, and somehow the Op-Op Fruit has come into his hands. He has set up a trade with the Marines for five billion berries, and he waits for the handoff with his crew in a ghost town on an island near the meeting place. Between drinks he recalls that a doctor who ate it would be famous all over the world, but he means to sell it.',
      },
      status: [
        { episode: 704, chapter: 765, value: 'unknown' },
        // Episode 706 adapts chapter 767: Doflamingo shoots him.
        { episode: 706, chapter: 767, value: 'deceased' },
      ],
      affiliation: [
        // The episode names the crew. The chapters say only "his crew" until
        // 767, where he dies, so there he is in it as a former member at once.
        {
          episode: 704,
          chapter: 765,
          source: 'episode',
          factions: ['barrels-pirates'],
          formerFactions: ['marines'],
          value: {
            it: 'Pirati Barrels, capitano; ex ufficiale della Marina',
            en: 'Barrels Pirates, captain; former Marine officer',
          },
        },
        {
          episode: 704,
          chapter: 765,
          source: 'chapter',
          formerFactions: ['marines'],
          value: {
            it: 'Ciurma di Barrels, capitano; ex ufficiale della Marina',
            en: 'Barrels’ crew, captain; former Marine officer',
          },
        },
        {
          episode: 706,
          chapter: 767,
          source: 'chapter',
          factions: ['barrels-pirates'],
          value: {
            it: 'Pirati Barrels, capitano; ex ufficiale della Marina',
            en: 'Barrels Pirates, captain; former Marine officer',
          },
        },
      ],
    },
  },
}
