import type { ArtId } from '~/data/series/hunter-x-hunter/art'
import type { Relationship } from '~/data/types'
import type { HunterGroup } from '~/i18n/dictionaries/hunter-x-hunter/groups'
import type { CharacterStatus } from '~/lib/view/records'

import type { HunterSaga } from './saga'

/** A character's dossier in this series. */
export type Dossier = HunterSaga['dossiers'][string]
/** A record of this series. */
type Entry = HunterSaga['entries'][number]
/** A text in both languages. */
export type Name = Record<'en' | 'it', string>

/** A manga-only date: episode 148 only orders it. */
export interface MangaDate {
  chapter: number
  episode: 148
  source: 'chapter'
}

/** A dated fact of this phase: manga-only, episode 148 only orders it. */
export function at(chapter: number): MangaDate {
  return { episode: 148, chapter, source: 'chapter' }
}

/** One exchange of a selection. */
export function link(
  character: string,
  type: Name,
  summary: Name,
): Relationship {
  return { character, type, summary }
}

/** One record of the phase: its gate, its first facts and its exchanges. */
export interface Filing {
  affiliation: Name
  chapter: number
  /** The groups the affiliation names. */
  factions?: HunterGroup[]
  id: ArtId
  /** Dated changes after the gate. */
  later?: Pick<Dossier, 'ability' | 'nen' | 'status'>
  links: Relationship[]
  /** The chapter of its exchanges, when it is later than the gate. */
  met?: number
  name: Name
  role: Name
  status?: CharacterStatus
  summary: Name
}

export const BENJAMIN_ARMY = {
  it: 'Esercito privato di Benjamin',
  en: 'Benjamin’s private army',
}
export const BENJAMIN_SOLDIER = {
  it: 'Soldato privato di Benjamin',
  en: 'Benjamin’s private soldier',
}
export const GUARDED = { it: 'Principe che sorveglia', en: 'Prince he guards' }
export const COMMANDER = { it: 'Comandante', en: 'Commander' }
const ZHANG_LEI_GUARDS = { it: 'Guardie di Chowrai', en: 'Zhang Lei’s guards' }
const LENT_GUARD = {
  it: 'Guardia prestata al quattordicesimo principe',
  en: 'Guard lent to the Fourteenth Prince',
}
const LENT_BY = { it: 'Principe che lo ha prestato', en: 'Prince who lent him' }

/**
 * Chapters 401–420, the last phase of Kakin (#1138). Every gate is an
 * explicit naming scene in the phase inventory,
 * `docs/content-provenance/hunter-x-hunter-kakin-phase-5.md`, or, for the
 * records #1142 moved earlier (Bill, Balsamilco, Hashito, Sakata), in phase
 * 2's, for those #1143 moved (Cleapatro, Coventoba, Hinrigh, Morena), in
 * phase 3's, and for Kanjidol, moved by #1144, in phase 4's.
 */
