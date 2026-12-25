import type { Relationship } from '~/data/types'

import type { HunterSaga } from './saga'

type Dossier = HunterSaga['dossiers'][string]
type Link = Relationship
type Name = Record<'en' | 'it', string>

// One gate for the chapter 349 roster, one for the chapter 350 bodyguard hires.
const ROSTER = { episode: 148, chapter: 349, source: 'chapter' } as const
const HIRES = { episode: 148, chapter: 350, source: 'chapter' } as const
const ROYAL_FAMILY = { it: 'Famiglia reale di Cakin', en: 'Kakin royal family' }

const FATHER: Link = {
  character: 'nasubi-hui-guo-rou',
  type: { it: 'Padre', en: 'Father' },
  summary: {
    it: 'Il re è il padre dei quattordici principi.',
    en: 'The king is the father of all fourteen princes.',
  },
}

const HUSBAND: Link = {
  character: 'nasubi-hui-guo-rou',
  type: { it: 'Marito', en: 'Husband' },
  summary: {
    it: 'È una delle otto mogli legittime del re.',
    en: 'She is one of the king’s eight legal wives.',
  },
}

const SIBLING: Link = {
  character: 'tserriednich-hui-guo-rou',
  type: { it: 'Fratello o sorella', en: 'Sibling' },
  summary: {
    it: 'È un altro dei quattordici figli del re.',
    en: 'Is another of the king’s fourteen children.',
  },
}

function mother(character: string, name: Name): Link {
  return {
    character,
    type: { it: 'Madre', en: 'Mother' },
    summary: {
      it: `${name.it} è sua madre.`,
      en: `${name.en} is their mother.`,
    },
  }
}

function bodyguard(character: string, name: Name): Link {
  return {
    character,
    type: { it: 'Guardia del corpo', en: 'Bodyguard' },
    summary: {
      it: `${name.it} accetta il lavoro di scorta per il viaggio.`,
      en: `${name.en} takes the bodyguard job for the voyage.`,
    },
  }
}

function child(character: string, name: Name): Link {
  return {
    character,
    type: { it: 'Figlio o figlia', en: 'Child' },
    summary: {
      it: `Ha avuto ${name.it} dal re.`,
      en: `${name.en} is her child with the king.`,
    },
  }
}

/** A dated fact of this phase: manga-only, episode 148 only orders it. */
interface Dated {
  chapter: number
  episode: 148
  source: 'chapter'
}

function at(chapter: number): Dated {
  return { episode: 148, chapter, source: 'chapter' }
}

const BEYOND_TEAM = { it: 'Squadra di Beyond', en: 'Beyond’s team' }

const TEAM_LEADER: Link = {
  character: 'beyond-netero',
  type: { it: 'Capo della spedizione', en: 'Expedition leader' },
  summary: {
    it: 'Fa parte della squadra riunita per il viaggio di Beyond.',
    en: 'Belongs to the team assembled for Beyond’s voyage.',
  },
}

const HIRED_BEYOND: Link = {
  character: 'beyond-netero',
  type: { it: 'Capo della spedizione', en: 'Expedition leader' },
  summary: {
    it: 'Il re annuncia che Beyond guiderà la spedizione di Cakin.',
    en: 'The king announces that Beyond will lead Kakin’s expedition.',
  },
}

/** One of Beyond's team members, opened with the link that names them. */
function teamMember(chapter: number, log: Name, links: Link[]): Dossier {
  return {
    role: { it: 'Membro della spedizione', en: 'Expedition member' },
    log,
    affiliation: [{ ...at(chapter), value: BEYOND_TEAM }],
    status: [{ ...at(chapter), value: 'alive' }],
    relationships: [{ ...at(chapter), value: [TEAM_LEADER, ...links] }],
  }
}

// Usamen opens like the rest of the team; his 346 step is added in the dossiers.
const USAMEN = teamMember(
  343,
  {
    it: 'Si lancia contro Ging. Ging lo solleva e lo colpisce più volte, ma i colpi sono solo finte.',
    en: 'He rushes at Ging. Ging lifts him up and hits him several times, but the blows are only feints.',
  },
  [
    {
      character: 'ging-freecss',
      type: { it: 'Nuovo arrivato', en: 'Newcomer' },
      summary: {
        it: 'Usamen lo affronta, e Ging lo solleva da terra senza sforzo.',
        en: 'Usamen confronts him, and Ging lifts him off the ground with ease.',
      },
    },
  ],
)

/** A prince named in the chapter 349 roster, and their chapter 350 bodyguard. */
function prince(role: Name, mom: Link | undefined, guard?: Link): Dossier {
  const family = mom === undefined ? [FATHER, SIBLING] : [mom, FATHER, SIBLING]
  return {
    role,
    log: {
      it: 'I figli delle mogli legittime del re possono partecipare alla successione. Devono salire sulla nave e prendere parte alla cerimonia di partenza.',
      en: 'The children of the king’s legal wives may compete for the succession. They must board the ship and attend the departure ceremony.',
    },
    affiliation: [{ ...ROSTER, value: ROYAL_FAMILY }],
    status: [{ ...ROSTER, value: 'alive' }],
    relationships: [
      { ...ROSTER, value: family },
      ...(guard === undefined ? [] : [{ ...HIRES, value: [...family, guard] }]),
    ],
  }
}

/** A child of Sevanti, whose name the chapter 360 diagram prints (#1142). */
function sevantiChild(role: Name, guard: Link): Dossier {
  const base = prince(role, undefined, guard)
  return {
    ...base,
    relationships: [
      ...(base.relationships ?? []),
      {
        ...at(360),
        value: [
          mother('sevanti-hui-guo-rou', { it: 'Sevanchi', en: 'Sevanti' }),
          FATHER,
          SIBLING,
          guard,
        ],
      },
    ],
  }
}

