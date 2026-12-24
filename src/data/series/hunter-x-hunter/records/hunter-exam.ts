import type { Relationship, Timeline } from '~/data/types'
import type { NenType } from '~/lib/view/facts'

import { chimeraAntPhase1Chronicles } from './chimera-ant-phase-1.chronicle'
import { chimeraAntPhase2Chronicles } from './chimera-ant-phase-2.chronicle'
import { chimeraAntPhase3Chronicles } from './chimera-ant-phase-3.chronicle'
import { chimeraAntPhase4Chronicles } from './chimera-ant-phase-4.chronicle'
import { chimeraAntPhase5Chronicles } from './chimera-ant-phase-5.chronicle'
import { electionChronicles } from './election.chronicle'
import { greedIslandReturningChronicles } from './greed-island-returning.chronicle'
import { hunterExamChronicles } from './hunter-exam.chronicle'
import { hunterExamRelationships } from './hunter-exam.relationships'
import { kakinChronicles } from './kakin.chronicle'
import { type HunterSaga, passedExam } from './saga'
import { trickTower } from './trick-tower'
import { zevil } from './zevil'

/**
 * The Hunter Exam, Zoldyck Family included: episodes 1–26 of the 2011 anime
 * and chapters 1–43 (owner, 2026-10-24). It is the demo span. The English
 * Hunter x Hunter Wiki's arc page gives both ranges.
 *
 * Filed so far: episodes 1–6 and chapters 1–12 (#760), from Whale Island
 * through the first two phases of the exam. Every pair below is the wiki's
 * `manga debut` and its `Episode N (2011)` debut, the episode's `Adapted`
 * chapters agreeing. The unnamed (the captain, the old woman of the quiz,
 * Gon's great-grandmother, the applicant who answers the quiz first) are not
 * records, and Noko is named only in chapter 64 (yorknew-city.ts, #1702).
 *
 * Coverage ends at chapter 43: episode 25's chapter-44 departure plans are
 * out, and the recap episodes (13, 26) add no records. Named animals
 * qualify; species, unnamed extras, unvisited places and names known only
 * from supplemental material do not. Beans is out: his name is chapter 319
 * (Mamen is 1999 credits and a databook). The shared logs omit the
 * manga-only sushi test and the anime-only updraft method.
 *
 * Silva is filed unanchored in zoldyck.ts (#834); Kikyo is never named in
 * the story, and Hishita waits for #912.
 */

/**
 * Gon's and Killua's Nen: Wing opens their aura nodes in chapter 48 and
 * episode 29, and Water Divination tells each type in chapter 60 and
 * episode 35.
 */
function wingsPupil(type: NenType): Timeline<NenType> {
  return [
    { episode: 29, chapter: 48, value: 'unknown' },
    { episode: 35, chapter: 60, value: type },
  ]
}

const APPLICANT = {
  it: 'Esame Hunter, aspirante',
  en: 'Hunter Exam, applicant',
}

const WHALE_ISLAND = { it: 'Isola Balena', en: 'Whale Island' }

/**
 * One row of a character's last selection that both media share, carried
 * into the Chimera Ant arc's selections (#1021).
 */
function sharedRow(
  timeline: Timeline<Relationship[]>,
  character: string,
): Relationship {
  const row = timeline
    .findLast((entry) => entry.source === undefined)
    ?.value.find((relation) => relation.character === character)
  if (row === undefined) {
    throw new Error(`No shared row for ${character}`)
  }
  return row
}

const GON_ROWS = hunterExamRelationships['gon-freecss']
const KILLUA_ROWS = hunterExamRelationships.killua
const NETERO_ROWS = hunterExamRelationships.netero

const GON_KITE: Relationship = {
  character: 'kite',
  type: {
    it: 'Hunter alla cui ricerca si unisce',
    en: 'Hunter whose survey he joins',
  },
  summary: {
    it: 'Kaito ha salvato Gon da un orso-volpe sull’Isola Balena. Gon e Killua si uniscono alla sua ricerca di nuove specie.',
    en: 'Kite saved Gon from a foxbear on Whale Island. Gon and Killua join his survey of new species.',
  },
}

const GON_BISCUIT: Relationship = {
  character: 'biscuit-krueger',
  type: {
    it: 'Maestra di Nen che lo allena di nuovo',
    en: 'Nen teacher who trains him again',
  },
  summary: {
    it: 'Biscuit ritrova Gon e allena di nuovo lui e Killua per lo scontro con Nackul e Schult.',
    en: 'Biscuit finds Gon again and trains him and Killua for their fight with Knuckle and Shoot.',
  },
}

const GON_KNUCKLE: Relationship = {
  character: 'knuckle-bine',
  type: { it: 'Hunter che lo sconfigge', en: 'Hunter who beats him' },
  summary: {
    it: 'Nackul vince il duello, e la sua abilità impedisce a Gon di usare il Nen per 30 giorni.',
    en: 'Knuckle wins their duel, and his ability leaves Gon unable to use Nen for 30 days.',
  },
}

const KILLUA_KITE: Relationship = {
  character: 'kite',
  type: {
    it: 'Hunter alla cui ricerca si unisce',
    en: 'Hunter whose survey he joins',
  },
  summary: {
    it: 'Killua si unisce con Gon alla ricerca di nuove specie di Kaito.',
    en: 'Killua joins Kite’s survey of new species with Gon.',
  },
}

const KILLUA_BISCUIT: Relationship = {
  character: 'biscuit-krueger',
  type: {
    it: 'Maestra che gli pone un ultimatum',
    en: 'Teacher who sets him an ultimatum',
  },
  summary: {
    it: 'Biscuit allena di nuovo Killua e gli dice che, se non batte Schult, dovrà lasciare Gon.',
    en: 'Biscuit trains Killua again and tells him that if he cannot beat Shoot, he must leave Gon.',
  },
}

const KILLUA_ILLUMI: Relationship = {
  character: 'illumi',
  type: {
    it: 'Fratello di cui si toglie l’ago',
    en: 'Brother whose needle he pulls out',
  },
  summary: {
    it: 'Killua si toglie dalla fronte un ago che Illumi gli aveva lasciato e che lo spingeva a fuggire.',
    en: 'Killua pulls from his forehead a needle Illumi had left in him, which kept telling him to run.',
  },
}

const NETERO_GON: Relationship = {
  character: 'gon-freecss',
  type: {
    it: 'Giovane Hunter a cui pone una prova',
    en: 'Young Hunter he sets a test',
  },
  summary: {
    it: 'Mentre Gon dorme, Netero dice a Killua che i due devono battere gli avversari che ha mandato nella città vicina prima di potersi unire a lui.',
    en: 'While Gon sleeps, Netero tells Killua that the two of them must beat the opponents he has sent to the nearest city before they may join him.',
  },
}

const NETERO_KILLUA: Relationship = {
  character: 'killua',
  type: {
    it: 'Giovane Hunter a cui pone una prova',
    en: 'Young Hunter he sets a test',
  },
  summary: {
    it: 'Netero chiede a Killua quanto è forte il nemico, poi gli dice che lui e Gon devono battere due avversari prima di potersi unire a lui.',
    en: 'Netero asks Killua how strong the enemy is, then tells him that he and Gon must beat two opponents before they may join him.',
  },
}