const FILINGS: Filing[] = [
  {
    // Named when Kurapika meets her at 350, a phase-1 scene (#1141); the
    // chapter 349 roster prints only Woble's name beside her.
    id: 'oito-hui-guo-rou',
    chapter: 350,
    name: { it: 'Oito Hoicoro', en: 'Oito Hui Guo Rou' },
    summary: {
      it: 'Ottava regina di Cakin, una delle otto mogli del re. Assume Kurapika per proteggere lei e Woble.',
      en: 'Eighth Queen of Kakin, one of the king’s eight wives. She hires Kurapika to protect her and Woble.',
    },
    role: { it: 'Ottava regina di Cakin', en: 'Eighth Queen of Kakin' },
    affiliation: { it: 'Famiglia reale di Cakin', en: 'Kakin royal family' },
    links: [
      link(
        'nasubi-hui-guo-rou',
        { it: 'Marito', en: 'Husband' },
        {
          it: 'È una delle otto mogli legittime del re.',
          en: 'She is one of the king’s eight legal wives.',
        },
      ),
      link(
        'woble-hui-guo-rou',
        { it: 'Figlio o figlia', en: 'Child' },
        {
          it: 'Ha avuto Woble dal re.',
          en: 'Woble is her child with the king.',
        },
      ),
      link(
        'kurapika',
        { it: 'Guardia del corpo', en: 'Bodyguard' },
        {
          it: 'Assume Kurapika per proteggere lei e Woble durante il viaggio.',
          en: 'She hires Kurapika to protect her and Woble on the voyage.',
        },
      ),
    ],
    // Detained under martial law until the real Woble is found (#1159).
    later: {
      status: [
        { ...at(350), value: 'alive' },
        { ...at(415), value: 'captured' },
      ],
      // Kurapika lends her Little Eye, which she first uses on a cockroach,
      // chapter 367; he tells her that it has woken her own Nen, chapter
      // 369 (#2097).
      ability: [{ ...at(367), value: ['little-eye'] }],
      nen: [{ ...at(369), value: 'unknown' }],
    },
  },
  {
    id: 'makaha',
    chapter: 401,
    name: { it: 'Makaha', en: 'Makaha' },
    summary: {
      it: 'Una soldatessa di Cakin, sorellastra di Longhi. Scopre che i figli di Beyond portano una maledizione che si attiva alla loro morte.',
      en: 'A Kakin soldier and Longhi’s half-sister. She finds out that Beyond’s children carry a curse that is released when they die.',
    },
    role: { it: 'Soldatessa di Cakin', en: 'Kakin soldier' },
    affiliation: { it: 'Esercito di Cakin', en: 'Kakin military' },
    links: [
      link(
        'longhi',
        { it: 'Sorellastra', en: 'Half-sister' },
        {
          it: 'Longhi racconta a Kurapika che è stata Makaha a scoprire il segno che hanno in comune.',
          en: 'Longhi tells Kurapika that Makaha found the seal they share.',
        },
      ),
      link(
        'beyond-netero',
        { it: 'Padre biologico', en: 'Biological father' },
        {
          it: 'È una dei figli che Beyond ha fatto crescere da coppie di ufficiali.',
          en: 'She is one of the children Beyond had raised by couples of officers.',
        },
      ),
    ],
  },
  {
    // Named at 366, when Zhang Lei sends him to Kurapika (#1142).
    id: 'hashito',
    chapter: 366,
    met: 402,
    name: { it: 'Hashito', en: 'Hashito' },
    summary: {
      it: 'Una guardia di Chowrai. Il principe lo manda con Sakata ad aiutare Kurapika a proteggere Woble.',
      en: 'One of Zhang Lei’s guards. The prince sends him and Sakata to help Kurapika guard Woble.',
    },
    role: LENT_GUARD,
    affiliation: ZHANG_LEI_GUARDS,
    links: [
      link('zhang-lei-hui-guo-rou', LENT_BY, {
        it: 'Tenftory chiede a Chowrai di lasciare Hashito e Sakata al quattordicesimo principe.',
        en: 'Tenftory asks Zhang Lei to leave Hashito and Sakata with the Fourteenth Prince.',
      }),
    ],
  },
  {
    // Named at 366, when Zhang Lei sends him to Kurapika (#1142).
    id: 'sakata',
    chapter: 366,
    met: 402,
    name: { it: 'Sakata', en: 'Sakata' },
    summary: {
      it: 'Una guardia di Chowrai. Il principe lo manda con Hashito ad aiutare Kurapika a proteggere Woble.',
      en: 'One of Zhang Lei’s guards. The prince sends him and Hashito to help Kurapika guard Woble.',
    },
    role: LENT_GUARD,
    affiliation: ZHANG_LEI_GUARDS,
    links: [
      link('zhang-lei-hui-guo-rou', LENT_BY, {
        it: 'Tenftory chiede a Chowrai che Sakata e Hashito continuino a sostenere Woble.',
        en: 'Tenftory asks Zhang Lei for Sakata and Hashito to keep supporting Woble.',
      }),
    ],
  },
  {
    id: 'musse',
    chapter: 366,
    met: 402,
    name: { it: 'Musse', en: 'Musse' },
    summary: {
      it: 'Ascolta Camilla di nascosto.',
      en: 'He listens in on Camilla’s conversation.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Benjamin chiede a Kaiser a che punto è la ricerca di Musse.',
        en: 'Benjamin asks Kaiser how the search for Musse is going.',
      }),
    ],
    later: {
      status: [
        { ...at(366), value: 'alive' },
        { ...at(373), value: 'deceased' },
      ],
      // He overhears Camilla through her door with the owl of Secret Window
      // on his shoulder, chapter 366 (#2097).
      ability: [{ ...at(366), value: ['secret-window'] }],
      nen: [{ ...at(366), value: 'unknown' }],
    },
  },
  {
    // Named at 363, when Benjamin sends for him (#1142).
    id: 'balsamilco',
    later: { nen: [{ ...at(417), value: 'unknown' }] },
    chapter: 363,
    met: 403,
    name: { it: 'Balsamilco', en: 'Balsamilco' },
    summary: {
      it: 'Il capitano delle guardie di Benjamin. Gli consiglia pazienza, perché Benjamin non vede le bestie di Nen.',
      en: 'The captain of Benjamin’s guards. He advises Benjamin to be patient, since Benjamin cannot see the Nen beasts.',
    },
    role: {
      it: 'Capitano delle guardie di Benjamin',
      en: 'Captain of Benjamin’s guards',
    },
    affiliation: BENJAMIN_ARMY,
    links: [
      link(
        'halkenburg-hui-guo-rou',
        { it: 'Avversario in tribunale', en: 'Opponent in court' },
        {
          it: 'È l’attore nella causa contro Harkenburg. L’anima del principe entra nel suo corpo.',
          en: 'He is the plaintiff in the case against Halkenburg. The prince’s soul enters his body.',
        },
      ),
    ],
  },
  {
    id: 'worio-bay',
    chapter: 403,
    name: { it: 'Worio Bay', en: 'Worio Bay' },
    summary: {
      it: 'Un dipendente dell’Ufficio di Giustizia con il segno a forma di piuma di Harkenburg sulla mano. Dice a Kaiser che il principe morirà presto.',
      en: 'A Justice Bureau staff member with Halkenburg’s feather-shaped mark on his hand. He tells Kaiser that the prince will die soon.',
    },
    role: {
      it: 'Dipendente dell’Ufficio di Giustizia',
      en: 'Justice Bureau staff member',
    },
    affiliation: {
      it: 'Ufficio di Giustizia di Cakin',
      en: 'Kakin Justice Bureau',
    },
    links: [
      link(
        'kaiser',
        {
          it: 'Funzionario che lo interroga',
          en: 'Official who questions him',
        },
        {
          it: 'Kaiser lo interroga sullo svenimento, e lui gli riferisce il messaggio di Harkenburg.',
          en: 'Kaiser questions him about his fainting, and he passes on Halkenburg’s message.',
        },
      ),
      link(
        'halkenburg-hui-guo-rou',
        { it: 'Principe che lo ha segnato', en: 'Prince who marked him' },
        {
          it: 'Harkenburg gli ha detto di raccontare tutto a Kaiser se lui avesse parlato del Nen.',
          en: 'Halkenburg told him to tell Kaiser everything if Kaiser raised Nen himself.',
        },
      ),
    ],
  },
  {
    id: 'vict',
    chapter: 404,
    name: { it: 'Vict', en: 'Vict' },
    summary: {
      it: 'Un soldato di Benjamin assegnato a Harkenburg. Gli uomini del principe hanno provato su di lui il loro potere.',
      en: 'One of Benjamin’s soldiers, posted with Halkenburg. The prince’s men tested their ability on him.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('halkenburg-hui-guo-rou', GUARDED, {
        it: 'Harkenburg ricorda di aver provato il suo potere su Vict prima di colpire Balsamilco.',
        en: 'Halkenburg recalls testing his ability on Vict before he struck Balsamilco.',
      }),
    ],
  },
  {
    id: 'shikaku',
    chapter: 382,
    met: 404,
    name: { it: 'Shikaku', en: 'Shikaku' },
    summary: {
      it: 'Un soldato di Benjamin assegnato a Harkenburg. Tenta di fermare la freccia del principe.',
      en: 'One of Benjamin’s soldiers, posted with Halkenburg. He tries to stop the prince’s arrow.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('halkenburg-hui-guo-rou', GUARDED, {
        it: 'Harkenburg spiega il suo potere a partire dalla prova fatta con Shikaku e Sumidori.',
        en: 'Halkenburg explains his ability from the test with Shikaku and Sumidori.',
      }),
    ],
    later: {
      // Culdcept, his card of aura against Halkenburg's arrow, chapter 382
      // (#2162). He is told a Manipulator only at 388.
      ability: [{ ...at(382), value: ['culdcept'] }],
      nen: [
        { ...at(382), value: 'unknown' },
        { ...at(388), value: 'manipulator' },
      ],
      status: [
        { ...at(382), value: 'alive' },
        { ...at(386), value: 'deceased' },
      ],
    },
  },
  {
    id: 'sumidori',
    chapter: 386,
    met: 404,
    name: { it: 'Sumidori', en: 'Sumidori' },
    summary: {
      it: 'Uno degli uomini di Harkenburg. La sua mente ha occupato il corpo di Shikaku durante la prova del potere del principe.',
      en: 'One of Halkenburg’s men. His mind took over Shikaku’s body in the test of the prince’s ability.',
    },
    role: { it: 'Soldato di Harkenburg', en: 'Halkenburg’s soldier' },
    affiliation: { it: 'Uomini di Harkenburg', en: 'Halkenburg’s men' },
    links: [
      link(
        'shikaku',
        { it: 'Corpo che ha occupato', en: 'Body he took over' },
        {
          it: 'Dopo che il corpo di Shikaku si spara, il corpo di Sumidori si sveglia e recita il numero di matricola di Shikaku.',
          en: 'After Shikaku’s body shoots itself, Sumidori’s body wakes and recites Shikaku’s service number.',
        },
      ),
    ],
  },
  {
    // Named at 371, when Sakata calls her (#1143).
    id: 'cleapatro',
    chapter: 371,
    met: 404,
    name: { it: 'Cleapatro', en: 'Cleapatro' },
    summary: {
      it: 'Presiede la Corte suprema della nave. Respinge la richiesta di Sakata di accusare la regina Seiko e manda un investigatore a sorvegliare la sua stanza per 72 ore.',
      en: 'The ship’s Supreme Magistrate. She turns down Sakata’s request to charge Queen Seiko and sends an investigator to watch her room for 72 hours.',
    },
    role: { it: 'Giudice della Corte suprema', en: 'Supreme Magistrate' },
    affiliation: { it: 'Corte suprema di Cakin', en: 'Kakin Supreme Court' },
    links: [
      link(
        'benjamin-hui-guo-rou',
        { it: 'Parte in causa', en: 'Party to the case' },
        {
          it: 'Benjamin fa sapere alla Corte che le accuse sono ritirate, così le guardie di Harkenburg possono raggiungerlo.',
          en: 'Benjamin has the court told that the charges are dropped, so Halkenburg’s guards can join him.',
        },
      ),
    ],
  },
  {
    // Named at 378, as the Xi-Yu underboss (#1143).
    id: 'hinrigh',
    later: {
      ability: [{ ...at(390), value: ['biohazard'] }],
      nen: [{ ...at(390), value: 'conjurer' }],
    },
    chapter: 378,
    name: { it: 'Hinrigh', en: 'Hinrigh' },
    summary: {
      it: 'Il vicecapo degli Xi-Yu. Guida la ricerca di Hisoka da parte della famiglia.',
      en: 'The Xi-Yu underboss. He leads the family’s search for Hisoka.',
    },
    role: { it: 'Vicecapo degli Xi-Yu', en: 'Xi-Yu underboss' },
    affiliation: { it: 'Famiglia Xi-Yu', en: 'Xi-Yu Family' },
    factions: ['xi-yu-family'],
    met: 406,
    links: [
      link(
        'zakuro-custard',
        { it: 'Sottoposto', en: 'Subordinate' },
        {
          it: 'Spiega a Zakuro che la Lynch che lo ha svegliato era un’impostora e promette di vendicarla.',
          en: 'He tells Zakuro that the Lynch who woke him was an impostor and promises to avenge her.',
        },
      ),
    ],
  },
  {
    // Named at 378, as the Heil-Ly boss in Room 302 (#1143).
    id: 'morena',
    chapter: 378,
    name: { it: 'Morena', en: 'Morena' },
    summary: {
      it: 'La giovane capa degli Heil-Ly. Con un bacio trasmette la sua capacità di Nen, Contagion, ai ventidue membri che la seguono.',
      en: 'The young head of the Heil-Ly. With a kiss, she passes her Nen ability, Contagion, to the twenty-two members who follow her.',
    },
    role: { it: 'Capo degli Heil-Ly', en: 'Heil-Ly boss' },
    affiliation: { it: 'Famiglia Heil-Ly', en: 'Heil-Ly Family' },
    factions: ['heil-ly-family'],
    met: 407,
    links: [
      link(
        'borksen',
        { it: 'Prigioniera da reclutare', en: 'Captive she recruits' },
        {
          it: 'Quando Borksen si sveglia nel rifugio, le propone un gioco di carte per decidere se unirsi agli Heil-Ly.',
          en: 'When Borksen wakes in the hideout, she offers her a card game to decide whether she joins the Heil-Ly.',
        },
      ),
    ],
    // Contagion, passed with a kiss at her gate, chapter 378 (#2162). She
    // is told a Specialist only at 408.
    later: {
      ability: [{ ...at(378), value: ['contagion'] }],
      nen: [
        { ...at(378), value: 'unknown' },
        { ...at(408), value: 'specialist' },
      ],
    },
  },
  {
    id: 'risnorth',
    chapter: 405,
    name: { it: 'Risnorth', en: 'Risnorth' },
    summary: {
      it: 'Il presidente di Mom’s Help, un’associazione benefica per i bambini. Un notiziario sulla nave ricorda i dieci anni dal suo omicidio.',
      en: 'The chairman of Mom’s Help, a charity for children. A newscast on the ship marks ten years since his murder.',
    },
    role: {
      it: 'Presidente di un’associazione benefica',
      en: 'Charity chairman',
    },
    affiliation: { it: 'Mom’s Help', en: 'Mom’s Help' },
    status: 'deceased',
    links: [],
  },
  {
    id: 'onior',
    chapter: 378,
    met: 410,
    name: { it: 'Onior', en: 'Onior' },
    summary: {
      it: 'Il capo degli Xi-Yu cerca Hisoka prima che lo trovi la Brigata Fantasma.',
      en: 'The Xi-Yu boss wants to find Hisoka before the Phantom Troupe does.',
    },
    role: { it: 'Capo degli Xi-Yu', en: 'Xi-Yu boss' },
    affiliation: { it: 'Famiglia Xi-Yu', en: 'Xi-Yu Family' },
    factions: ['xi-yu-family'],
    links: [
      link(
        'zhang-lei-hui-guo-rou',
        {
          it: 'Principe passato per la sua residenza',
          en: 'Prince who crossed through his residence',
        },
        {
          it: 'Un soldato riferisce che Chowrai è passato al secondo livello dall’interno della sua residenza.',
          en: 'A soldier reports that Zhang Lei crossed to Tier 2 from inside his residence.',
        },
      ),
    ],
    // The soldiers take the Xi-Yu and Cha-R bosses to the Ministry of Justice (417).
    later: {
      status: [
        { ...at(378), value: 'alive' },
        { ...at(417), value: 'captured' },
      ],
    },
  },
  {
    id: 'kako',
    chapter: 411,
    name: { it: 'Kako', en: 'Kako' },
    summary: {
      it: 'Una delle guardie di Camilla. La capitana delle guardie chiede a Fukataki che Kako prenda il suo posto.',
      en: 'One of Camilla’s guards. The captain of the guards asks Fukataki to have Kako take over from her.',
    },
    role: { it: 'Guardia di Camilla', en: 'Camilla’s guard' },
    affiliation: { it: 'Guardie di Camilla', en: 'Camilla’s guards' },
    links: [
      link(
        'fukataki',
        { it: 'Maggiordoma', en: 'Majordomo' },
        {
          it: 'Fukataki dovrà dire a Kako di prendere il posto della capitana.',
          en: 'Fukataki is to tell Kako to take over from the captain.',
        },
      ),
    ],
  },
  {
    // Named at 360, when Kurapika asks him about parasite-type Nen (#1142).
    id: 'bill',
    chapter: 360,
    met: 412,
    name: { it: 'Bill', en: 'Bill' },
    summary: {
      it: 'Un Hunter che protegge Woble e Oito con Kurapika. Spiega che il Nen di tipo parassita si nutre dell’aura di chi lo ospita, e rifiuta di dimettersi.',
      en: 'A Hunter who guards Woble and Oito with Kurapika. He explains that parasite-type Nen feeds on its host’s aura, and refuses to resign.',
    },
    role: { it: 'Guardia del corpo di Woble', en: 'Woble’s bodyguard' },
    affiliation: { it: 'Associazione Hunter', en: 'Hunter Association' },
    factions: ['hunter-association'],
    links: [
      link(
        'kurapika',
        { it: 'Collega di scorta', en: 'Fellow bodyguard' },
        {
          it: 'Sussurra a Kurapika ciò che ha notato nella pronuncia di Oito.',
          en: 'He whispers to Kurapika what he noticed in Oito’s pronunciation.',
        },
      ),
    ],
    // His Ken stops Vincent's bullets, chapter 364. He is told an Enhancer
    // only at chapter 388 (#2097).
    later: {
      ability: [{ ...at(388), value: ['erigeron'] }],
      nen: [
        { ...at(364), value: 'unknown' },
        { ...at(388), value: 'enhancer' },
      ],
    },
  },
  {
    id: 'shimanu',
    chapter: 412,
    name: { it: 'Shimanu', en: 'Shimanu' },
    summary: {
      it: 'La domestica della regina Oito. Corregge Kurapika: il suo nome è Shimanu, non Shimano.',
      en: 'Queen Oito’s maid. She tells Kurapika that her name is Shimanu, not Shimano.',
    },
    role: { it: 'Domestica della regina Oito', en: 'Queen Oito’s maid' },
    affiliation: {
      it: 'Personale della regina Oito',
      en: 'Queen Oito’s staff',
    },
    links: [
      link(
        'oito-hui-guo-rou',
        { it: 'Datrice di lavoro', en: 'Employer' },
        {
          it: 'Serve Oito nella stanza 1014 e prepara i pasti del bambino.',
          en: 'She serves Oito in Room 1014 and prepares the baby’s meals.',
        },
      ),
    ],
  },
  {
    id: 'rihan',
    chapter: 374,
    met: 413,
    name: { it: 'Rihan', en: 'Rihan' },
    summary: {
      it: 'Studia come il fumo della bestia di Saresare agisce sulle guardie.',
      en: 'He studies how Salé-salé’s beast uses smoke to influence the guards.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Benjamin ordina di mandarlo se i principi non arrivano nella stanza 1001 entro le 14:30.',
        en: 'Benjamin orders him sent in if the princes have not reached Room 1001 by 2:30 p.m.',
      }),
    ],
    // He describes Predator at 374 and first conjures it at 381 (#2162).
    later: {
      ability: [{ ...at(381), value: ['predator'] }],
      nen: [{ ...at(381), value: 'unknown' }],
    },
  },
  {
    id: 'saquelle',
    later: { nen: [{ ...at(415), value: 'unknown' }] },
    chapter: 413,
    name: { it: 'Saquelle', en: 'Saquelle' },
    summary: {
      it: 'Un soldato di Benjamin assegnato a Marayam. Benjamin gli affida il principe, che nessuno sa dove sia.',
      en: 'One of Benjamin’s soldiers, posted with Marayam. Benjamin leaves the missing prince to him.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Benjamin gli lascia il compito di trovare Marayam.',
        en: 'Benjamin leaves the matter of Marayam’s whereabouts to him.',
      }),
    ],
  },
  {
    // Named at 386, when Benjamin has Balsamilco send for him (#1144).
    id: 'kanjidol',
    chapter: 386,
    met: 414,
    name: { it: 'Kanjidol', en: 'Kanjidol' },
    summary: {
      it: 'Un soldato di Benjamin assegnato a Loozlus. Quando Shikaku si spara davanti alla porta del principe, Benjamin lo fa chiamare perché racconti che cosa è successo.',
      en: 'One of Benjamin’s soldiers, posted with Luzurus. When Shikaku shoots himself at the prince’s door, Benjamin sends for him to report what happened.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    // Tied up by Ridge once martial law begins (415).
    later: {
      nen: [{ ...at(414), value: 'unknown' }],
      status: [
        { ...at(386), value: 'alive' },
        { ...at(415), value: 'captured' },
      ],
    },
    links: [
      link('luzurus-hui-guo-rou', GUARDED, {
        it: 'Uccide le guardie di Loozlus nelle stanze della servitù prima della legge marziale.',
        en: 'He kills Luzurus’ guards in the servants’ quarters before martial law.',
      }),
    ],
  },
  {
    // Named at 374, in his caption as he hands over the coin (#1143).
    id: 'coventoba',
    later: { nen: [{ ...at(417), value: 'unknown' }] },
    chapter: 374,
    met: 417,
    name: { it: 'Coventoba', en: 'Coventoba' },
    summary: {
      it: 'Un soldato di Benjamin assegnato a Chowrai. Raccoglie una moneta caduta dalla bocca della bestia del principe e gliela porge, senza dire da dove venga.',
      en: 'One of Benjamin’s soldiers, posted with Zhang Lei. He picks up a coin that falls from the mouth of the prince’s beast and hands it over, without saying where it came from.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('zhang-lei-hui-guo-rou', GUARDED, {
        it: 'La bestia di Chowrai lo ha manipolato.',
        en: 'Zhang Lei’s beast manipulated him.',
      }),
    ],
  },
]