/** One of the king's legal wives, named with her children at chapter 349. */
function queen(role: Name, children: Link[]): Dossier {
  return {
    role,
    log: {
      it: 'È una delle otto mogli legittime del re. I suoi figli possono partecipare alla successione.',
      en: 'She is one of the king’s eight legal wives. Her children may take part in the succession contest.',
    },
    affiliation: [{ ...ROSTER, value: ROYAL_FAMILY }],
    status: [{ ...ROSTER, value: 'alive' }],
    relationships: [{ ...ROSTER, value: [HUSBAND, ...children] }],
  }
}

/** Manga-only introductions; chapter 349 prints the fourteen-prince roster. */
export const KAKIN_PHASE_1: Pick<HunterSaga, 'dossiers' | 'entries'> = {
  entries: [
    {
      id: 'beyond-netero',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 340,
      source: 'chapter',
      name: { it: 'Beyond Netero', en: 'Beyond Netero' },
      summary: {
        it: 'Il figlio di Netero. Viene presentato come guida della spedizione di Cakin verso il Continente Oscuro.',
        en: 'Netero’s son. He is introduced as the leader of Kakin’s expedition to the Dark Continent.',
      },
      visual: { art: 'beyond-netero', tint: 'violet' },
    },
    {
      id: 'golem',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 347,
      source: 'chapter',
      name: { it: 'Golem', en: 'Golem' },
      summary: {
        it: 'Un mercenario della squadra di Beyond. Crea le armi usate dagli altri soldati.',
        en: 'A mercenary in Beyond’s team who creates the weapons used by the other soldiers.',
      },
      visual: { art: 'golem', tint: 'violet' },
    },
    {
      id: 'benjamin-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Benjamin Hoicoro', en: 'Benjamin Hui Guo Rou' },
      summary: {
        it: 'Primo principe di Cakin, uno dei quattordici figli del re.',
        en: 'First Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'benjamin-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'camilla-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Camilla Hoicoro', en: 'Camilla Hui Guo Rou' },
      summary: {
        it: 'Secondo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Second Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'camilla-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'zhang-lei-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Chowrai Hoicoro', en: 'Zhang Lei Hui Guo Rou' },
      summary: {
        it: 'Terzo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Third Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'zhang-lei-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'tserriednich-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 343,
      source: 'chapter',
      name: { it: 'Tserriednich Hoicoro', en: 'Tserriednich Hui Guo Rou' },
      summary: {
        it: 'Il quarto principe di Cakin. Mizaistom lo identifica come il proprietario di una collezione di occhi scarlatti.',
        en: 'The Fourth Prince of Kakin. Mizaistom identifies him as the owner of a collection of Scarlet Eyes.',
      },
      visual: { art: 'tserriednich-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'tubeppa-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Tsubeppa Hoicoro', en: 'Tubeppa Hui Guo Rou' },
      summary: {
        it: 'Quinto principe di Cakin, uno dei quattordici figli del re.',
        en: 'Fifth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'tubeppa-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'tyson-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Tyson Hoicoro', en: 'Tyson Hui Guo Rou' },
      summary: {
        it: 'Sesto principe di Cakin, uno dei quattordici figli del re.',
        en: 'Sixth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'tyson-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'luzurus-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Loozlus Hoicoro', en: 'Luzurus Hui Guo Rou' },
      summary: {
        it: 'Settimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Seventh Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'luzurus-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'sale-sale-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Saresare Hoicoro', en: 'Salé-salé Hui Guo Rou' },
      summary: {
        it: 'Ottavo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Eighth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'sale-sale-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'halkenburg-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Harkenburg Hoicoro', en: 'Halkenburg Hui Guo Rou' },
      summary: {
        it: 'Nono principe di Cakin, uno dei quattordici figli del re.',
        en: 'Ninth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'halkenburg-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'kacho-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Kachow Hoicoro', en: 'Kacho Hui Guo Rou' },
      summary: {
        it: 'Decimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Tenth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'kacho-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'fugetsu-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Fugetsu Hoicoro', en: 'Fugetsu Hui Guo Rou' },
      summary: {
        it: 'Undicesimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Eleventh Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'fugetsu-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'momoze-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Momoze Hoicoro', en: 'Momoze Hui Guo Rou' },
      summary: {
        it: 'Dodicesimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Twelfth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'momoze-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'marayam-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Marayam Hoicoro', en: 'Marayam Hui Guo Rou' },
      summary: {
        it: 'Tredicesimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Thirteenth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'marayam-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'woble-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Woble Hoicoro', en: 'Woble Hui Guo Rou' },
      summary: {
        it: 'Quattordicesimo principe di Cakin, uno dei quattordici figli del re.',
        en: 'Fourteenth Prince of Kakin, one of the king’s fourteen children.',
      },
      visual: { art: 'woble-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'izunavi',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 350,
      source: 'chapter',
      name: { it: 'Izunabi', en: 'Izunavi' },
      summary: {
        it: 'Il maestro di Nen di Kurapika. Accetta un lavoro di scorta per il viaggio di Cakin.',
        en: 'Kurapika’s Nen teacher. He takes a bodyguard job for Kakin’s voyage.',
      },
      visual: { art: 'izunavi', tint: 'violet' },
    },
    {
      id: 'unma-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Unma Hoicoro', en: 'Unma Hui Guo Rou' },
      summary: {
        it: 'Prima regina di Cakin, una delle otto mogli del re.',
        en: 'First Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'unma-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'duazul-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Duazul Hoicoro', en: 'Duazul Hui Guo Rou' },
      summary: {
        it: 'Seconda regina di Cakin, una delle otto mogli del re.',
        en: 'Second Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'duazul-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'tang-zhao-li-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Towchowrai Hoicoro', en: 'Tang Zhao Li Hui Guo Rou' },
      summary: {
        it: 'Terza regina di Cakin, una delle otto mogli del re.',
        en: 'Third Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'tang-zhao-li-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'katrono-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Katrono Hoicoro', en: 'Katrono Hui Guo Rou' },
      summary: {
        it: 'Quarta regina di Cakin, una delle otto mogli del re.',
        en: 'Fourth Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'katrono-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'swinko-swinko-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Swinko-swinko Hoicoro', en: 'Swinko-swinko Hui Guo Rou' },
      summary: {
        it: 'Quinta regina di Cakin, una delle otto mogli del re.',
        en: 'Fifth Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'swinko-swinko-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'seiko-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Seiko Hoicoro', en: 'Seiko Hui Guo Rou' },
      summary: {
        it: 'Sesta regina di Cakin, una delle otto mogli del re.',
        en: 'Sixth Queen of Kakin, one of the king’s eight wives.',
      },
      visual: { art: 'seiko-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'zigg-zoldyck',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 344,
      source: 'chapter',
      name: { it: 'Zigg Zoldick', en: 'Zigg Zoldyck' },
      summary: {
        it: 'Un membro della famiglia Zoldick che accompagna Netero in una spedizione al Continente Oscuro.',
        en: 'A member of the Zoldyck family who accompanies Netero on an expedition to the Dark Continent.',
      },
      visual: { art: 'zigg-zoldyck', tint: 'violet' },
    },
    {
      id: 'curly',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 346,
      source: 'chapter',
      name: { it: 'Curly', en: 'Curly' },
      summary: {
        it: 'Un professore della squadra di Beyond. Sfida Ging nella conoscenza di una lingua antica.',
        en: 'A professor in Beyond’s team who challenges Ging’s knowledge of an ancient language.',
      },
      visual: { art: 'curly', tint: 'violet' },
    },
    {
      id: 'mark',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 345,
      source: 'chapter',
      name: { it: 'Mark', en: 'Mark' },
      summary: {
        it: 'Un assistente del quarto principe di Cakin che invita due donne nel suo hotel.',
        en: 'An assistant to the Fourth Prince of Kakin who invites two women to his hotel.',
      },
      visual: { art: 'mark', tint: 'violet' },
    },
    // #1141: the deferred phase-1 names, each at the scene the owner checked
    // (owner-accepted, 2026-11-28; VIZ page not viewed).
    {
      id: 'nasubi-hui-guo-rou',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 340,
      source: 'chapter',
      name: { it: 'Naisubi Hoicoro', en: 'Nasubi Hui Guo Rou' },
      summary: {
        it: 'Il re di Cakin. In un video annuncia che il viaggio verso il Continente Oscuro partirà dal suo paese.',
        en: 'The King of Kakin. In a video he announces that the voyage to the Dark Continent will start from his country.',
      },
      visual: { art: 'nasubi-hui-guo-rou', tint: 'violet' },
    },
    {
      id: 'marione',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 343,
      source: 'chapter',
      name: { it: 'Marione', en: 'Marione' },
      summary: {
        it: 'Una ragazza della squadra di Beyond. Ging la indica come la più forte del gruppo.',
        en: 'A girl in Beyond’s team. Ging singles her out as the strongest of the group.',
      },
      visual: { art: 'marione', tint: 'violet' },
    },
    {
      id: 'usamen',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 343,
      source: 'chapter',
      name: { it: 'Usamen', en: 'Usamen' },
      summary: {
        it: 'Un membro della squadra di Beyond. Si lancia contro Ging, che lo solleva da terra prima che possa fare qualcosa.',
        en: 'A member of Beyond’s team. He rushes at Ging, who lifts him off the ground before he can do anything.',
      },
      visual: { art: 'usamen', tint: 'violet' },
    },
    {
      id: 'pairo',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 344,
      source: 'chapter',
      name: { it: 'Pairo', en: 'Pairo' },
      summary: {
        it: 'Un ragazzo del clan dei Kurata che Kurapika ricorda. Non è più vivo.',
        en: 'A boy of the Kurta clan whom Kurapika remembers. He is no longer alive.',
      },
      visual: { art: 'pairo', tint: 'violet' },
    },
    {
      id: 'muherr',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 346,
      source: 'chapter',
      name: { it: 'Muherr', en: 'Muherr' },
      summary: {
        it: 'Il mercenario che guida i soldati della squadra di Beyond. Non si fida di Ging.',
        en: 'The mercenary who leads the soldiers of Beyond’s team. He does not trust Ging.',
      },
      visual: { art: 'muherr', tint: 'violet' },
    },
    {
      id: 'pekotero',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 346,
      source: 'chapter',
      name: { it: 'Pekotero', en: 'Pekotero' },
      summary: {
        it: 'Un membro della squadra di Beyond che ha accettato il denaro di Ging.',
        en: 'A member of Beyond’s team who has taken Ging’s money.',
      },
      visual: { art: 'pekotero', tint: 'violet' },
    },
    {
      id: 'mascher',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 347,
      source: 'chapter',
      name: { it: 'Mascher', en: 'Mascher' },
      summary: {
        it: 'Un membro della squadra di Beyond. Muherr gli chiede cosa pensa di Ging.',
        en: 'A member of Beyond’s team. Muherr asks him what he thinks of Ging.',
      },
      visual: { art: 'mascher', tint: 'violet' },
    },
    {
      id: 'nugui',
      kind: 'character',
      revealedAtEpisode: 148,
      revealedAtChapter: 349,
      source: 'chapter',
      name: { it: 'Nugui', en: 'Nugui' },
      summary: {
        it: 'Il maggiordomo del re di Cakin. Spiega al quarto principe le regole della successione.',
        en: 'The King of Kakin’s butler. He explains the rules of the succession to the Fourth Prince.',
      },
      visual: { art: 'nugui', tint: 'violet' },
    },
  ],
  dossiers: {
    'benjamin-hui-guo-rou': {
      ...prince(
        { it: 'Primo principe di Cakin', en: 'First Prince of Kakin' },
        mother('unma-hui-guo-rou', { it: 'Unma', en: 'Unma' }),
      ),
      // His Ken stops Camilla's bullets, and Benjamin Baton shows the two
      // abilities he has inherited from Vincent and Musse, chapter 373
      // (#2162).
      ability: [
        { ...at(373), value: ['benjamin-baton', 'air-blow', 'secret-window'] },
      ],
      nen: [{ ...at(373), value: 'unknown' }],
    },
    'camilla-hui-guo-rou': {
      ...prince(
        { it: 'Secondo principe di Cakin', en: 'Second Prince of Kakin' },
        mother('duazul-hui-guo-rou', { it: 'Duazul', en: 'Duazul' }),
      ),
      // Arrested and put in solitary confinement (373); after the trial she is
      // back in her quarters, only watched (376, #1157).
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 373, value: 'captured' },
        { ...ROSTER, chapter: 376, value: 'alive' },
      ],
      // Cat's Name brings her back after Musse shoots her, chapter 373
      // (#2162).
      ability: [{ ...at(373), value: ['cats-name'] }],
      nen: [{ ...at(373), value: 'unknown' }],
    },
    'zhang-lei-hui-guo-rou': prince(
      { it: 'Terzo principe di Cakin', en: 'Third Prince of Kakin' },
      mother('tang-zhao-li-hui-guo-rou', {
        it: 'Towchowrai',
        en: 'Tang Zhao Li',
      }),
    ),
    'tserriednich-hui-guo-rou': {
      ability: [{ ...at(385), value: ['laplace-devil'] }],
      role: { it: 'Quarto principe di Cakin', en: 'Fourth Prince of Kakin' },
      log: {
        it: 'Mizaistom mostra la sua immagine a Kurapika. Ha trovato il proprietario degli occhi durante i controlli sui passeggeri della spedizione.',
        en: 'Mizaistom shows Kurapika his picture. He found the owner of the eyes while checking the expedition’s passengers.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 343,
          source: 'chapter',
          value: { it: 'Famiglia reale di Cakin', en: 'Kakin royal family' },
        },
      ],
      status: [
        { episode: 148, chapter: 343, source: 'chapter', value: 'alive' },
      ],
      // After two hours of meditation he moves his aura at will in Theta's
      // first lesson, chapter 366 (#2097).
      // The water of his divination boils and turns foul: a Specialist,
      // chapter 376 (#2162).
      nen: [
        { ...at(366), value: 'unknown' },
        { ...at(376), value: 'specialist' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 349,
          source: 'chapter',
          value: [
            {
              character: 'unma-hui-guo-rou',
              type: { it: 'Madre', en: 'Mother' },
              summary: { it: 'Unma è sua madre.', en: 'Unma is their mother.' },
            },
            FATHER,
            {
              character: 'woble-hui-guo-rou',
              type: { it: 'Fratello o sorella', en: 'Sibling' },
              summary: {
                it: 'È un altro dei quattordici figli del re.',
                en: 'Is another of the king’s fourteen children.',
              },
            },
          ],
        },
      ],
    },
    'tubeppa-hui-guo-rou': prince(
      { it: 'Quinto principe di Cakin', en: 'Fifth Prince of Kakin' },
      mother('duazul-hui-guo-rou', { it: 'Duazul', en: 'Duazul' }),
    ),
    'tyson-hui-guo-rou': prince(
      { it: 'Sesto principe di Cakin', en: 'Sixth Prince of Kakin' },
      mother('katrono-hui-guo-rou', { it: 'Katrono', en: 'Katrono' }),
      bodyguard('izunavi', { it: 'Izunabi', en: 'Izunavi' }),
    ),
    'luzurus-hui-guo-rou': prince(
      { it: 'Settimo principe di Cakin', en: 'Seventh Prince of Kakin' },
      mother('duazul-hui-guo-rou', { it: 'Duazul', en: 'Duazul' }),
      bodyguard('basho', { it: 'Basho', en: 'Basho' }),
    ),
    'sale-sale-hui-guo-rou': {
      ...prince(
        { it: 'Ottavo principe di Cakin', en: 'Eighth Prince of Kakin' },
        mother('swinko-swinko-hui-guo-rou', {
          it: 'Swinko-swinko',
          en: 'Swinko-swinko',
        }),
      ),
      // Killed by Yushohi’s ability (382, #1136).
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 382, value: 'deceased' },
      ],
    },
    'halkenburg-hui-guo-rou': {
      ...prince(
        { it: 'Nono principe di Cakin', en: 'Ninth Prince of Kakin' },
        mother('duazul-hui-guo-rou', { it: 'Duazul', en: 'Duazul' }),
      ),
      // Taken into custody by a special task force (389, #1157); his body dies
      // in the Tier 3 hospital and the ship is told (404, #1138).
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 389, value: 'captured' },
        { ...ROSTER, chapter: 404, value: 'deceased' },
      ],
      // His aura forms the bow of Grimmel the Dissonance against Shikaku,
      // chapter 382 (#2162).
      ability: [{ ...at(382), value: ['grimmel-the-dissonance'] }],
      nen: [{ ...at(382), value: 'unknown' }],
    },
    'kacho-hui-guo-rou': {
      ...prince(
        { it: 'Decimo principe di Cakin', en: 'Tenth Prince of Kakin' },
        mother('seiko-hui-guo-rou', { it: 'Seiko', en: 'Seiko' }),
        bodyguard('melody', { it: 'Melody', en: 'Melody' }),
      ),
      // Dies escaping with Fugetsu (383, #1136); the figure beside Fugetsu afterwards is her Nen beast.
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 383, value: 'deceased' },
      ],
      // Her Guardian Spirit Beast's Without You takes her form when she
      // dies, chapter 383 (#2162). The beast is parasitic Nen, so she has no
      // Nen row (#2097).
      ability: [{ ...at(383), value: ['without-you'] }],
    },
    'fugetsu-hui-guo-rou': {
      ...prince(
        { it: 'Undicesimo principe di Cakin', en: 'Eleventh Prince of Kakin' },
        mother('seiko-hui-guo-rou', { it: 'Seiko', en: 'Seiko' }),
      ),
      // Her Guardian Spirit Beast's door, Magical Worm, first appears to her
      // at 374 (named at 383, #2162). The beast is parasitic Nen, so she has
      // no Nen row (#2097).
      ability: [{ ...at(374), value: ['magical-worm'] }],
    },
    'momoze-hui-guo-rou': {
      ...sevantiChild(
        { it: 'Dodicesimo principe di Cakin', en: 'Twelfth Prince of Kakin' },
        bodyguard('hanzo', { it: 'Hanzo', en: 'Hanzo' }),
      ),
      // Suffocated in her room in chapter 368 (phase 2, #1135).
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 368, value: 'deceased' },
      ],
    },
    'marayam-hui-guo-rou': sevantiChild(
      { it: 'Tredicesimo principe di Cakin', en: 'Thirteenth Prince of Kakin' },
      bodyguard('biscuit-krueger', { it: 'Biscuit', en: 'Biscuit' }),
    ),
    'woble-hui-guo-rou': {
      ...prince(
        {
          it: 'Quattordicesimo principe di Cakin',
          en: 'Fourteenth Prince of Kakin',
        },
        undefined,
        bodyguard('kurapika', { it: 'Kurapika', en: 'Kurapika' }),
      ),
      // Her mother is named only when Kurapika meets her at 350 (#1141).
      relationships: [
        { ...ROSTER, value: [FATHER, SIBLING] },
        {
          ...HIRES,
          value: [
            mother('oito-hui-guo-rou', { it: 'Oito', en: 'Oito' }),
            FATHER,
            SIBLING,
            bodyguard('kurapika', { it: 'Kurapika', en: 'Kurapika' }),
          ],
        },
      ],
      // The baby in Room 1014 is Oito’s nephew; she does not know where her
      // daughter is (412, #1138).
      status: [
        { ...ROSTER, value: 'alive' },
        { ...ROSTER, chapter: 412, value: 'missing' },
      ],
    },
    'beyond-netero': {
      nen: [{ ...at(401), value: 'unknown' }],
      role: { it: 'Capo della spedizione', en: 'Expedition leader' },
      log: {
        it: 'Nel video annuncia che accoglierà chiunque voglia partecipare al viaggio. I membri dello Zodiaco non sapevano che Netero avesse un figlio.',
        en: 'In the video he invites anyone who wants to join the voyage. The Zodiacs did not know Netero had a son.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 340,
          source: 'chapter',
          value: { it: 'Spedizione di Cakin', en: 'Kakin expedition' },
        },
      ],
      status: [
        { episode: 148, chapter: 340, source: 'chapter', value: 'alive' },
        { episode: 148, chapter: 341, source: 'chapter', value: 'captured' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 340,
          source: 'chapter',
          value: [
            {
              character: 'netero',
              type: { it: 'Padre', en: 'Father' },
              summary: {
                it: 'Il re presenta Beyond come figlio del precedente presidente dell’Associazione Hunter.',
                en: 'The king introduces Beyond as the son of the Hunter Association’s former chairman.',
              },
            },
            {
              character: 'pariston-hill',
              type: { it: 'Membro della spedizione', en: 'Expedition member' },
              summary: {
                it: 'Pariston si trova con i suoi collaboratori quando Beyond parla del viaggio.',
                en: 'Pariston stands with his associates as Beyond speaks about the voyage.',
              },
            },
          ],
        },
        {
          episode: 148,
          chapter: 341,
          source: 'chapter',
          value: [
            {
              character: 'netero',
              type: { it: 'Padre', en: 'Father' },
              summary: {
                it: 'Il re presenta Beyond come figlio del precedente presidente dell’Associazione Hunter.',
                en: 'The king introduces Beyond as the son of the Hunter Association’s former chairman.',
              },
            },
            {
              character: 'pariston-hill',
              type: { it: 'Membro della spedizione', en: 'Expedition member' },
              summary: {
                it: 'Pariston si trova con i suoi collaboratori quando Beyond parla del viaggio.',
                en: 'Pariston stands with his associates as Beyond speaks about the voyage.',
              },
            },
            {
              character: 'cheadle-yorkshire',
              type: {
                it: 'Presidente a cui si consegna',
                en: 'Chairman he surrenders to',
              },
              summary: {
                it: 'Beyond si presenta allo Zodiaco e chiede di annunciare la sua cattura.',
                en: 'Beyond appears before the Zodiacs and asks them to announce his capture.',
              },
            },
          ],
        },
      ],
    },
    'golem': {
      role: { it: 'Mercenario della spedizione', en: 'Expedition mercenary' },
      log: {
        it: 'Dice a Ging che i compagni usano il nome Golem e rifiuta altre domande su chi ci sia dentro. Le sue armi sparano i proiettili prodotti da un altro utilizzatore di Nen.',
        en: 'Tells Ging that the comrades use the name Golem and refuses further questions about who is inside. Its weapons fire bullets produced by another Nen user.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 347,
          source: 'chapter',
          value: {
            it: 'Squadra di Beyond, unità Stone Wall',
            en: 'Beyond’s team, Stone Wall unit',
          },
        },
      ],
      status: [
        { episode: 148, chapter: 347, source: 'chapter', value: 'alive' },
      ],
      // It conjures the guns of Muherr's men and the heavy gun on its own
      // shoulder, chapter 347 (#2097). Ging calls it a symbiotic-type user,
      // which is not a Nen type.
      nen: [{ ...at(347), value: 'unknown' }],
      relationships: [
        {
          episode: 148,
          chapter: 347,
          source: 'chapter',
          value: [
            {
              character: 'beyond-netero',
              type: { it: 'Capo della spedizione', en: 'Expedition leader' },
              summary: {
                it: 'Fa parte della squadra riunita per il viaggio di Beyond.',
                en: 'Belongs to the team assembled for Beyond’s voyage.',
              },
            },
            {
              character: 'ging-freecss',
              type: { it: 'Nuovo numero due', en: 'New number two' },
              summary: {
                it: 'Ging esamina il funzionamento delle sue armi e accetta che gli ordini sul campo restino ai soldati.',
                en: 'Ging examines how its weapons work and accepts that battlefield orders remain with the soldiers.',
              },
            },
          ],
        },
      ],
    },
    'izunavi': {
      // He sees the small Nen beasts on their shoulders, chapter 372 (#2154).
      // His lessons to Kurapika, chapter 83, come before his record opens.
      nen: [{ ...at(372), value: 'unknown' }],
      role: {
        it: 'Maestro di Nen e guardia del corpo',
        en: 'Nen teacher and bodyguard',
      },
      log: {
        it: 'Kurapika lo riunisce con altri Hunter per cercare informazioni sul quarto principe. Viene assunto dal sesto principe.',
        en: 'Kurapika brings him together with other Hunters to seek information about the Fourth Prince. The Sixth Prince hires him.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          value: { it: 'Scorta di Tyson', en: 'Tyson’s bodyguards' },
        },
      ],
      status: [
        { episode: 148, chapter: 350, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          value: [
            {
              character: 'kurapika',
              type: { it: 'Allievo', en: 'Student' },
              summary: {
                it: 'Kurapika gli chiede di prendere parte al lavoro di scorta.',
                en: 'Kurapika asks him to take part in the bodyguard assignment.',
              },
            },
            {
              character: 'tyson-hui-guo-rou',
              type: { it: 'Datore di lavoro', en: 'Employer' },
              summary: {
                it: 'Il sesto principe lo assume per il viaggio.',
                en: 'The Sixth Prince hires him for the voyage.',
              },
            },
          ],
        },
      ],
    },
    'unma-hui-guo-rou': queen(
      { it: 'Prima regina di Cakin', en: 'First Queen of Kakin' },
      [
        child('benjamin-hui-guo-rou', { it: 'Benjamin', en: 'Benjamin' }),
        child('tserriednich-hui-guo-rou', {
          it: 'Tserriednich',
          en: 'Tserriednich',
        }),
      ],
    ),
    'duazul-hui-guo-rou': queen(
      { it: 'Seconda regina di Cakin', en: 'Second Queen of Kakin' },
      [
        child('camilla-hui-guo-rou', { it: 'Camilla', en: 'Camilla' }),
        child('tubeppa-hui-guo-rou', { it: 'Tsubeppa', en: 'Tubeppa' }),
        child('luzurus-hui-guo-rou', { it: 'Loozlus', en: 'Luzurus' }),
        child('halkenburg-hui-guo-rou', { it: 'Harkenburg', en: 'Halkenburg' }),
      ],
    ),
    'tang-zhao-li-hui-guo-rou': queen(
      { it: 'Terza regina di Cakin', en: 'Third Queen of Kakin' },
      [child('zhang-lei-hui-guo-rou', { it: 'Chowrai', en: 'Zhang Lei' })],
    ),
    'katrono-hui-guo-rou': queen(
      { it: 'Quarta regina di Cakin', en: 'Fourth Queen of Kakin' },
      [child('tyson-hui-guo-rou', { it: 'Tyson', en: 'Tyson' })],
    ),
    'swinko-swinko-hui-guo-rou': queen(
      { it: 'Quinta regina di Cakin', en: 'Fifth Queen of Kakin' },
      [child('sale-sale-hui-guo-rou', { it: 'Saresare', en: 'Salé-salé' })],
    ),
    'seiko-hui-guo-rou': queen(
      { it: 'Sesta regina di Cakin', en: 'Sixth Queen of Kakin' },
      [
        child('kacho-hui-guo-rou', { it: 'Kachow', en: 'Kacho' }),
        child('fugetsu-hui-guo-rou', { it: 'Fugetsu', en: 'Fugetsu' }),
      ],
    ),
    'zigg-zoldyck': {
      role: {
        it: 'Compagno di spedizione di Netero',
        en: 'Netero’s expedition companion',
      },
      log: {
        it: 'Ging racconta il viaggio di Netero, Linne e Zigg. I tre si trovano davanti a creature molto più grandi di loro.',
        en: 'Ging recounts Netero, Linne and Zigg’s journey. The three face creatures much larger than themselves.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 344,
          source: 'chapter',
          factions: ['zoldyck-family'],
          value: { it: 'Famiglia Zoldick', en: 'Zoldyck family' },
        },
      ],
      status: [
        { episode: 148, chapter: 344, source: 'chapter', value: 'unknown' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 344,
          source: 'chapter',
          value: [
            {
              character: 'netero',
              type: {
                it: 'Compagno di spedizione',
                en: 'Expedition companion',
              },
              summary: {
                it: 'Partecipa con lui al viaggio di cui Ging racconta.',
                en: 'He joins him on the journey Ging describes.',
              },
            },
            {
              character: 'linne-horsdoeuvre',
              type: {
                it: 'Compagna di spedizione',
                en: 'Expedition companion',
              },
              summary: {
                it: 'Linne viaggia con lui e Netero nel Continente Oscuro.',
                en: 'Linne travels with him and Netero in the Dark Continent.',
              },
            },
          ],
        },
      ],
    },
    'curly': {
      role: {
        it: 'Professore universitario e Hunter a contratto',
        en: 'University professor and Temp Hunter',
      },
      log: {
        it: 'Perde la gara linguistica contro Ging e accetta il suo denaro, destinandolo a un fondo per borse di studio.',
        en: 'He loses the language contest against Ging and accepts his money, directing it to a scholarship fund.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 346,
          source: 'chapter',
          value: {
            it: 'Università di Varvard, squadra di Beyond',
            en: 'Varvard University, Beyond’s team',
          },
        },
      ],
      status: [
        { episode: 148, chapter: 346, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 346,
          source: 'chapter',
          value: [
            {
              character: 'beyond-netero',
              type: { it: 'Capo della spedizione', en: 'Expedition leader' },
              summary: {
                it: 'Fa parte della squadra di specialisti riunita per il suo viaggio.',
                en: 'He belongs to the team of specialists assembled for his voyage.',
              },
            },
            {
              character: 'ging-freecss',
              type: { it: 'Vincitore della sfida', en: 'Contest winner' },
              summary: {
                it: 'Ging lo batte nella gara e gli trasferisce il denaro promesso.',
                en: 'Ging beats him in the contest and transfers the promised money.',
              },
            },
          ],
        },
      ],
    },
    'mark': {
      role: { it: 'Assistente personale', en: 'Personal assistant' },
      log: {
        it: 'Il principe lo chiama dopo l’incontro e gli ordina di trovare altre due donne.',
        en: 'The prince calls him after the meeting and orders him to find two more women.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 345,
          source: 'chapter',
          value: {
            it: 'Personale di Tserriednich',
            en: 'Tserriednich’s staff',
          },
        },
      ],
      status: [
        { episode: 148, chapter: 345, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 345,
          source: 'chapter',
          value: [
            {
              character: 'tserriednich-hui-guo-rou',
              type: { it: 'Datore di lavoro', en: 'Employer' },
              summary: {
                it: 'Invita le donne a incontrare il principe e riceve i suoi ordini al telefono.',
                en: 'He invites the women to meet the prince and receives his orders over the phone.',
              },
            },
          ],
        },
      ],
    },
    'nasubi-hui-guo-rou': {
      role: { it: 'Re di Cakin', en: 'King of Kakin' },
      log: {
        it: 'Nel video mostrato allo Zodiaco annuncia la spedizione verso il Continente Oscuro e presenta Beyond Netero come chi la guiderà.',
        en: 'In the video shown to the Zodiacs he announces the expedition to the Dark Continent and presents Beyond Netero as its leader.',
      },
      affiliation: [{ ...at(340), value: ROYAL_FAMILY }],
      status: [{ ...at(340), value: 'alive' }],
      relationships: [
        { ...at(340), value: [HIRED_BEYOND] },
        // An editorial five: every prince and queen links back to him.
        {
          ...ROSTER,
          value: [
            HIRED_BEYOND,
            {
              character: 'unma-hui-guo-rou',
              type: { it: 'Moglie', en: 'Wife' },
              summary: {
                it: 'Unma è la prima delle sue otto mogli legittime.',
                en: 'Unma is the first of his eight legal wives.',
              },
            },
            {
              character: 'benjamin-hui-guo-rou',
              type: { it: 'Figlio o figlia', en: 'Child' },
              summary: {
                it: 'Benjamin è il primo dei suoi quattordici figli.',
                en: 'Benjamin is the first of his fourteen children.',
              },
            },
            {
              character: 'tserriednich-hui-guo-rou',
              type: { it: 'Figlio o figlia', en: 'Child' },
              summary: {
                it: 'Tserriednich, il quarto principe, è uno dei suoi quattordici figli.',
                en: 'Tserriednich, the Fourth Prince, is one of his fourteen children.',
              },
            },
            {
              character: 'nugui',
              type: { it: 'Maggiordomo', en: 'Butler' },
              summary: {
                it: 'Nugui è il suo maggiordomo personale.',
                en: 'Nugui is his personal butler.',
              },
            },
          ],
        },
      ],
    },
    'marione': {
      ...teamMember(
        343,
        {
          it: 'Ging chiede chi sia il più forte della stanza e guarda lei, seduta in un angolo.',
          en: 'Ging asks who is the strongest in the room and looks at her, sitting in a corner.',
        },
        [
          {
            character: 'ging-freecss',
            type: { it: 'Nuovo arrivato', en: 'Newcomer' },
            summary: {
              it: 'Ging la indica come la più forte della squadra.',
              en: 'Ging singles her out as the strongest in the team.',
            },
          },
        ],
      ),
      // She takes her battle stance when two of the team decide to fight
      // Ging, chapter 344; at 343 she only sits in a corner (#2097).
      nen: [{ ...at(344), value: 'unknown' }],
    },
    'usamen': {
      ...USAMEN,
      relationships: [
        ...(USAMEN.relationships ?? []),
        {
          ...at(346),
          value: [
            TEAM_LEADER,
            {
              character: 'ging-freecss',
              type: { it: 'Numero due', en: 'Number two' },
              summary: {
                it: 'Quando Muherr vuole cacciare Ging, Usamen lo difende.',
                en: 'When Muherr wants Ging gone, Usamen speaks up for him.',
              },
            },
            {
              character: 'muherr',
              type: { it: 'Capo dei soldati', en: 'Head of the soldiers' },
              summary: {
                it: 'Interrompe Muherr per dirgli che Ging non sta dalla parte dell’Associazione.',
                en: 'He interrupts Muherr to tell him that Ging is not on the Association’s side.',
              },
            },
          ],
        },
      ],
    },
    'pairo': {
      role: {
        it: 'Amico d’infanzia di Kurapika',
        en: 'Kurapika’s childhood friend',
      },
      log: {
        it: 'Kurapika guarda la foto del quarto principe e ripensa a Pairo. Kurapika stesso non ha più una casa né nessuno che lo aspetti.',
        en: 'Kurapika looks at the Fourth Prince’s photo and thinks of Pairo. Kurapika himself has no home left and no one waiting for him.',
      },
      affiliation: [
        { ...at(344), value: { it: 'Clan dei Kurata', en: 'Kurta clan' } },
      ],
      status: [{ ...at(344), value: 'deceased' }],
      relationships: [
        {
          ...at(344),
          value: [
            {
              character: 'kurapika',
              type: { it: 'Amico d’infanzia', en: 'Childhood friend' },
              summary: {
                it: 'Kurapika pensa a lui mentre si prepara a recuperare gli ultimi occhi scarlatti.',
                en: 'Kurapika thinks of him as he prepares to recover the last Scarlet Eyes.',
              },
            },
          ],
        },
      ],
    },
    'muherr': {
      role: {
        it: 'Capo dei mercenari della spedizione',
        en: 'Expedition mercenary leader',
      },
      log: {
        it: 'Torna con i suoi soldati e trova Ging nella base. Lo prende per una spia dell’Associazione e gli dice di andarsene.',
        en: 'He returns with his soldiers and finds Ging at the base. He takes him for an Association spy and tells him to leave.',
      },
      affiliation: [{ ...at(346), value: BEYOND_TEAM }],
      status: [{ ...at(346), value: 'alive' }],
      relationships: [
        {
          ...at(346),
          value: [
            TEAM_LEADER,
            {
              character: 'ging-freecss',
              type: { it: 'Presunta spia', en: 'Suspected spy' },
              summary: {
                it: 'Non crede che Ging voglia aiutare Beyond, e i suoi soldati chiedono che lui o Pariston lasci la squadra.',
                en: 'He does not believe Ging wants to help Beyond, and his soldiers demand that he or Pariston leave the team.',
              },
            },
            {
              character: 'pariston-hill',
              type: { it: 'Compagno di squadra', en: 'Teammate' },
              summary: {
                it: 'I suoi soldati chiedono che Pariston o Ging lasci la squadra.',
                en: 'His soldiers demand that Pariston or Ging leave the team.',
              },
            },
          ],
        },
        {
          ...at(347),
          value: [
            TEAM_LEADER,
            {
              character: 'ging-freecss',
              type: { it: 'Numero due', en: 'Number two' },
              summary: {
                it: 'Accetta Ging come numero due quando il denaro va a una fondazione. Sul campo gli ordini restano suoi.',
                en: 'He accepts Ging as number two once the money goes to a foundation. On the battlefield, the orders stay his.',
              },
            },
            {
              character: 'golem',
              type: { it: 'Soldato', en: 'Soldier' },
              summary: {
                it: 'Presenta Golem a Ging.',
                en: 'He introduces Golem to Ging.',
              },
            },
            {
              character: 'mascher',
              type: { it: 'Compagno di squadra', en: 'Teammate' },
              summary: {
                it: 'Chiede a Mascher cosa pensa di Ging.',
                en: 'He asks Mascher what he thinks of Ging.',
              },
            },
            {
              character: 'pariston-hill',
              type: { it: 'Compagno di squadra', en: 'Teammate' },
              summary: {
                it: 'Pariston gli conferma che chi torna alla base accetterà Ging.',
                en: 'Pariston tells him that those returning to the base will accept Ging.',
              },
            },
          ],
        },
      ],
    },
    'pekotero': teamMember(
      346,
      {
        it: 'Fa i complimenti a Ging per aver battuto Curly, un professore di Varvard, nella gara sulla lingua antica.',
        en: 'He compliments Ging on beating Curly, a Varvard professor, in the ancient-language contest.',
      },
      [
        {
          character: 'ging-freecss',
          type: { it: 'Numero due', en: 'Number two' },
          summary: {
            it: 'Ha accettato il denaro di Ging e gioca con lui.',
            en: 'He has taken Ging’s money and plays games with him.',
          },
        },
      ],
    ),
    'mascher': teamMember(
      347,
      {
        it: 'All’inizio pensava che Ging volesse solo creare problemi. Dopo averlo sentito parlare di Netero e del Continente Oscuro, riconosce che la sua guida ha dei meriti.',
        en: 'At first he thought Ging only wanted to stir up trouble. After hearing him talk about Netero and the Dark Continent, he grants that his lead has merits.',
      },
      [
        {
          character: 'ging-freecss',
          type: { it: 'Numero due', en: 'Number two' },
          summary: {
            it: 'Riconosce che la guida di Ging ha dei meriti.',
            en: 'He grants that Ging’s lead has merits.',
          },
        },
        {
          character: 'muherr',
          type: { it: 'Capo dei soldati', en: 'Head of the soldiers' },
          summary: {
            it: 'Muherr gli chiede cosa pensa di Ging.',
            en: 'Muherr asks him what he thinks of Ging.',
          },
        },
        {
          character: 'marione',
          type: { it: 'Compagna di squadra', en: 'Teammate' },
          summary: {
            it: 'Insieme a lei era pronto a combattere se la squadra fosse finita nel caos.',
            en: 'Together with her, he was ready to fight if the team fell into disorder.',
          },
        },
      ],
    ),
    'nugui': {
      role: { it: 'Maggiordomo del re', en: 'The king’s butler' },
      log: {
        it: 'Spiega a Tserriednich che solo i figli delle mogli legittime che salgono sulla nave possono partecipare. Poi tiene l’urna per la sua cerimonia.',
        en: 'He tells Tserriednich that only the children of the legal wives who board the ship may compete. Then he holds the urn for his ceremony.',
      },
      affiliation: [
        {
          ...ROSTER,
          value: { it: 'Personale del re', en: 'The king’s staff' },
        },
      ],
      status: [{ ...ROSTER, value: 'alive' }],
      relationships: [
        {
          ...ROSTER,
          value: [
            {
              character: 'nasubi-hui-guo-rou',
              type: { it: 'Re che serve', en: 'King he serves' },
              summary: {
                it: 'È il maggiordomo personale del re.',
                en: 'He is the king’s personal butler.',
              },
            },
            {
              character: 'tserriednich-hui-guo-rou',
              type: { it: 'Principe', en: 'Prince' },
              summary: {
                it: 'Gli spiega le regole della successione e tiene l’urna mentre ci versa il sangue.',
                en: 'He explains the succession rules to him and holds the urn as he drops his blood in.',
              },
            },
          ],
        },
      ],
    },
  },
}