const earlyExam: HunterSaga = {
  name: { it: 'Esame Hunter', en: 'Hunter Exam' },
  entries: [
    ...zevil.entries,
    {
      id: 'hunter-exam-arc',
      kind: 'arc',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Esame Hunter', en: 'Hunter Exam' },
      summary: {
        it: 'Gon lascia l’Isola Balena per sostenere l’Esame Hunter e per cercare suo padre, un Hunter che non ha mai conosciuto.',
        en: 'Gon leaves Whale Island to take the Hunter Exam and to look for his father, a Hunter he has never met.',
      },
      visual: { art: 'hunter-exam-arc', tint: 'yellow' },
    },
    {
      id: 'gon-freecss',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Gon Freecss', en: 'Gon Freecss' },
      summary: {
        it: 'Un ragazzino dell’Isola Balena che pesca nella palude un pesce che cinque uomini insieme non riuscivano a tirare fuori, per avere il permesso di sostenere l’Esame Hunter.',
        en: 'A boy from Whale Island who lands a swamp fish that five grown men pulling together could not, to win leave to take the Hunter Exam.',
      },
      visual: { art: 'gon-freecss', tint: 'ocher' },
    },
    {
      id: 'mito-freecss',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Myto Freecss', en: 'Mito Freecss' },
      summary: {
        it: 'La zia di Gon sull’Isola Balena, che lo cresce da quando era in fasce e non vuole che diventi un Hunter come suo padre.',
        en: 'Gon’s aunt on Whale Island, who has raised him since he was a baby and does not want him to become a Hunter like his father.',
      },
      visual: { art: 'mito-freecss', tint: 'orange' },
    },
    {
      id: 'whale-island',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: WHALE_ISLAND,
      summary: {
        it: 'Una piccola isola di pescatori, quasi tutta foresta fra due montagne, dove Gon è cresciuto.',
        en: 'A small island of fishermen, mostly forest between two mountains, where Gon has grown up.',
      },
      visual: { art: 'whale-island', tint: 'teal' },
    },
    {
      id: 'leorio-paradinight',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Leorio', en: 'Leorio Paradinight' },
      summary: {
        it: 'Un uomo alto in giacca e occhiali sulla nave per l’esame, che dice di voler diventare Hunter per i soldi.',
        en: 'A tall man in a suit and glasses on the ship to the exam, who says he wants to be a Hunter for the money.',
      },
      visual: { art: 'leorio-paradinight', tint: 'azure' },
    },
    {
      id: 'kurapika',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Kurapika', en: 'Kurapika' },
      summary: {
        it: 'Un ragazzo con la tunica sulla nave per l’esame, l’ultimo del suo clan, che vuole diventare Hunter per catturare la banda che ha sterminato la sua gente.',
        en: 'A young man in a tabard on the ship to the exam, the last of his clan, who wants to become a Hunter to catch the band that killed his people.',
      },
      visual: { art: 'kurapika', tint: 'blue' },
    },
    {
      id: 'katzo',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Katzo', en: 'Katzo' },
      summary: {
        it: 'Un marinaio della nave per l’esame, che la tempesta scaraventa fuori bordo.',
        en: 'A crewman on the ship to the exam, whom the storm throws over the side.',
      },
      visual: { art: 'katzo', tint: 'ice' },
    },
    {
      id: 'dolle-harbor',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 3,
      name: { it: 'Porto di Doré', en: 'Dolle Harbor' },
      summary: {
        it: 'Una città portuale affollata di aspiranti Hunter, dove la nave lascia Gon e i suoi compagni di viaggio.',
        en: 'A port town crowded with would-be Hunters, where the ship leaves Gon and his fellow passengers.',
      },
      visual: { art: 'dolle-harbor', tint: 'cyan' },
    },
    {
      id: 'kiriko',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 4,
      name: { it: 'Kiriko', en: 'Kiriko' },
      summary: {
        it: 'Una famiglia di bestie demoniache capaci di cambiare aspetto, che vive sotto un grande albero fuori dal Porto di Doré e porta all’esame solo gli aspiranti che la convincono.',
        en: 'A family of magical beasts that can change their shape, living under a great tree outside Dolle Harbor and taking to the exam only the applicants who impress them.',
      },
      visual: { art: 'kiriko', tint: 'violet' },
    },
    {
      id: 'tonpa',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Tonpa', en: 'Tonpa' },
      summary: {
        it: 'Un veterano dell’Esame Hunter che si offre di aiutare i nuovi arrivati, dopo trentaquattro tentativi falliti.',
        en: 'A veteran of the Hunter Exam who offers to help the newcomers after thirty-four failed attempts.',
      },
      visual: { art: 'tonpa', tint: 'orange' },
    },
    {
      id: 'hisoka',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Hisoka', en: 'Hisoka' },
      summary: {
        it: 'Un aspirante dell’Esame Hunter che ferisce un uomo dopo che gli è andato addosso senza scusarsi.',
        en: 'A Hunter Exam applicant who wounds a man after he bumps into him without apologizing.',
      },
      visual: { art: 'hisoka', tint: 'vermilion' },
    },
    // Tonpa names the next three among the regulars (chapter 5, episode 3;
    // #833). The 2011 tour never names Cherry, so he is the manga's alone.
    {
      id: 'todo',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Todo', en: 'Todo' },
      summary: {
        it: 'Un lottatore che torna spesso all’Esame Hunter.',
        en: 'A wrestler who often returns to the Hunter Exam.',
      },
      visual: { art: 'todo', tint: 'ocher' },
    },
    {
      id: 'geretta',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Ghereta', en: 'Geretta' },
      summary: {
        it: 'Un aspirante che torna spesso all’Esame Hunter.',
        en: 'An applicant who often returns to the Hunter Exam.',
      },
      visual: { art: 'geretta', tint: 'teal' },
    },
    {
      id: 'cherry',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Cherry', en: 'Cherry' },
      summary: {
        it: 'Un esperto di arti marziali che torna spesso all’Esame Hunter, il migliore nel combattimento a mani nude.',
        en: 'A martial artist who often returns to the Hunter Exam, the best of them at unarmed combat.',
      },
      visual: { art: 'cherry', tint: 'blue' },
    },
    {
      id: 'hanzo',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 6,
      name: { it: 'Hanzo', en: 'Hanzo' },
      summary: {
        it: 'Un ninja che sostiene l’Esame Hunter per poter cercare una pergamena.',
        en: 'A ninja taking the Hunter Exam so he can search for a scroll.',
      },
      visual: { art: 'hanzo', tint: 'wine' },
    },
    {
      id: 'nicholas',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 6,
      name: { it: 'Nicole', en: 'Nicholas' },
      summary: {
        it: 'Un aspirante Hunter che raccoglie sul portatile informazioni sugli altri candidati.',
        en: 'A Hunter Exam applicant who gathers information about the other candidates on his laptop.',
      },
      visual: { art: 'nicholas', tint: 'blue' },
    },
    {
      id: 'satotz',
      kind: 'character',
      revealedAtEpisode: 3,
      revealedAtChapter: 6,
      name: { it: 'Satoshi', en: 'Satotz' },
      summary: {
        it: 'L’esaminatore della prima prova, che chiede agli aspiranti di seguirlo nel tunnel.',
        en: 'The First Phase examiner, who asks the applicants to follow him through the tunnel.',
      },
      visual: { art: 'satotz', tint: 'violet' },
    },
    {
      id: 'killua',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 6,
      name: { it: 'Killua', en: 'Killua' },
      // The family he was born into. Records share it, so the scan does not
      // read it as a short name.
      shortNames: {
        add: [
          { episode: 22, chapter: 39, name: { it: 'Zoldick', en: 'Zoldyck' } },
        ],
      },
      summary: {
        it: 'Un ragazzino con lo skateboard che fa amicizia con Gon durante la corsa dell’Esame Hunter.',
        en: 'A boy with a skateboard who befriends Gon during the Hunter Exam run.',
      },
      visual: { art: 'killua', tint: 'azure' },
    },
    {
      id: 'menchi',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 10,
      name: { it: 'Menci', en: 'Menchi' },
      summary: {
        it: 'Una Hunter buongustaia che esamina gli aspiranti nella seconda prova.',
        en: 'A Gourmet Hunter examining the applicants in the Second Phase.',
      },
      visual: { art: 'menchi', tint: 'pink' },
    },
    {
      id: 'buhara',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 10,
      name: { it: 'Buhara', en: 'Buhara' },
      summary: {
        it: 'Un Hunter buongustaio che chiede agli aspiranti di preparargli del maiale arrosto.',
        en: 'A Gourmet Hunter who asks the applicants to prepare roast pork for him.',
      },
      visual: { art: 'buhara', tint: 'ocher' },
    },
    {
      id: 'netero',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 12,
      name: { it: 'Netero', en: 'Netero' },
      summary: {
        it: 'Il presidente dell’Associazione Hunter, chiamato a intervenire sulla seconda prova dell’esame.',
        en: 'The chairman of the Hunter Association, called in to intervene in the Second Phase of the exam.',
      },
      visual: { art: 'netero', tint: 'sand' },
    },
    // Mentioned at episode 2 / chapter 3; the record opens on arrival, so it
    // needs no `nameSaidAt`.
    {
      id: 'zaban-city',
      kind: 'place',
      revealedAtEpisode: 3,
      revealedAtChapter: 5,
      name: { it: 'Zapan', en: 'Zaban City' },
      summary: {
        it: 'La città dove Gon, Kurapika e Leorio raggiungono il luogo dell’Esame Hunter.',
        en: 'The city where Gon, Kurapika and Leorio reach the Hunter Exam site.',
      },
      visual: { art: 'zaban-city', tint: 'cyan' },
    },
    {
      id: 'milsy-wetlands',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 7,
      name: { it: 'Palude di Numere', en: 'Milsy Wetlands' },
      summary: {
        it: 'Una palude oltre il tunnel dell’esame, dove gli animali ingannano le prede.',
        en: 'Wetlands beyond the exam tunnel, where the animals deceive their prey.',
      },
      visual: { art: 'milsy-wetlands', tint: 'teal' },
    },
    {
      id: 'visca-forest-preserve',
      kind: 'place',
      revealedAtEpisode: 6,
      revealedAtChapter: 10,
      name: { it: 'Riserva forestale di Visca', en: 'Visca Forest Preserve' },
      summary: {
        it: 'La riserva forestale dove si svolge la seconda prova dell’Esame Hunter.',
        en: 'The forest preserve where the Second Phase of the Hunter Exam takes place.',
      },
      visual: { art: 'visca-forest-preserve', tint: 'orange' },
    },
    {
      id: 'split-mountain',
      kind: 'place',
      revealedAtEpisode: 6,
      revealedAtChapter: 12,
      name: { it: 'Monte Spaccato', en: 'Split Mountain' },
      summary: {
        it: 'Una montagna divisa da una gola, dove gli aspiranti cercano uova per ripetere la seconda prova.',
        en: 'A mountain divided by a ravine, where applicants seek eggs for the Second Phase retest.',
      },
      visual: { art: 'split-mountain', tint: 'ice' },
    },
  ],
  dossiers: {
    ...zevil.dossiers,
    'gon-freecss': {
      relationships: [
        ...GON_ROWS,
        {
          episode: 77,
          chapter: 186,
          value: [
            sharedRow(GON_ROWS, 'killua'),
            GON_KITE,
            sharedRow(GON_ROWS, 'biscuit-krueger'),
            sharedRow(GON_ROWS, 'ging-freecss'),
            sharedRow(GON_ROWS, 'kurapika'),
          ],
        },
        {
          episode: 86,
          chapter: 201,
          value: [
            sharedRow(GON_ROWS, 'killua'),
            GON_KITE,
            GON_BISCUIT,
            sharedRow(GON_ROWS, 'ging-freecss'),
            sharedRow(GON_ROWS, 'kurapika'),
          ],
        },
        {
          episode: 91,
          chapter: 214,
          value: [
            sharedRow(GON_ROWS, 'killua'),
            GON_KITE,
            GON_BISCUIT,
            GON_KNUCKLE,
            sharedRow(GON_ROWS, 'ging-freecss'),
          ],
        },
      ],
      chronicle: [
        ...hunterExamChronicles['gon-freecss'],
        ...greedIslandReturningChronicles['gon-freecss'],
        ...chimeraAntPhase1Chronicles['gon-freecss'],

        ...chimeraAntPhase2Chronicles['gon-freecss'],

        ...chimeraAntPhase3Chronicles['gon-freecss'],

        ...chimeraAntPhase4Chronicles['gon-freecss'],

        ...chimeraAntPhase5Chronicles['gon-freecss'],
        ...electionChronicles['gon-freecss'],
        ...kakinChronicles['gon-freecss'],
      ],
      role: [
        ...passedExam(1, 1),
        {
          episode: 131,
          chapter: 306,
          value: {
            it: 'Hunter trasformato dal Nen',
            en: 'Hunter transformed by Nen',
          },
        },
        {
          episode: 136,
          chapter: 316,
          value: {
            it: 'Hunter ricoverato in ospedale',
            en: 'Hospitalized Hunter',
          },
        },
        {
          episode: 145,
          chapter: 334,
          value: { it: 'Hunter guarito', en: 'Recovered Hunter' },
        },
        {
          episode: 148,
          chapter: 344,
          source: 'chapter',
          value: {
            it: 'Hunter che non riesce più a usare il Nen',
            en: 'Hunter unable to use Nen',
          },
        },
        {
          episode: 148,
          chapter: 345,
          source: 'chapter',
          value: { it: 'Hunter tornato a casa', en: 'Hunter returned home' },
        },
      ],
      log: {
        it: 'È cresciuto sull’Isola Balena con Myto, che lo cresce da quando era in fasce. Suo padre, Ging Freecss, è un Hunter che non ha mai conosciuto. Myto gli lascia sostenere l’esame solo se pesca il pesce più grosso della palude, sicura che non ci riuscirà; lui ce la fa con la sua canna. Parte con la nave per diventare Hunter e per sapere di più su suo padre.',
        en: 'He has grown up on Whale Island with Mito, who has raised him since he was a baby. His father, Ging Freecss, is a Hunter he has never met. Mito will let him take the exam only if he catches the biggest fish in the swamp, sure that he cannot; he does it with his rod. He sails to become a Hunter and to learn about his father.',
      },
      status: [
        { episode: 1, chapter: 1, value: 'alive' },
        // The Troupe takes him and Killua to its hideout, chapter 91 and
        // episode 49; they break out through the walls, chapter 94 and
        // episode 50.
        { episode: 49, chapter: 91, value: 'captured' },
        { episode: 50, chapter: 94, value: 'alive' },
        // Caught again on the way to the hotel, chapter 111 and episode 56,
        // and handed back at the exchange, chapter 118 and episode 58.
        { episode: 56, chapter: 111, value: 'captured' },
        { episode: 58, chapter: 118, value: 'alive' },
      ],
      // The water overflows.
      nen: wingsPupil('enhancer'),
      ability: [
        // Rock shatters a boulder and Paper fails on its first try, chapter
        // 145 and episode 65.
        { episode: 65, chapter: 145, value: ['rock', 'paper'] },
        // Chimera Ant (#2095): Scissors cuts an Ant in two, chapter 193 and
        // episode 82.
        { episode: 82, chapter: 193, value: ['rock', 'paper', 'scissors'] },
      ],
      affiliation: [
        { episode: 1, chapter: 1, value: APPLICANT },
        {
          episode: 21,
          chapter: 37,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        // Wing takes them on as pupils and opens their aura in chapter 48 and
        // episode 29; his offer comes the episode before.
        {
          episode: 29,
          chapter: 48,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; allievo di Wing',
            en: 'Hunter Association, Hunter; Wing’s pupil',
          },
        },
        {
          episode: 60,
          chapter: 126,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; allievo di Wing; al servizio di Battera per Greed Island',
            en: 'Hunter Association, Hunter; Wing’s pupil; playing Greed Island for Battera',
          },
        },
        {
          episode: 62,
          chapter: 137,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; Biscuit offre di allenarlo',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit offers to train him',
          },
        },
        {
          episode: 63,
          chapter: 138,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; allievo di Biscuit, si allena contro Binolt',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit’s pupil, training against Binolt',
          },
        },
        {
          episode: 64,
          chapter: 141,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; allievo di Biscuit, si allena con i mostri e impara Ken',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit’s pupil, training against monsters and learning Ken',
          },
        },
        {
          episode: 64,
          chapter: 142,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; allievo di Biscuit, impara a distribuire l’aura durante il combattimento',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit’s pupil, learning to redistribute aura during combat',
          },
        },
        {
          episode: 64,
          chapter: 144,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; allievo di Biscuit, inizia gli esercizi per categoria di Nen',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit’s pupil, beginning aura-category exercises',
          },
        },
        {
          episode: 64,
          chapter: 145,
          source: 'episode',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; al servizio di Battera per Greed Island; allievo di Biscuit, impara Ken, la distribuzione dell’aura durante il combattimento e gli esercizi per categoria di Nen',
            en: 'Hunter Association, Hunter; playing Greed Island for Battera; Biscuit’s pupil, learning Ken, aura distribution during combat and aura-category exercises',
          },
        },
        {
          episode: 65,
          chapter: 145,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; allievo di Biscuit, sviluppa una tecnica basata sulla morra cinese',
            en: 'Hunter Association, Hunter; Biscuit’s pupil, developing a rock-paper-scissors technique',
          },
        },
        {
          episode: 66,
          chapter: 150,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; raccoglie carte di Greed Island con Killua e Biscuit',
            en: 'Hunter Association, Hunter; collecting Greed Island cards with Killua and Biscuit',
          },
        },
        {
          episode: 67,
          chapter: 154,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; in un’alleanza di giocatori per impedire a Boomer di completare Greed Island',
            en: 'Hunter Association, Hunter; in a player alliance to stop the Bomber from clearing Greed Island',
          },
        },
        {
          episode: 68,
          chapter: 158,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; cerca nuovi compagni per la sfida sportiva di Greed Island e accetta l’aiuto di Hisoka',
            en: 'Hunter Association, Hunter; recruiting for Greed Island’s sports challenge and accepting Hisoka’s help',
          },
        },
        {
          episode: 69,
          chapter: 161,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; affronta la squadra di Razer in una partita di palla avvelenata',
            en: 'Hunter Association, Hunter; facing Razor’s team in a dodgeball match',
          },
        },
        {
          episode: 74,
          chapter: 181,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; ha sconfitto e catturato Gensul',
            en: 'Hunter Association, Hunter; has defeated and captured Genthru',
          },
        },
        {
          episode: 75,
          chapter: 184,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; ha completato Greed Island',
            en: 'Hunter Association, Hunter; has cleared Greed Island',
          },
        },
        {
          episode: 77,
          chapter: 186,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; si unisce alla ricerca di nuove specie di Kaito',
            en: 'Hunter Association, Hunter; joins Kite’s survey of new species',
          },
        },
        {
          episode: 79,
          chapter: 189,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; in NGL con la squadra di ricerca di Kaito',
            en: 'Hunter Association, Hunter; in NGL with Kite’s survey team',
          },
        },
        {
          episode: 85,
          chapter: 199,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; deve battere due avversari mandati da Netero prima di unirsi alla lotta contro le formichimere',
            en: 'Hunter Association, Hunter; must beat two opponents Netero has sent before joining the fight against the Chimera Ants',
          },
        },
        {
          episode: 86,
          chapter: 201,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; di nuovo allievo di Biscuit, si allena per battere Nackul e Schult',
            en: 'Hunter Association, Hunter; Biscuit’s pupil again, training to beat Knuckle and Shoot',
          },
        },
        {
          episode: 91,
          chapter: 214,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; ha perso il duello con Nackul e non può usare il Nen per 30 giorni',
            en: 'Hunter Association, Hunter; lost his duel with Knuckle and cannot use Nen for 30 days',
          },
        },
        {
          episode: 95,
          chapter: 223,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; ritrovato il Nen, deve tenere Neferpito lontano dal re con Killua',
            en: 'Hunter Association, Hunter; his Nen back, he is to keep Neferpitou away from the King with Killua',
          },
        },
        {
          episode: 145,
          chapter: 334,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter',
            en: 'Hunter Association, Hunter',
          },
        },
      ],
      origin: [
        { episode: 1, chapter: 1, place: 'whale-island', value: WHALE_ISLAND },
      ],
    },
    'mito-freecss': {
      relationships: hunterExamRelationships['mito-freecss'],
      chronicle: [
        ...hunterExamChronicles['mito-freecss'],
        ...kakinChronicles['mito-freecss'],
      ],
      role: { it: 'Zia di Gon', en: 'Gon’s aunt' },
      log: {
        it: 'Ha cresciuto Gon da quando il padre gliel’ha lasciato, e preferirebbe che non ne seguisse le orme. Gli promette di lasciarlo partire per l’Esame Hunter se pescherà il pesce più grosso della palude, convinta che non ci riuscirà. Quando ci riesce, mantiene la parola e lo saluta alla partenza.',
        en: 'She has raised Gon since his father left him in her care, and would rather he did not follow him. She promises to let him take the Hunter Exam if he catches the biggest fish in the swamp, sure that he cannot. When he does, she keeps her word and sees him off.',
      },
      status: [{ episode: 1, chapter: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          value: {
            it: 'Isola Balena, tutrice di Gon',
            en: 'Whale Island, Gon’s guardian',
          },
        },
      ],
      origin: [
        { episode: 1, chapter: 1, place: 'whale-island', value: WHALE_ISLAND },
      ],
    },
    'leorio-paradinight': {
      relationships: hunterExamRelationships['leorio-paradinight'],
      chronicle: [
        ...hunterExamChronicles['leorio-paradinight'],
        ...greedIslandReturningChronicles['leorio-paradinight'],
        ...electionChronicles['leorio-paradinight'],
        ...kakinChronicles['leorio-paradinight'],
      ],
      role: [
        ...passedExam(1, 2),
        {
          episode: 141,
          chapter: 326,
          value: {
            it: 'Hunter, candidato alla presidenza',
            en: 'Hunter, candidate for chairman',
          },
        },
        {
          episode: 146,
          chapter: 335,
          value: {
            it: 'Hunter, secondo alle elezioni',
            en: 'Hunter, election runner-up',
          },
        },
        {
          episode: 148,
          chapter: 339,
          source: 'episode',
          value: {
            it: 'Hunter, studente di medicina',
            en: 'Hunter, medical student',
          },
        },
        {
          episode: 148,
          chapter: 343,
          source: 'chapter',
          value: {
            it: 'Hunter, membro dello Zodiaco',
            en: 'Hunter, member of the Zodiacs',
          },
        },
      ],
      log: {
        it: 'Non vuole dire al capitano perché sostiene l’esame, poi ammette che è per i soldi e per quello che si possono comprare. I modi di Kurapika lo irritano, e quando insulta il suo clan i due salgono in coperta nella tempesta per battersi. Il duello finisce quando Katzo viene sbalzato fuori bordo e Gon si tuffa ad afferrarlo: Leorio e Kurapika prendono Gon per le gambe, e dopo fanno pace.',
        en: 'He will not tell the captain why he is taking the exam, then admits it is for money and what money buys. Kurapika’s manner gets under his skin, and when he insults Kurapika’s clan the two go up on deck in the storm to fight. The duel ends when Katzo is thrown overboard and Gon dives to catch him: Leorio and Kurapika grab Gon by the legs, and afterwards the two make up.',
      },
      status: [{ episode: 1, value: 'alive' }],
      nen: [
        // He shows Gon and Killua his Ten in Yorknew City, chapter 76. The
        // 2011 anime skips the scene, so its viewers first see his Nen when
        // his punch comes up under Ging, episode 140 (#2154).
        { episode: 44, chapter: 76, value: 'unknown', source: 'chapter' },
        { episode: 140, chapter: 325, value: 'unknown', source: 'episode' },
        // Killua, watching the conference, guesses he is an Emitter, episode
        // 141 / chapter 326.
        { episode: 141, chapter: 326, value: 'emitter' },
      ],
      affiliation: [
        { episode: 1, value: APPLICANT },
        {
          episode: 21,
          chapter: 37,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        {
          episode: 148,
          chapter: 343,
          source: 'chapter',
          factions: ['hunter-association', 'zodiacs'],
          value: {
            it: 'Associazione Hunter, Zodiaco',
            en: 'Hunter Association, Zodiacs',
          },
        },
      ],
      epithet: [
        {
          episode: 148,
          chapter: 346,
          source: 'chapter',
          value: { it: 'Cinghiale', en: 'Boar' },
        },
      ],
    },
    'kurapika': {
      ability: [
        { episode: 40, chapter: 68, value: ['dowsing-chain'] },
        { episode: 44, chapter: 77, value: ['dowsing-chain', 'chain-jail'] },
        {
          episode: 47,
          chapter: 83,
          source: 'chapter',
          value: ['dowsing-chain', 'chain-jail', 'emperor-time'],
        },
        {
          episode: 47,
          chapter: 84,
          value: [
            'dowsing-chain',
            'chain-jail',
            'emperor-time',
            'holy-chain',
            'judgment-chain',
          ],
        },
        // Steal Chain takes Sayird's ability, and Emperor Time calls up
        // Stealth Dolphin to hold it, chapter 361 (#2097).
        {
          episode: 148,
          chapter: 361,
          source: 'chapter',
          value: [
            'dowsing-chain',
            'chain-jail',
            'emperor-time',
            'holy-chain',
            'judgment-chain',
            'steal-chain',
            'stealth-dolphin',
          ],
        },
      ],
      nen: [
        { episode: 39, chapter: 67, value: 'unknown', source: 'chapter' },
        { episode: 39, chapter: 67, value: 'conjurer', source: 'episode' },
        { episode: 47, chapter: 83, value: 'conjurer', source: 'chapter' },
      ],
      relationships: hunterExamRelationships.kurapika,
      chronicle: [
        ...hunterExamChronicles.kurapika,
        ...greedIslandReturningChronicles.kurapika,
        ...electionChronicles.kurapika,
        ...kakinChronicles.kurapika,
      ],
      role: [
        ...passedExam(1, 2),
        // Dalzollene hires him with three other applicants, chapter 70 and
        // episode 41.
        {
          episode: 41,
          chapter: 70,
          value: { it: 'Hunter, guardia del corpo', en: 'Hunter, bodyguard' },
        },
        // Neon's father puts him in charge after Dalzollene's death,
        // chapter 79 and episode 46.
        {
          episode: 46,
          chapter: 79,
          value: {
            it: 'Hunter, capo delle guardie del corpo',
            en: 'Hunter, head of the bodyguards',
          },
        },
        {
          episode: 148,
          chapter: 343,
          source: 'chapter',
          value: {
            it: 'Hunter, membro dello Zodiaco',
            en: 'Hunter, member of the Zodiacs',
          },
        },
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          value: {
            it: 'Hunter, guardia del corpo del quattordicesimo principe',
            en: 'Hunter, bodyguard of the Fourteenth Prince',
          },
        },
      ],
      log: {
        it: 'Tiene per sé i suoi motivi finché il capitano non minaccia di farlo scendere: la Brigata Fantasma ha ucciso tutto il suo clan, e un Hunter può arrivare in posti e a informazioni che agli altri sono chiusi. Combatte con due spade di legno. Uno scontro con Leorio per una questione di rispetto finisce quasi in duello sul ponte, finché insieme non riprendono Gon e Katzo, sbalzati in mare; dopo i due fanno pace.',
        en: 'He keeps his reasons to himself until the captain threatens to put him off the ship: the Phantom Troupe killed the rest of his clan, and a Hunter can reach places and information closed to everyone else. He fights with two wooden swords. A quarrel with Leorio over manners nearly ends in a duel on deck, until together they pull back Gon and Katzo from the sea; afterwards the two make up.',
      },
      status: [{ episode: 1, value: 'alive' }],
      affiliation: [
        { episode: 1, value: APPLICANT },
        {
          episode: 21,
          chapter: 37,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        // Pinned at chapter 71 / episode 41, where Neon arrives in the city
        // with her bodyguards and is shown as the boss they guard.
        {
          episode: 41,
          chapter: 71,
          factions: ['hunter-association', 'nostrade-family'],
          value: {
            en: 'Hunter Association, Hunter; Nostrade family, Neon’s bodyguard',
            it: 'Associazione Hunter, Hunter; famiglia Nostrad, guardia del corpo di Neon',
          },
        },
        {
          episode: 46,
          chapter: 79,
          factions: ['hunter-association', 'nostrade-family'],
          value: {
            en: 'Hunter Association, Hunter; Nostrade family, head of Neon’s bodyguards',
            it: 'Associazione Hunter, Hunter; famiglia Nostrad, capo delle guardie del corpo di Neon',
          },
        },
        {
          episode: 148,
          chapter: 343,
          source: 'chapter',
          factions: ['hunter-association', 'nostrade-family', 'zodiacs'],
          value: {
            it: 'Associazione Hunter, Zodiaco; famiglia Nostrad',
            en: 'Hunter Association, Zodiacs; Nostrade family',
          },
        },
      ],
      origin: [
        {
          episode: 1,
          chapter: 2,
          value: { it: 'Clan dei Kurata', en: 'Kurta clan' },
        },
      ],
      epithet: [
        {
          episode: 148,
          chapter: 346,
          source: 'chapter',
          value: { it: 'Topo', en: 'Rat' },
        },
      ],
    },
    'katzo': {
      relationships: hunterExamRelationships.katzo,
      chronicle: hunterExamChronicles.katzo,
      role: { it: 'Marinaio', en: 'Crewman' },
      log: {
        it: 'Lavora sulla nave che porta gli aspiranti verso l’esame. Durante la tempesta viene sbalzato oltre la murata: Gon si tuffa e lo afferra, mentre Leorio e Kurapika tengono Gon per le gambe. Il giorno dopo ringrazia i tre.',
        en: 'He works on the ship that takes the applicants towards the exam. In the storm he is thrown over the rail: Gon dives and catches him, while Leorio and Kurapika hold Gon by the legs. He thanks the three afterwards.',
      },
      status: [{ episode: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 1,
          value: { it: 'Equipaggio della nave', en: 'Ship’s crew' },
        },
      ],
    },
    'kiriko': {
      relationships: hunterExamRelationships.kiriko,
      chronicle: [
        ...hunterExamChronicles.kiriko,
        ...greedIslandReturningChronicles.kiriko,
        ...electionChronicles.kiriko,
      ],
      role: [
        {
          episode: 2,
          chapter: 4,
          value: { it: 'Navigatori', en: 'Navigators' },
        },
        {
          episode: 148,
          chapter: 339,
          value: {
            it: 'Navigatori; il figlio prende il posto di Goto',
            en: 'Navigators; the son takes Gotoh’s place',
          },
        },
      ],
      log: {
        it: 'Padre, madre, un figlio e una figlia. I navigatori sanno dove si tiene l’esame di ogni anno e ci portano solo chi li convince: inscenano un’aggressione in casa loro, uno ferito a terra e un’altra portata via da una bestia, e guardano come reagisce ognuno. Gon li distingue dal viso e dalla voce, Kurapika riconosce i tatuaggi sul braccio della figlia, Leorio cura il ferito. Di notte portano in volo i tre fino all’esame.',
        en: 'Father, mother, a son and a daughter. The navigators know where each year’s exam is held and take there only those who impress them: they stage an attack in their own house, one of them wounded on the floor and another carried off by a beast, and watch how each applicant acts. Gon tells them apart by their faces and voices, Kurapika knows the tattoos on the daughter’s arm, Leorio tends the wounded man. At night they fly the three to the exam.',
      },
      status: [{ episode: 2, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          value: {
            it: 'Esame Hunter, navigatori',
            en: 'Hunter Exam, navigators',
          },
        },
      ],
      origin: [
        {
          episode: 2,
          chapter: 4,
          place: 'dolle-harbor',
          value: {
            it: 'L’albero solitario fuori dal Porto di Doré',
            en: 'The lone tree outside Dolle Harbor',
          },
        },
      ],
    },
    'tonpa': {
      relationships: hunterExamRelationships.tonpa,
      chronicle: [
        ...hunterExamChronicles.tonpa,
        ...greedIslandReturningChronicles.tonpa,
      ],
      role: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
      log: {
        it: 'Dice di conoscere bene l’esame e presenta a Gon alcuni aspiranti abituali. Offre ai tre amici del succo con un lassativo per farli ritirare. Gon sente che c’è qualcosa che non va e sputa il primo sorso; anche Kurapika e Leorio rinunciano alla bevanda.',
        en: 'He says he knows the exam well and points out some regular applicants to Gon. He offers the three friends juice containing a laxative to make them drop out. Gon tastes something wrong and spits out his first mouthful; Kurapika and Leorio also turn down the drink.',
      },
      epithet: [
        {
          episode: 3,
          chapter: 5,
          value: { it: 'Il devasta-matricole', en: 'Rookie Crusher' },
        },
      ],
      status: [{ episode: 3, chapter: 5, value: 'alive' }],
      affiliation: [
        {
          episode: 3,
          chapter: 5,
          value: {
            it: 'Esame Hunter, aspirante',
            en: 'Hunter Exam, applicant',
          },
        },
        {
          episode: 18,
          chapter: 32,
          value: {
            it: 'Esame Hunter, escluso nella quarta prova',
            en: 'Hunter Exam, failed the Fourth Phase',
          },
        },
        {
          episode: 66,
          chapter: 148,
          value: {
            it: 'Esame Hunter, escluso nella prima prova del 288º esame',
            en: 'Hunter Exam, failed the First Phase of the 288th exam',
          },
        },
      ],
    },
    'hisoka': {
      ability: [
        { episode: 32, chapter: 54, value: ['bungee-gum', 'texture-surprise'] },
      ],
      relationships: hunterExamRelationships.hisoka,
      chronicle: [
        ...hunterExamChronicles.hisoka,
        ...greedIslandReturningChronicles.hisoka,
        ...electionChronicles.hisoka,
        ...kakinChronicles.hisoka,
      ],
      role: [
        ...passedExam(3, 5),
        {
          episode: 148,
          chapter: 351,
          source: 'chapter',
          value: { it: 'Hunter, Maestro di piano', en: 'Hunter, Floor Master' },
        },
      ],
      // His introduction before the match with Chrollo, chapter 351 (#2381).
      epithet: [
        {
          episode: 148,
          chapter: 351,
          source: 'chapter',
          value: { it: 'Il Tristo Mietitore', en: 'Grim Reaper' },
        },
      ],
      log: {
        it: 'Tonpa lo indica a Gon come un aspirante da evitare: l’anno prima è stato squalificato per aver attaccato un esaminatore. Si presenta di nuovo all’esame e punisce un uomo che gli va addosso senza chiedere scusa.',
        en: 'Tonpa points him out to Gon as an applicant to avoid: the previous year he was disqualified for attacking an examiner. He returns to the exam and punishes a man who bumps into him without apologizing.',
      },
      status: [
        { episode: 3, chapter: 5, value: 'alive' },
        // Caught in the blast of Chrollo's puppets, prepared for his death,
        // chapter 356; Bungee Gum restarts his heart in chapter 357.
        {
          episode: 148,
          chapter: 356,
          source: 'chapter',
          value: 'presumed-dead',
        },
        { episode: 148, chapter: 357, source: 'chapter', value: 'alive' },
      ],
      nen: [
        // His aura bars the 200th-floor hallway, chapter 47 and episode 28.
        { episode: 28, chapter: 47, value: 'unknown' },
        // Wing names him a Transmuter in his lesson, chapter 60 and episode 35.
        { episode: 35, chapter: 60, value: 'transmuter' },
      ],
      affiliation: [
        {
          episode: 3,
          chapter: 5,
          value: {
            it: 'Esame Hunter, aspirante',
            en: 'Hunter Exam, applicant',
          },
        },
        {
          episode: 21,
          chapter: 37,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        {
          episode: 28,
          chapter: 47,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; lottatore del 200º piano dell’Arena Celeste',
            en: 'Hunter Association, Hunter; 200th-floor fighter at Heavens Arena',
          },
        },
        // The spider tattoo on his back comes off in the mirror, and he means
        // to hunt the Troupe: chapter 55 and episode 32.
        {
          episode: 32,
          chapter: 55,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; finto membro della Brigata Fantasma',
            en: 'Hunter Association, Hunter; fake member of the Phantom Troupe',
          },
        },
        // After the exchange he challenges Chrollo openly and leaves the
        // Troupe behind, chapter 119 and episode 58.
        {
          episode: 58,
          chapter: 119,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        {
          episode: 66,
          chapter: 149,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; cerca un esorcista di Nen per poter affrontare Chrollo',
            en: 'Hunter Association, Hunter; searching for a Nen Exorcist so he can fight Chrollo',
          },
        },
        {
          episode: 68,
          chapter: 158,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; aiuta Gon e Killua nella sfida sportiva di Greed Island mentre cerca un esorcista per Chrollo',
            en: 'Hunter Association, Hunter; helping Gon and Killua with Greed Island’s sports challenge while seeking an Exorcist for Chrollo',
          },
        },
        {
          episode: 69,
          chapter: 161,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; affronta la squadra di Razer in una partita di palla avvelenata mentre cerca un esorcista per Chrollo',
            en: 'Hunter Association, Hunter; facing Razor’s team in a dodgeball match while seeking an Exorcist for Chrollo',
          },
        },
        {
          episode: 142,
          chapter: 327,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; aiuta Illumi',
            en: 'Hunter Association, Hunter; helps Illumi',
          },
        },
        {
          episode: 148,
          chapter: 351,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; sfidante di Quoll all’Arena Celeste',
            en: 'Hunter Association, Hunter; Chrollo’s opponent at Heavens Arena',
          },
        },
        {
          episode: 148,
          chapter: 357,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; dà la caccia alla Brigata Fantasma',
            en: 'Hunter Association, Hunter; hunting the Phantom Troupe',
          },
        },
      ],
    },
    'todo': {
      relationships: hunterExamRelationships.todo,
      chronicle: hunterExamChronicles.todo,
      role: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
      log: {
        it: 'Tonpa lo indica a Gon tra gli aspiranti abituali: è un lottatore.',
        en: 'Tonpa points him out to Gon among the regular applicants: he is a wrestler.',
      },
      status: [{ episode: 3, chapter: 5, value: 'alive' }],
      affiliation: [
        { episode: 3, chapter: 5, value: APPLICANT },
        {
          episode: 6,
          chapter: 12,
          value: {
            it: 'Esame Hunter, escluso nella seconda prova',
            en: 'Hunter Exam, failed the Second Phase',
          },
        },
        {
          episode: 66,
          chapter: 148,
          value: {
            it: 'Esame Hunter, escluso nella prima prova del 288º esame',
            en: 'Hunter Exam, failed the First Phase of the 288th exam',
          },
        },
      ],
    },
    'geretta': {
      relationships: hunterExamRelationships.geretta,
      chronicle: hunterExamChronicles.geretta,
      role: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
      log: {
        it: 'Tonpa lo indica a Gon tra gli aspiranti che si ripresentano all’esame anno dopo anno senza riuscire a superarlo.',
        en: 'Tonpa points him out to Gon among the applicants who keep coming back to the exam year after year without passing it.',
      },
      status: [
        { episode: 3, chapter: 5, value: 'alive' },
        { episode: 16, chapter: 28, value: 'deceased' },
      ],
      affiliation: [{ episode: 3, chapter: 5, value: APPLICANT }],
    },
    'cherry': {
      relationships: hunterExamRelationships.cherry,
      chronicle: hunterExamChronicles.cherry,
      role: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
      log: {
        it: 'Tonpa lo indica a Gon tra gli aspiranti abituali: un esperto di arti marziali che eccelle nel combattimento a mani nude.',
        en: 'Tonpa points him out to Gon among the regular applicants: a martial artist who excels at fighting bare-handed.',
      },
      status: [
        { episode: 3, chapter: 5, source: 'chapter', value: 'alive' },
        { episode: 5, chapter: 10, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        { episode: 3, chapter: 5, source: 'chapter', value: APPLICANT },
      ],
    },
    'hanzo': {
      relationships: hunterExamRelationships.hanzo,
      chronicle: [...hunterExamChronicles.hanzo, ...kakinChronicles.hanzo],
      role: passedExam(3, 6),
      log: {
        it: 'Parla volentieri con Tonpa e gli racconta della pergamena che cerca. Quando Tonpa gli offre del succo, però, lo rifiuta: un ninja non accetta cibo o bevande da uno sconosciuto.',
        en: 'He readily talks to Tonpa and tells him about the scroll he is looking for. When Tonpa offers him juice, though, he refuses: a ninja does not accept food or drink from a stranger.',
      },
      status: [{ episode: 3, chapter: 6, value: 'alive' }],
      affiliation: [
        {
          episode: 3,
          chapter: 6,
          value: {
            it: 'Esame Hunter, aspirante',
            en: 'Hunter Exam, applicant',
          },
        },
        {
          episode: 21,
          chapter: 37,
          factions: ['hunter-association'],
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; scorta di Momoze',
            en: 'Hunter Association, Hunter; Momoze’s bodyguards',
          },
        },
        // Sent to guard Marayam with most of Momoze's guards (361, #1157).
        {
          episode: 148,
          chapter: 361,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; scorta di Marayam',
            en: 'Hunter Association, Hunter; Marayam’s bodyguards',
          },
        },
      ],
      // Kakin (#2162): Hanzo Skill 4, the double he sends out while his body
      // sleeps, is the first Nen the story shows him use, chapter 372. His
      // type is told only outside the story.
      nen: [
        { episode: 148, chapter: 372, source: 'chapter', value: 'unknown' },
      ],
      ability: [
        {
          episode: 148,
          chapter: 372,
          source: 'chapter',
          value: ['hanzo-skill-4'],
        },
      ],
    },
    'nicholas': {
      relationships: hunterExamRelationships.nicholas,
      chronicle: hunterExamChronicles.nicholas,
      role: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
      log: {
        it: 'Ha già trovato sul portatile i precedenti tentativi di Tonpa e sa che cerca di far ritirare i nuovi arrivati. Rifiuta il succo che gli viene offerto.',
        en: 'He has already found Tonpa’s earlier attempts on his laptop and knows that he tries to make newcomers drop out. He refuses the juice offered to him.',
      },
      status: [{ episode: 3, chapter: 6, value: 'alive' }],
      affiliation: [
        {
          episode: 3,
          chapter: 6,
          value: {
            it: 'Esame Hunter, aspirante',
            en: 'Hunter Exam, applicant',
          },
        },
      ],
    },
    'satotz': {
      relationships: hunterExamRelationships.satotz,
      chronicle: hunterExamChronicles.satotz,
      role: { it: 'Esaminatore della prima prova', en: 'First Phase examiner' },
      log: {
        it: 'Chiude le iscrizioni e avverte gli aspiranti che l’esame può costare loro la vita. Li guida nel tunnel, accelerando il passo senza dire quanto durerà la prova o dove li porterà. Per passare devono soltanto riuscire a seguirlo.',
        en: 'He closes registration and warns the applicants that the exam can cost them their lives. He leads them through the tunnel, increasing his pace without saying how long the test will last or where it will take them. To pass, they only need to keep up with him.',
      },
      status: [{ episode: 3, chapter: 6, value: 'alive' }],
      affiliation: [
        // The Association is named only when its airship lands, chapter 12
        // and episode 6.
        {
          episode: 3,
          chapter: 6,
          value: {
            it: 'Esame Hunter, esaminatore',
            en: 'Hunter Exam, examiner',
          },
        },
        {
          episode: 6,
          chapter: 12,
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
      ],
    },
    'killua': {
      relationships: [
        ...KILLUA_ROWS,
        {
          episode: 77,
          chapter: 186,
          value: [
            sharedRow(KILLUA_ROWS, 'gon-freecss'),
            KILLUA_KITE,
            sharedRow(KILLUA_ROWS, 'biscuit-krueger'),
            sharedRow(KILLUA_ROWS, 'kurapika'),
            sharedRow(KILLUA_ROWS, 'illumi'),
          ],
        },
        {
          episode: 89,
          chapter: 210,
          value: [
            sharedRow(KILLUA_ROWS, 'gon-freecss'),
            KILLUA_KITE,
            KILLUA_BISCUIT,
            sharedRow(KILLUA_ROWS, 'kurapika'),
            sharedRow(KILLUA_ROWS, 'illumi'),
          ],
        },
        {
          episode: 94,
          chapter: 219,
          value: [
            sharedRow(KILLUA_ROWS, 'gon-freecss'),
            KILLUA_KITE,
            KILLUA_BISCUIT,
            KILLUA_ILLUMI,
            sharedRow(KILLUA_ROWS, 'kurapika'),
          ],
        },
      ],
      chronicle: [
        ...hunterExamChronicles.killua,
        ...greedIslandReturningChronicles.killua,
        ...chimeraAntPhase1Chronicles.killua,

        ...chimeraAntPhase2Chronicles.killua,

        ...chimeraAntPhase3Chronicles.killua,

        ...chimeraAntPhase4Chronicles.killua,

        ...chimeraAntPhase5Chronicles.killua,
        ...electionChronicles.killua,
      ],
      role: [
        {
          episode: 4,
          chapter: 6,
          value: { it: 'Aspirante Hunter', en: 'Hunter Exam applicant' },
        },
        { episode: 66, chapter: 148, value: { it: 'Hunter', en: 'Hunter' } },
      ],
      log: {
        it: 'È un ragazzino che partecipa all’Esame Hunter. Nel tunnel beve una lattina del succo di Tonpa, corretto con un lassativo, poi torna a chiedergliene un’altra, la svuota e gli dice che il veleno non ha effetto su di lui. Quando comincia la prima prova, segue l’esaminatore sullo skateboard. Leorio dice che è un imbroglio, ma Gon fa notare che devono solo seguire l’esaminatore. Killua chiede a Gon quanti anni ha, scopre che hanno la stessa età, fa saltare la tavola in mano e gli corre accanto. I due si dicono i loro nomi. Quando Leorio, sfinito, resta indietro, Killua dice a Gon di lasciarlo perdere. Ma Leorio trova la forza di ripartire, e Gon recupera con la canna da pesca la valigetta che ha lasciato indietro.',
        en: 'He is a boy taking the Hunter Exam. In the tunnel he drinks a can of Tonpa’s juice, laced with a laxative, then comes back to ask Tonpa for another, empties it and tells him that poison has no effect on him. When the First Phase begins, he follows the examiner on a skateboard. Leorio calls it cheating, but Gon points out that they only have to follow the examiner. Killua asks Gon how old he is, learns that they are the same age, flips the board up into his hand and runs beside him. The two tell each other their names. When Leorio falls behind, exhausted, Killua tells Gon to leave him. But Leorio finds the strength to run ahead again, and Gon fishes up the briefcase he left behind with his fishing rod.',
      },
      status: [
        { episode: 4, chapter: 6, value: 'alive' },
        // The Troupe takes him and Killua to its hideout, chapter 91 and
        // episode 49; they break out through the walls, chapter 94 and
        // episode 50.
        { episode: 49, chapter: 91, value: 'captured' },
        { episode: 50, chapter: 94, value: 'alive' },
        // Caught again on the way to the hotel, chapter 111 and episode 56,
        // and handed back at the exchange, chapter 118 and episode 58.
        { episode: 56, chapter: 111, value: 'captured' },
        { episode: 58, chapter: 118, value: 'alive' },
      ],
      // The water turns sweet.
      nen: wingsPupil('transmuter'),
      // Lightning Palm stuns one of the Bombers, chapter 178. No synopsis of
      // episode 73 has him use it, so it is the manga's alone (#2154).
      // Chimera Ant (#2095): Thunderbolt stuns Rammot, chapter 191 and
      // episode 81.
      // Godspeed's two functions, Whirlwind and Speed of Lightning, against
      // Youpi, chapter 281 and episode 119 (#2147).
      ability: [
        {
          episode: 73,
          chapter: 178,
          value: ['lightning-palm'],
          source: 'chapter',
        },
        {
          episode: 81,
          chapter: 191,
          value: ['thunderbolt'],
          source: 'episode',
        },
        {
          episode: 81,
          chapter: 191,
          value: ['lightning-palm', 'thunderbolt'],
          source: 'chapter',
        },
        {
          episode: 119,
          chapter: 281,
          value: ['thunderbolt', 'whirlwind', 'speed-of-lightning'],
          source: 'episode',
        },
        {
          episode: 119,
          chapter: 281,
          value: [
            'lightning-palm',
            'thunderbolt',
            'whirlwind',
            'speed-of-lightning',
          ],
          source: 'chapter',
        },
      ],
      affiliation: [
        {
          episode: 4,
          chapter: 6,
          value: {
            it: 'Esame Hunter, aspirante',
            en: 'Hunter Exam, applicant',
          },
        },
        {
          episode: 7,
          chapter: 13,
          value: {
            it: 'La sua famiglia di assassini',
            en: 'His family of assassins',
          },
        },
        {
          episode: 20,
          chapter: 36,
          value: {
            it: 'Esame Hunter, squalificato',
            en: 'Hunter Exam, disqualified',
          },
        },
        {
          episode: 25,
          chapter: 43,
          value: { it: 'In viaggio con Gon', en: 'Travelling with Gon' },
        },
        // Wing's pupil from the same scene as Gon.
        {
          episode: 29,
          chapter: 48,
          value: {
            it: 'In viaggio con Gon; allievo di Wing',
            en: 'Travelling with Gon; Wing’s pupil',
          },
        },
        {
          episode: 60,
          chapter: 126,
          value: {
            it: 'In viaggio con Gon; allievo di Wing; al servizio di Battera per Greed Island',
            en: 'Travelling with Gon; Wing’s pupil; playing Greed Island for Battera',
          },
        },
        {
          episode: 62,
          chapter: 137,
          value: {
            it: 'Al servizio di Battera per Greed Island; Biscuit offre di allenarlo',
            en: 'Playing Greed Island for Battera; Biscuit offers to train him',
          },
        },
        {
          episode: 63,
          chapter: 138,
          value: {
            it: 'Al servizio di Battera per Greed Island; allievo di Biscuit, si allena contro Binolt',
            en: 'Playing Greed Island for Battera; Biscuit’s pupil, training against Binolt',
          },
        },
        {
          episode: 64,
          chapter: 141,
          source: 'chapter',
          value: {
            it: 'Al servizio di Battera per Greed Island; allievo di Biscuit, si allena con i mostri e impara Ken',
            en: 'Playing Greed Island for Battera; Biscuit’s pupil, training against monsters and learning Ken',
          },
        },
        {
          episode: 64,
          chapter: 142,
          source: 'chapter',
          value: {
            it: 'Al servizio di Battera per Greed Island; allievo di Biscuit, impara a distribuire l’aura durante il combattimento',
            en: 'playing Greed Island for Battera; Biscuit’s pupil, learning to redistribute aura during combat',
          },
        },
        {
          episode: 64,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Al servizio di Battera per Greed Island; allievo di Biscuit, inizia gli esercizi per categoria di Nen',
            en: 'playing Greed Island for Battera; Biscuit’s pupil, beginning aura-category exercises',
          },
        },
        {
          episode: 64,
          chapter: 145,
          source: 'episode',
          value: {
            it: 'Al servizio di Battera per Greed Island; allievo di Biscuit, impara Ken, la distribuzione dell’aura durante il combattimento e gli esercizi per categoria di Nen',
            en: 'playing Greed Island for Battera; Biscuit’s pupil, learning Ken, aura distribution during combat and aura-category exercises',
          },
        },
        {
          episode: 65,
          chapter: 146,
          value: {
            it: 'Allievo di Biscuit; lascia Greed Island per ripetere l’Esame Hunter',
            en: 'Biscuit’s pupil; leaving Greed Island to retake the Hunter Exam',
          },
        },
        {
          episode: 66,
          chapter: 148,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; unico promosso del 288º Esame Hunter',
            en: 'Hunter Association, Hunter; sole successful applicant of the 288th Hunter Exam',
          },
        },
        {
          episode: 66,
          chapter: 150,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; raccoglie carte di Greed Island con Gon e Biscuit',
            en: 'Hunter Association, Hunter; collecting Greed Island cards with Gon and Biscuit',
          },
        },
        {
          episode: 66,
          chapter: 150,
          source: 'episode',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; raccoglie carte di Greed Island con Gon e Biscuit',
            en: 'Hunter Association, Hunter; collecting Greed Island cards with Gon and Biscuit',
          },
        },
        {
          episode: 67,
          chapter: 154,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; in un’alleanza di giocatori per impedire a Boomer di completare Greed Island',
            en: 'Hunter Association, Hunter; in a player alliance to stop the Bomber from clearing Greed Island',
          },
        },
        {
          episode: 68,
          chapter: 158,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; cerca nuovi compagni per la sfida sportiva di Greed Island e accetta l’aiuto di Hisoka',
            en: 'Hunter Association, Hunter; recruiting for Greed Island’s sports challenge and accepting Hisoka’s help',
          },
        },
        {
          episode: 69,
          chapter: 161,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; affronta la squadra di Razer in una partita di palla avvelenata',
            en: 'Hunter Association, Hunter; facing Razor’s team in a dodgeball match',
          },
        },
        {
          episode: 75,
          chapter: 184,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; ha completato Greed Island',
            en: 'Hunter Association, Hunter; has cleared Greed Island',
          },
        },
        {
          episode: 77,
          chapter: 186,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; si unisce con Gon alla ricerca di nuove specie di Kaito',
            en: 'Hunter Association, Hunter; joins Kite’s survey of new species with Gon',
          },
        },
        {
          episode: 79,
          chapter: 189,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; in NGL con Gon e la squadra di ricerca di Kaito',
            en: 'Hunter Association, Hunter; in NGL with Gon and Kite’s survey team',
          },
        },
        {
          episode: 85,
          chapter: 199,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; deve battere con Gon due avversari mandati da Netero prima di unirsi alla lotta contro le formichimere',
            en: 'Hunter Association, Hunter; must beat, with Gon, two opponents Netero has sent before joining the fight against the Chimera Ants',
          },
        },
        {
          episode: 86,
          chapter: 201,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; di nuovo allievo di Biscuit, si allena per battere Nackul e Schult',
            en: 'Hunter Association, Hunter; Biscuit’s pupil again, training to beat Knuckle and Shoot',
          },
        },
        {
          episode: 89,
          chapter: 210,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; allievo di Biscuit, dovrà lasciare Gon se non batte Schult',
            en: 'Hunter Association, Hunter; Biscuit’s pupil, must leave Gon if he cannot beat Shoot',
          },
        },
        {
          episode: 91,
          chapter: 214,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; protegge Gon per i 30 giorni senza Nen, poi lo lascerà',
            en: 'Hunter Association, Hunter; protects Gon for his 30 days without Nen, then means to leave him',
          },
        },
        {
          episode: 94,
          chapter: 219,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; protegge Gon per i 30 giorni senza Nen, poi lo lascerà; si è tolto l’ago di Illumi',
            en: 'Hunter Association, Hunter; protects Gon for his 30 days without Nen, then means to leave him; has pulled out Illumi’s needle',
          },
        },
        {
          episode: 95,
          chapter: 223,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; deve tenere Neferpito lontano dal re con Gon',
            en: 'Hunter Association, Hunter; is to keep Neferpitou away from the King with Gon',
          },
        },
        {
          episode: 147,
          chapter: 338,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter, Hunter; parte con sua sorella',
            en: 'Hunter Association, Hunter; leaves with his sister',
          },
        },
      ],
      origin: [
        {
          episode: 22,
          chapter: 39,
          place: 'kukuroo-mountain',
          value: {
            it: 'Monte Kucruu, dimora della famiglia',
            en: 'Kukuroo Mountain, family home',
          },
        },
      ],
    },
    'menchi': {
      relationships: hunterExamRelationships.menchi,
      chronicle: hunterExamChronicles.menchi,
      role: {
        it: 'Esaminatrice della seconda prova',
        en: 'Second Phase examiner',
      },
      log: {
        it: 'Aspetta gli aspiranti con Buhara nella riserva forestale di Visca. Si presenta come Hunter buongustaia: la seconda prova riguarda la cucina.',
        en: 'She waits for the applicants with Buhara in the Visca Forest Preserve. She introduces herself as a Gourmet Hunter: the Second Phase is about cooking.',
      },
      status: [{ episode: 6, chapter: 10, value: 'alive' }],
      affiliation: [
        // The Association is named only when its airship lands, chapter 12
        // and episode 6.
        {
          episode: 6,
          chapter: 10,
          source: 'chapter',
          value: {
            it: 'Esame Hunter, esaminatrice',
            en: 'Hunter Exam, examiner',
          },
        },
        {
          episode: 6,
          chapter: 12,
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
      ],
    },
    'buhara': {
      relationships: hunterExamRelationships.buhara,
      chronicle: hunterExamChronicles.buhara,
      role: {
        it: 'Esaminatore della seconda prova',
        en: 'Second Phase examiner',
      },
      log: {
        it: 'Esamina gli aspiranti insieme a Menci. Per il suo piatto chiede del maiale arrosto e li manda nella foresta a catturare i cinghiali che ci vivono.',
        en: 'He examines the applicants alongside Menchi. For his dish he asks for roast pork and sends them into the forest to catch the boars living there.',
      },
      status: [{ episode: 6, chapter: 10, value: 'alive' }],
      affiliation: [
        // The Association is named only when its airship lands, chapter 12
        // and episode 6.
        {
          episode: 6,
          chapter: 10,
          source: 'chapter',
          value: {
            it: 'Esame Hunter, esaminatore',
            en: 'Hunter Exam, examiner',
          },
        },
        {
          episode: 6,
          chapter: 12,
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
      ],
    },
    'netero': {
      // Chimera Ant (#2095): he fills the room with his aura before going
      // in to save the Queen, chapter 215 and episode 92, the first scene
      // the synopses show him using it in.
      nen: [{ episode: 92, chapter: 215, value: 'unknown' }],
      // Chimera Ant (#2147): the bodhisattva's palm strikes Pitou away,
      // chapter 264 and episode 111; then its First and Third Hands against
      // the King, chapters 288 and 290, both in episode 122, so the first is
      // the manga's alone; the Ninety-Ninth Hand, chapter 291 and episode
      // 125; and the Zero Hand, chapter 297 and episode 126.
      ability: [
        {
          episode: 111,
          chapter: 264,
          value: ['hundred-type-guanyin-bodhisattva'],
        },
        {
          episode: 122,
          chapter: 288,
          source: 'chapter',
          value: ['hundred-type-guanyin-bodhisattva', 'first-hand'],
        },
        {
          episode: 122,
          chapter: 290,
          value: [
            'hundred-type-guanyin-bodhisattva',
            'first-hand',
            'third-hand',
          ],
        },
        {
          episode: 125,
          chapter: 291,
          value: [
            'hundred-type-guanyin-bodhisattva',
            'first-hand',
            'third-hand',
            'ninety-ninth-hand',
          ],
        },
        {
          episode: 126,
          chapter: 297,
          value: [
            'hundred-type-guanyin-bodhisattva',
            'first-hand',
            'third-hand',
            'ninety-ninth-hand',
            'zero-hand',
          ],
        },
      ],
      relationships: [
        ...NETERO_ROWS,
        {
          episode: 85,
          chapter: 199,
          value: [
            NETERO_KILLUA,
            NETERO_GON,
            sharedRow(NETERO_ROWS, 'kurapika'),
            sharedRow(NETERO_ROWS, 'leorio-paradinight'),
            sharedRow(NETERO_ROWS, 'menchi'),
          ],
        },
        {
          episode: 126,
          chapter: 298,
          value: [
            {
              character: 'meruem',
              type: { it: 'Avversario', en: 'Opponent' },
              summary: {
                it: 'Affronta il re da solo. Alla fine gli rivela il nome che gli ha dato la regina e fa esplodere la bomba che porta con sé.',
                en: 'He fights the King alone. At the end he tells him the name the Queen gave him and detonates the bomb he carries.',
              },
            },
            NETERO_KILLUA,
            NETERO_GON,
            sharedRow(NETERO_ROWS, 'kurapika'),
            sharedRow(NETERO_ROWS, 'leorio-paradinight'),
          ],
        },
      ],
      chronicle: [
        ...hunterExamChronicles.netero,
        ...greedIslandReturningChronicles.netero,

        ...chimeraAntPhase2Chronicles.netero,

        ...chimeraAntPhase4Chronicles.netero,

        ...chimeraAntPhase5Chronicles.netero,
        ...kakinChronicles.netero,
      ],
      role: [
        {
          episode: 6,
          chapter: 12,
          value: {
            it: 'Presidente dell’Associazione Hunter',
            en: 'Chairman of the Hunter Association',
          },
        },
        {
          episode: 135,
          chapter: 318,
          value: {
            it: 'Ex presidente dell’Associazione Hunter',
            en: 'Former Chairman of the Hunter Association',
          },
        },
      ],
      log: {
        it: 'Arriva in dirigibile dopo che Menci ha bocciato tutti gli aspiranti. Le fa riconoscere di aver perso la calma e le propone di ripetere la prova, mostrando di persona come affrontarla.',
        en: 'He arrives by airship after Menchi has failed every applicant. He gets her to acknowledge that she lost her temper and proposes that she repeat the test, demonstrating how to attempt it herself.',
      },
      status: [
        { episode: 6, chapter: 12, value: 'alive' },
        { episode: 126, chapter: 298, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 6,
          chapter: 12,
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
        // The team's name is first said in chapter 194 and no episode
        // synopsis gives it, so the words describe it instead.
        {
          episode: 85,
          chapter: 199,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; guida la squadra inviata a sterminare le formichimere',
            en: 'Hunter Association; leads the team sent to exterminate the Chimera Ants',
          },
        },
        {
          episode: 92,
          chapter: 215,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; guida la squadra inviata a sterminare le formichimere; è andato a trovare una vecchia conoscenza',
            en: 'Hunter Association; leads the team sent to exterminate the Chimera Ants; has gone to see an old acquaintance',
          },
        },
        // He calls the team from East Gorteau and sets the matchups: the
        // King is his, chapter 223 / episode 95.
        {
          episode: 95,
          chapter: 223,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; guida la squadra inviata a sterminare le formichimere; affronterà il re di persona',
            en: 'Hunter Association; leads the team sent to exterminate the Chimera Ants; will face the King himself',
          },
        },
      ],
    },
  },
}

/** The exam’s early stages and the named characters of Trick Tower. */
export const hunterExam: HunterSaga = {
  name: earlyExam.name,
  entries: [...earlyExam.entries, ...trickTower.entries],
  dossiers: { ...earlyExam.dossiers, ...trickTower.dossiers },
}