/** A filing's dossier: role, log, opening facts and its one selection. */
function dossierOf(filing: Filing): Dossier {
  const opened = at(filing.chapter)
  return {
    role: filing.role,
    log: filing.summary,
    affiliation: [
      {
        ...opened,
        ...(filing.factions !== undefined && { factions: filing.factions }),
        value: filing.affiliation,
      },
    ],
    status: [{ ...opened, value: filing.status ?? 'alive' }],
    ...(filing.links.length > 0 && {
      relationships: [
        { ...at(filing.met ?? filing.chapter), value: filing.links },
      ],
    }),
    ...filing.later,
  }
}

/** A filing's record: a manga-only character, at episode 148. */
function entryOf({ id, chapter, name, summary }: Filing): Entry {
  return {
    id,
    kind: 'character',
    source: 'chapter',
    revealedAtEpisode: 148,
    revealedAtChapter: chapter,
    name,
    summary,
    visual: { art: id, tint: 'violet' },
  }
}

/** The records and dossiers of a list of filings. */
export function filedAll(
  filings: Filing[],
): Pick<HunterSaga, 'dossiers' | 'entries'> {
  return {
    entries: filings.map((filing) => entryOf(filing)),
    dossiers: Object.fromEntries(
      filings.map((filing) => [filing.id, dossierOf(filing)]),
    ),
  }
}

export const KAKIN_PHASE_5 = filedAll(FILINGS)
