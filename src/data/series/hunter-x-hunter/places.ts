import type { PlaceDossier } from '~/data/types'

import { CHIMERA_ANT_PLACES } from './records/chimera-ant-places'
import { ELECTION_PLACES } from './records/election-places'
import { GREED_ISLAND_PLACES } from './records/greed-island'
import { HEAVENS_ARENA_PLACES } from './records/heavens-arena'
import { KAKIN_PHASE_4_PLACES } from './records/kakin-phase-4'
import { KAKIN_PLACES } from './records/kakin-places'
import type { HunterVocabulary } from './records/saga'
import { TRICK_TOWER_PLACES } from './records/trick-tower'
import { YORKNEW_CITY_PLACES } from './records/yorknew-city'
import { ZOLDYCK_PLACES } from './records/zoldyck-places'

/**
 * The log entry of every Hunter x Hunter place, by the place's id, in its own
 * words (`../placeWords`). The Hunter Exam (#760), Heavens Arena (#896),
 * Yorknew City (#900), Greed Island (#904), Chimera Ant (#908), Election
 * (#912) and Kakin (#916).
 */
export const PLACE_DOSSIERS: Record<string, PlaceDossier<HunterVocabulary>> = {
  ...TRICK_TOWER_PLACES,
  ...ZOLDYCK_PLACES,
  ...HEAVENS_ARENA_PLACES,
  ...YORKNEW_CITY_PLACES,
  ...GREED_ISLAND_PLACES,
  ...CHIMERA_ANT_PLACES,
  ...ELECTION_PLACES,
  ...KAKIN_PLACES,
  ...KAKIN_PHASE_4_PLACES,
  'zevil-island': {
    form: 'island',
    region: 'islands',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'Le due metà coperte di foresta, unite da una striscia di terra',
      en: 'Two forested halves joined by a strip of land',
    },
    log: {
      it: 'La barca lascia gli aspiranti sull’isola a intervalli di due minuti. Hanno una settimana per raccogliere sei punti con le targhette e tornare al luogo dello sbarco.',
      en: 'The boat leaves the applicants on the island at two-minute intervals. They have one week to collect six points in badges and return to the landing site.',
    },
    filedHere: ['khara'],
  },
  'whale-island': {
    form: 'island',
    region: 'islands',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'L’isola a forma di balena, vista dal mare',
      en: 'The whale-shaped island, seen from the sea',
    },
    log: {
      it: 'Un’isola tranquilla di barche da pesca, con un porto, un paese e alle spalle la foresta dove Gon pesca e gioca. Il giorno in cui parte per l’esame, tutto il paese scende al porto a salutarlo.',
      en: 'A quiet island of fishing boats, with a harbour, a town and the forest behind it where Gon fishes and plays. On the day he leaves for the exam, the whole town comes down to the harbour to see him off.',
    },
    filedHere: ['gon-freecss', 'mito-freecss', 'noko', 'kon', 'kite'],
    visits: [
      // Gon home with Killua, ch 64 and episode 37.
      {
        episode: 37,
        chapter: 64,
        value: {
          it: 'Gon torna a casa con Killua. Nella foresta gli propone di viaggiare insieme mentre cerca suo padre.',
          en: 'Gon comes home with Killua. In the forest he suggests they travel together while he looks for his father.',
        },
      },
      // Gon back with Mito, ch 345; no episode adapts it.
      {
        episode: 148,
        chapter: 345,
        source: 'chapter',
        value: {
          it: 'Gon torna da Myto senza poter più usare il Nen. A cena lei gli chiede se gli dispiace non essere partito con Ging.',
          en: 'Gon goes back to Mito, no longer able to use Nen. At dinner she asks if he is sorry he could not go with Ging.',
        },
      },
    ],
  },
  'dolle-harbor': {
    form: 'port',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'L’albero solitario sulla collina dietro la città',
      en: 'The lone tree on the hill behind the town',
    },
    log: {
      it: 'Il capitano fa sbarcare qui Gon, Kurapika e Leorio e indica a Gon un albero solitario sulla collina, dalla parte opposta alla città dell’esame. Quasi tutti gli aspiranti prendono l’autobus, che però non arriva mai. Sulla strada per l’albero, in una via deserta, una vecchia li ferma con un quiz che non ha una risposta giusta.',
      en: 'The captain sets Gon, Kurapika and Leorio ashore here and points Gon to a lone tree on the hill, away from the exam city. Most applicants take the bus, which never gets there. On the way to the tree an old woman stops them in an empty street with a quiz that has no right answer.',
    },
    // The Kiriko live in a house under the tree outside the town (ch 4).
    filedHere: ['kiriko'],
    visits: [
      // Elena sends Killua here, ch 146 and episode 65.
      {
        episode: 65,
        chapter: 146,
        value: {
          it: 'Killua esce da Greed Island e arriva qui per andare all’esame da Hunter.',
          en: 'Killua leaves Greed Island and arrives here on his way to the Hunter Exam.',
        },
      },
      // Out of the game, ch 185. Episode 75 does not name the harbour.
      {
        episode: 75,
        chapter: 185,
        source: 'chapter',
        value: {
          it: 'Gon, Killua e Biscuit escono da Greed Island con tre carte. Biscuit prende la sua gemma, poi Gon e Killua ripartono da qui usando una carta.',
          en: 'Gon, Killua and Biscuit leave Greed Island with three cards. Biscuit takes her gem, then Gon and Killua set off from here with a card.',
        },
      },
    ],
  },
  'zaban-city': {
    form: 'city',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'Il piccolo ristorante accanto al grattacielo',
      en: 'The small restaurant beside the high-rise',
    },
    log: {
      it: 'Gon, Kurapika e Leorio arrivano a Zapan con il loro navigatore. Lui si ferma davanti a un grattacielo, poi indica invece il piccolo ristorante lì accanto. Dentro fa un’ordinazione convenuta, e vengono mandati in una saletta sul retro. La saletta è un ascensore: il navigatore augura loro buona fortuna, dice di cercarlo di nuovo l’anno prossimo e se ne va, e la stanza scende di cento piani sotto terra. Durante la discesa Leorio e Kurapika capiscono che il navigatore si aspetta che falliscano, perché è raro che un esordiente passi al primo tentativo, e poi discutono tra loro sullo scopo di un Hunter. Le porte si aprono su un lungo tunnel affollato di aspiranti. Nel tunnel un piccolo funzionario consegna le targhette numerate, quella di Gon è la 405, e un veterano, Tonpa, li saluta.',
      en: 'Gon, Kurapika and Leorio reach Zaban City with their navigator. He stops in front of a high-rise, then points to the small restaurant beside it instead. Inside, he places an agreed order, and they are sent to a back room. The room is an elevator: the navigator wishes them luck, tells them to look him up again next year and leaves, and the room descends a hundred floors underground. On the way down, Leorio and Kurapika realize that the navigator expects them to fail, since rookies rarely pass on their first attempt, and then argue with each other over what a Hunter is for. The doors open on a long tunnel crowded with applicants. In the tunnel a small official hands out numbered badges, Gon’s is 405, and a veteran, Tonpa, greets them.',
    },
    filedHere: [
      'tonpa',
      'hisoka',
      'hanzo',
      'nicholas',
      'satotz',
      'killua',
      'bourbon',
      'todo',
      'geretta',
      'cherry',
      'amori',
      'umori',
      'imori',
      'gittarackur',
      'beans',
    ],
  },
  'milsy-wetlands': {
    form: 'wetland',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'La palude avvolta nella nebbia oltre l’uscita del tunnel',
      en: 'The foggy wetlands beyond the tunnel exit',
    },
    log: {
      it: 'Dopo la corsa sotterranea, gli aspiranti escono nella palude. Satoshi li avverte che gli animali che ci vivono ingannano le prede: per arrivare alla seconda prova devono continuare a seguirlo senza farsi separare.',
      en: 'After the underground run, the applicants emerge into the wetlands. Satotz warns that the animals living there deceive their prey: to reach the Second Phase they must keep following him without becoming separated.',
    },
    filedHere: [],
  },
  'visca-forest-preserve': {
    form: 'forest',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'Il cancello in fondo al sentiero nella foresta',
      en: 'The gate at the end of the forest path',
    },
    log: {
      it: 'La prima prova finisce qui, davanti all’edificio dove aspettano Menci e Buhara. La seconda è una prova di cucina: gli aspiranti devono cercare nella foresta i cinghiali da arrostire.',
      en: 'The First Phase ends here, outside the building where Menchi and Buhara wait. The second is a cooking test: the applicants must search the forest for boars to roast.',
    },
    filedHere: ['menchi', 'buhara', 'netero'],
  },
  'split-mountain': {
    form: 'mountain',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'Le uova sospese sulle tele nella gola',
      en: 'The eggs hanging from webs in the ravine',
    },
    log: {
      it: 'Menci sceglie questa gola per ripetere la seconda prova. Gli aspiranti devono scendere fino alle tele tese tra le pareti, prendere le uova e tornare su per cucinarle.',
      en: 'Menchi chooses this ravine for the Second Phase retest. The applicants must descend to the webs stretched between the cliffs, take the eggs and return to cook them.',
    },
    filedHere: [],
  },
}
