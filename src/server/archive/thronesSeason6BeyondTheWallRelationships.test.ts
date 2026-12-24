import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Unit } from '~/test/gates'
import {
  cardOn,
  checkPins,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
  typeOn,
} from '~/test/thronesRelationships'

// The sixth stage beyond the Wall (#1966): one step per row, in the unit
// that tells it, and the count of the other medium that orders its entry.
// `checkPins` checks each row at its pin, one count before it, and in the
// other medium; that last check means something only for an owner both
// media tell, so the one-medium owners get their own checks below. Every
// stage-6 entry of an owner listed here has two rows, so a card hidden by
// its person's gate still leaves one that moves with the pin.
const PINS: RelationshipPin[] = [
  {
    owner: 'bran-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 52,
    order: 306,
    words: {
      en: 'pulls Bran out before he can stay too long',
      it: 'prima che ci resti troppo a lungo',
    },
  },
  {
    owner: 'bran-stark',
    person: 'hodor',
    unit: 'episode',
    at: 52,
    order: 306,
    words: { en: 'a stableboy named Wylis', it: 'uno stalliere di nome Wylis' },
  },
  {
    owner: 'bran-stark',
    person: 'eddard-stark',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'stabs the last knight from behind',
      it: 'colpisce alle spalle l’ultimo cavaliere',
    },
  },
  {
    owner: 'bran-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'waited a thousand years',
      it: 'aspettato Bran per mille anni',
    },
  },
  {
    owner: 'bran-stark',
    person: 'night-king',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'grabs his arm, leaving a mark',
      it: 'gli afferra il braccio',
    },
  },
  {
    owner: 'bran-stark',
    person: 'hodor',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'dies holding it', it: 'muore tenendola' },
  },
  {
    owner: 'bran-stark',
    person: 'benjen-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'rides in with a burning chain', it: 'catena in fiamme' },
  },
  {
    owner: 'bran-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'the Three-Eyed Raven is now Bran',
      it: 'ora il Corvo con tre occhi è Bran',
    },
  },
  {
    owner: 'bran-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'realizes the baby is Jon', it: 'quel bambino è Jon' },
  },
  {
    owner: 'bran-stark',
    person: 'benjen-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'to go on fighting for the living',
      it: 'per continuare a combattere per i vivi',
    },
  },
  {
    owner: 'bran-stark',
    person: 'coldhands',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: {
      en: 'Bran comes to see that Coldhands is dead',
      it: 'Bran capisce che Manifredde è morto',
    },
  },
  {
    owner: 'bran-stark',
    person: 'summer-direwolf',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'takes over the pack', it: 'ne prende il comando' },
  },
  {
    owner: 'bran-stark',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: { en: 'was killed long ago', it: 'è stato ucciso tanto tempo fa' },
  },
  {
    owner: 'bran-stark',
    person: 'hodor',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: { en: 'Hodor falls', it: 'Hodor cade' },
  },
  {
    owner: 'bran-stark',
    person: 'three-eyed-crow',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'a lord named Brynden', it: 'un lord di nome Brynden' },
  },
  {
    owner: 'bran-stark',
    person: 'eddard-stark',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'young and praying', it: 'giovane e in preghiera' },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'episode',
    at: 52,
    order: 306,
    words: { en: 'can only say “Hodor”', it: 'sa dire solo “Hodor”' },
  },
  {
    owner: 'hodor',
    person: 'meera-reed',
    unit: 'episode',
    at: 52,
    order: 306,
    words: {
      en: 'then back in when she will not talk',
      it: 'quando lei non vuole parlare',
    },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'The dead kill Hodor at the door',
      it: 'I morti uccidono Hodor alla porta',
    },
  },
  {
    owner: 'hodor',
    person: 'summer-direwolf',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'during the escape from the cave',
      it: 'durante la fuga dalla grotta',
    },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: {
      en: 'Hodor seems to dislike it',
      it: 'a Hodor sembra non piacere',
    },
  },
  {
    owner: 'hodor',
    person: 'coldhands',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'leads them north on an elk', it: 'in sella a un alce' },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: { en: 'grabs Hodor’s leg', it: 'afferra Hodor per una gamba' },
  },
  {
    owner: 'hodor',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'cannot go into the cave with Bran',
      it: 'non può entrare nella grotta con Bran',
    },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'through the cave and to bed', it: 'fino a letto' },
  },
  {
    owner: 'hodor',
    person: 'three-eyed-crow',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'who teaches Bran', it: 'fa da maestro a Bran' },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'stays behind to fight them',
      it: 'resta indietro a combatterli',
    },
  },
  {
    owner: 'summer-direwolf',
    person: 'hodor',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'while Summer holds back the dead',
      it: 'mentre Estate trattiene i morti',
    },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'takes over the pack', it: 'ne prende il comando' },
  },
  {
    owner: 'summer-direwolf',
    person: 'coldhands',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'with ravens about him', it: 'circondato da corvi' },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'tore the arm and throat',
      it: 'ha strappato il braccio e la gola',
    },
  },
  {
    owner: 'summer-direwolf',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'fought the dead outside it',
      it: 'ha combattuto i morti davanti all’ingresso',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'bran-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'must now be the Three-Eyed Raven',
      it: 'il Corvo con tre occhi deve essere Bran',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'who sent Benjen to find Bran',
      it: 'ha mandato Benjen a cercare Bran',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'bran-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'to go on fighting for the living',
      it: 'continuerà a combattere per i vivi',
    },
  },
  {
    owner: 'benjen-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'raised as his brother’s bastard son',
      it: 'cresciuto come figlio bastardo',
    },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    unit: 'episode',
    at: 52,
    order: 306,
    words: { en: 'Bran will need her', it: 'Bran avrà bisogno di lei' },
  },
  {
    owner: 'meera-reed',
    person: 'hodor',
    unit: 'episode',
    at: 52,
    order: 306,
    words: { en: 'at the mouth of the cave', it: 'all’ingresso della grotta' },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'away from the cave on a sled', it: 'su una slitta' },
  },
  {
    owner: 'meera-reed',
    person: 'night-king',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'marks Bran in a vision', it: 'marchia Bran in una visione' },
  },
  {
    owner: 'meera-reed',
    person: 'benjen-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'rides up with a burning chain', it: 'catena in fiamme' },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'says she is sorry', it: 'gli chiede scusa' },
  },
  {
    owner: 'meera-reed',
    person: 'benjen-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'leaves Bran and Meera at a weirwood near the Wall',
      it: 'lascia Bran e Meera a un albero-diga',
    },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'and touches the tree', it: 'e tocca l’albero' },
  },
  {
    owner: 'meera-reed',
    person: 'coldhands',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'asks to see his face', it: 'chiede di vederne il viso' },
  },
  {
    owner: 'meera-reed',
    person: 'jojen-reed',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: {
      en: 'this is not the day he dies',
      it: 'non è questo il giorno in cui morirà',
    },
  },
  {
    owner: 'meera-reed',
    person: 'jojen-reed',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'too weak to climb alone',
      it: 'troppo debole per salire da solo',
    },
  },
  {
    owner: 'meera-reed',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: { en: 'keep Coldhands out', it: 'tengono fuori Manifredde' },
  },
  {
    owner: 'meera-reed',
    person: 'jojen-reed',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'still shaking with fits', it: 'ancora scosso da tremiti' },
  },
  {
    owner: 'meera-reed',
    person: 'three-eyed-crow',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'who teaches Bran', it: 'fa da maestro a Bran' },
  },
  {
    owner: 'jojen-reed',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: {
      en: 'already knows they were brothers',
      it: 'sa già che erano confratelli',
    },
  },
  {
    owner: 'jojen-reed',
    person: 'meera-reed',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'not the day he dies', it: 'non è questo il giorno' },
  },
  {
    owner: 'jojen-reed',
    person: 'meera-reed',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'when he is too weak to climb',
      it: 'quando lui è troppo debole',
    },
  },
  {
    owner: 'jojen-reed',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: { en: 'cannot enter it', it: 'non può entrarvi' },
  },
  {
    owner: 'jojen-reed',
    person: 'bran-stark',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'grows sad and solemn', it: 'si fa triste e cupo' },
  },
  {
    owner: 'jojen-reed',
    person: 'three-eyed-crow',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: {
      en: 'to whom Jojen brought Bran',
      it: 'da cui Jojen ha portato Bran',
    },
  },
  {
    owner: 'three-eyed-crow',
    person: 'bran-stark',
    unit: 'episode',
    at: 52,
    order: 306,
    words: {
      en: 'dangerous to stay too long',
      it: 'restarci troppo a lungo è pericoloso',
    },
  },
  {
    owner: 'three-eyed-crow',
    person: 'hodor',
    unit: 'episode',
    at: 52,
    order: 306,
    words: {
      en: 'a stableboy who could talk',
      it: 'uno stalliere che sapeva parlare',
    },
  },
  {
    owner: 'three-eyed-crow',
    person: 'bran-stark',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'waited a thousand years', it: 'per mille anni' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'meera-reed',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'shows Bran Meera’s father',
      it: 'mostra a Bran il padre di Meera',
    },
  },
  {
    owner: 'three-eyed-crow',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'listen to Meera', it: 'di ascoltare Meera' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'night-king',
    unit: 'episode',
    at: 55,
    order: 344,
    words: {
      en: 'kills the old man in the roots',
      it: 'uccide il vecchio tra le radici',
    },
  },
  {
    owner: 'three-eyed-crow',
    person: 'bran-stark',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'a lord named Brynden', it: 'un lord di nome Brynden' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'coldhands',
    unit: 'chapter',
    at: 306,
    order: 52,
    words: { en: 'could not enter it', it: 'senza potervi entrare' },
  },
  {
    owner: 'coldhands',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'five men in black', it: 'cinque uomini in nero' },
  },
  {
    owner: 'coldhands',
    person: 'meera-reed',
    unit: 'chapter',
    at: 276,
    order: 34,
    words: { en: 'asks to see his face', it: 'chiede di vederne il viso' },
  },
  {
    owner: 'coldhands',
    person: 'bran-stark',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'the cave’s wards kept Coldhands out',
      it: 'hanno tenuto fuori Manifredde',
    },
  },
  {
    owner: 'coldhands',
    person: 'hodor',
    unit: 'chapter',
    at: 285,
    order: 56,
    words: {
      en: 'pulled Hodor down in the snow',
      it: 'ha trascinato Hodor a terra',
    },
  },
  {
    owner: 'night-king',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'grabs his arm', it: 'gli afferra il braccio' },
  },
  {
    owner: 'night-king',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 55,
    order: 344,
    words: { en: 'finds the old man there', it: 'trova il vecchio lì' },
  },
]

/**
 * Cards that replace a card that no longer held: an earlier stage's card on
 * the same person, or one reused into a later snapshot after it stopped
 * being true (review round 1). Each row checks the new words and the card's
 * type at the pin, then the type and the absence of the stale words at every
 * count the page keeps showing the same card, across any later snapshot that
 * reuses it, up to the stage's end.
 */
interface Refreshed {
  at: number
  fresh: Record<Locale, string>
  owner: string
  person: string
  stale: Record<Locale, string[]>
  type: Record<Locale, string>
  unit: Unit
}

const REFRESHED: Refreshed[] = [
  {
    owner: 'bran-stark',
    person: 'coldhands',
    unit: 'chapter',
    at: 276,
    fresh: {
      en: 'leads them north on an elk',
      it: 'li guida a nord in sella a un alce',
    },
    stale: {
      en: ['Sam and Gilly describe'],
      it: ['di cui parlano Sam e Gilly'],
    },
    type: { en: 'Guide', it: 'Guida' },
  },
  {
    owner: 'hodor',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    fresh: {
      en: 'The boy he carries north',
      it: 'Il ragazzo che porta a nord',
    },
    stale: { en: ['At the Nightfort'], it: ['Al Forte della Notte'] },
    type: { en: 'Boy he carries', it: 'Ragazzo che porta' },
  },
  {
    owner: 'meera-reed',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    fresh: { en: 'led by Coldhands', it: 'guidati da Manifredde' },
    stale: { en: ['through the Black Gate'], it: ['attraverso la Porta Nera'] },
    type: { en: 'Boy lord', it: 'Giovane lord' },
  },
  {
    owner: 'jojen-reed',
    person: 'meera-reed',
    unit: 'chapter',
    at: 276,
    fresh: { en: 'not the day he dies', it: 'non è questo il giorno' },
    stale: { en: ['ruined tower'], it: ['torre in rovina'] },
    type: { en: 'Sister', it: 'Sorella' },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    fresh: { en: 'takes over the pack', it: 'ne prende il comando' },
    stale: { en: ['the village by the lake'], it: ['villaggio sul lago'] },
    type: { en: 'Master', it: 'Padrone' },
  },
  {
    owner: 'hodor',
    person: 'meera-reed',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'reached the cave with them',
      it: 'arrivata alla grotta con loro',
    },
    stale: { en: ['goes north'], it: ['va a nord'] },
    type: { en: 'Companion', it: 'Compagna di viaggio' },
  },
  {
    owner: 'hodor',
    person: 'jojen-reed',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'too weak to climb alone',
      it: 'troppo debole per salire da solo',
    },
    stale: { en: ['goes north'], it: ['va a nord'] },
    type: { en: 'Companion', it: 'Compagno di viaggio' },
  },
  {
    owner: 'meera-reed',
    person: 'hodor',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'up the hill to the cave',
      it: 'su per la collina fino alla grotta',
    },
    stale: {
      en: ['carries Bran north', 'carries Bran, up the hill'],
      it: ['porta Bran a nord', 'che porta Bran, su per'],
    },
    type: { en: 'Companion', it: 'Compagno di viaggio' },
  },
  {
    owner: 'summer-direwolf',
    person: 'meera-reed',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'reached the cave with Bran',
      it: 'arrivata alla grotta con Bran',
    },
    stale: { en: ['goes north'], it: ['va a nord'] },
    type: { en: 'Bran’s friend', it: 'Amica di Bran' },
  },
  {
    owner: 'meera-reed',
    person: 'hodor',
    unit: 'episode',
    at: 52,
    fresh: { en: 'brings Bran out to her', it: 'lo accompagna da lei' },
    stale: { en: ['shouting at the thunder'], it: ['urla per il tuono'] },
    type: { en: 'Companion', it: 'Compagno di viaggio' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'jojen-reed',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'would end in Jojen’s death',
      it: 'sapeva che sarebbe morto lungo la strada',
    },
    stale: { en: ['He says Jojen knew'], it: ['Dice che Jojen sapeva'] },
    type: { en: 'Bran’s late companion', it: 'Defunto compagno di Bran' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'meera-reed',
    unit: 'episode',
    at: 53,
    fresh: {
      en: 'the Three-Eyed Raven shows Bran Meera’s father',
      it: 'il Corvo con tre occhi mostra a Bran il padre di Meera',
    },
    stale: {
      en: ['he shows Bran her father'],
      it: ['mostra a Bran il padre di lei'],
    },
    type: { en: 'Bran’s companion', it: 'Compagna di Bran' },
  },
  {
    owner: 'benjen-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 56,
    fresh: {
      en: 'whom Benjen took north',
      it: 'che Benjen ha portato al nord',
    },
    stale: { en: ['whom he takes north'], it: ['che porta al nord'] },
    type: { en: 'Nephew', it: 'Nipote' },
  },
  {
    owner: 'benjen-stark',
    person: 'jon-snow',
    unit: 'episode',
    at: 60,
    fresh: {
      en: 'raised as his brother’s bastard son',
      it: 'cresciuto come figlio bastardo',
    },
    stale: { en: ['whom he takes north'], it: ['che porta al nord'] },
    type: { en: 'Nephew', it: 'Nipote' },
  },
  {
    owner: 'bran-stark',
    person: 'eddard-stark',
    unit: 'episode',
    at: 60,
    fresh: { en: 'Ned’s sister Lyanna', it: 'Lyanna, la sorella di Ned' },
    stale: { en: ['their sister'], it: ['trova la sorella Lyanna'] },
    type: { en: 'Father', it: 'Padre' },
  },
  {
    owner: 'coldhands',
    person: 'bran-stark',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'Coldhands brought Bran to the cave',
      it: 'Manifredde ha portato Bran alla grotta',
    },
    stale: {
      en: ['he guides', 'brings Bran'],
      it: ['che guida', 'porta Bran'],
    },
    type: { en: 'Boy he guided', it: 'Ragazzo che ha guidato' },
  },
  {
    owner: 'coldhands',
    person: 'meera-reed',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'helped her brother up to the cave',
      it: 'ha aiutato il fratello a salire',
    },
    stale: { en: ['helps her brother'], it: ['aiuta il fratello'] },
    type: { en: 'Girl he guided', it: 'Ragazza che ha guidato' },
  },
  {
    owner: 'coldhands',
    person: 'jojen-reed',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'whom Meera helped up to the cave',
      it: 'che Meera ha aiutato a salire',
    },
    stale: { en: ['now the weakest'], it: ['ormai il più debole del gruppo.'] },
    type: { en: 'Boy he guided', it: 'Ragazzo che ha guidato' },
  },
  {
    owner: 'coldhands',
    person: 'meera-reed',
    unit: 'chapter',
    at: 276,
    fresh: {
      en: 'sees that he never eats',
      it: 'nota come Manifredde non mangi',
    },
    stale: { en: [], it: ['che nota come non mangi'] },
    type: { en: 'Girl he guides', it: 'Ragazza che guida' },
  },
  {
    owner: 'summer-direwolf',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'brought them to the cave and fought the dead',
      it: 'li ha portati alla grotta e ha combattuto',
    },
    stale: { en: ['brings them'], it: ['li porta alla grotta'] },
    type: { en: 'Former guide', it: 'Ex guida' },
  },
  {
    owner: 'bran-stark',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'The cave’s wards keep Coldhands out',
      it: 'protezioni della grotta',
    },
    stale: { en: ['leads them north'], it: ['li guida a nord'] },
    type: { en: 'Former guide', it: 'Ex guida' },
  },
  {
    owner: 'hodor',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'cannot go into the cave with Bran',
      it: 'davanti alla grotta',
    },
    stale: { en: ['leads them north'], it: ['li guida a nord'] },
    type: { en: 'Former guide', it: 'Ex guida' },
  },
  {
    owner: 'jojen-reed',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'brings them to the cave and cannot enter it',
      it: 'li porta alla grotta e non può',
    },
    stale: { en: ['leading them north'], it: ['li guida a nord'] },
    type: { en: 'Former guide', it: 'Ex guida' },
  },
  {
    owner: 'meera-reed',
    person: 'coldhands',
    unit: 'chapter',
    at: 285,
    fresh: { en: 'leads them to the cave', it: 'alla grotta' },
    stale: { en: ['leading them north'], it: ['li guida a nord'] },
    type: { en: 'Former guide', it: 'Ex guida' },
  },
  {
    owner: 'three-eyed-crow',
    person: 'coldhands',
    unit: 'chapter',
    at: 306,
    fresh: {
      en: 'brought Bran to the cave and could not enter it',
      it: 'ha portato Bran alla grotta senza potervi entrare',
    },
    stale: { en: ['brings Bran'], it: ['porta Bran'] },
    type: { en: 'Bran’s former guide', it: 'Ex guida di Bran' },
  },
  {
    owner: 'bran-stark',
    person: 'benjen-stark',
    unit: 'episode',
    at: 60,
    fresh: {
      en: 'so he leaves Bran and Meera there and rides away',
      it: 'che lascia lì Bran e Meera e se ne va a cavallo',
    },
    stale: {
      en: ['rides away there', 'so Benjen leaves', 'leaves them there'],
      it: ['se ne va a cavallo:', 'così Benjen', 'li lascia lì'],
    },
    type: { en: 'Uncle', it: 'Zio' },
  },
  {
    owner: 'bran-stark',
    person: 'hodor',
    unit: 'episode',
    at: 55,
    fresh: { en: 'dies holding it', it: 'muore tenendola' },
    stale: { en: [], it: [] },
    type: { en: 'Former carrier', it: 'Ex portatore' },
  },
  {
    owner: 'meera-reed',
    person: 'hodor',
    unit: 'episode',
    at: 55,
    fresh: {
      en: 'the dead kill Hodor holding it',
      it: 'i morti uccidono Hodor',
    },
    stale: { en: [], it: [] },
    type: { en: 'Former companion', it: 'Ex compagno di viaggio' },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'episode',
    at: 55,
    fresh: {
      en: 'to fight them and is killed, while Bran is carried away',
      it: 'a combatterli e viene ucciso, mentre Bran viene portato via',
    },
    stale: {
      en: ['carried away, and is killed'],
      it: ['portato via, e viene ucciso'],
    },
    type: { en: 'Master', it: 'Padrone' },
  },
  {
    owner: 'coldhands',
    person: 'hodor',
    unit: 'chapter',
    at: 285,
    fresh: {
      en: 'carried Bran up the hill',
      it: 'ha portato Bran su per la collina',
    },
    stale: {
      en: ['carries Bran', 'pulls Hodor'],
      it: ['che porta Bran', 'trascina Hodor'],
    },
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
  },
  {
    owner: 'summer-direwolf',
    person: 'bran-stark',
    unit: 'chapter',
    at: 285,
    fresh: { en: 'Summer tore the arm', it: 'Estate ha strappato il braccio' },
    stale: { en: ['tears'], it: ['Estate strappa'] },
    type: { en: 'Master', it: 'Padrone' },
  },
  {
    owner: 'bran-stark',
    person: 'summer-direwolf',
    unit: 'chapter',
    at: 285,
    fresh: { en: 'Summer tore the arm', it: 'Estate ha strappato il braccio' },
    stale: { en: ['tears'], it: ['Estate strappa'] },
    type: { en: 'Direwolf', it: 'Meta-lupo' },
  },
  {
    owner: 'benjen-stark',
    person: 'meera-reed',
    unit: 'episode',
    at: 60,
    fresh: {
      en: 'whom Benjen leaves with Bran at the weirwood',
      it: 'che Benjen lascia con Bran all’albero-diga',
    },
    stale: {
      en: ['asks why', 'Benjen answers'],
      it: ['chiede a Benjen', 'risponde Benjen'],
    },
    type: { en: 'Bran’s protector', it: 'Protettrice di Bran' },
  },
  {
    owner: 'meera-reed',
    person: 'benjen-stark',
    unit: 'episode',
    at: 60,
    fresh: { en: 'Benjen says', it: 'spiega Benjen, e se ne va' },
    stale: { en: ['tells Meera'], it: ['spiega Benjen a Meera'] },
    type: { en: 'Rescuer', it: 'Salvatore' },
  },
  {
    owner: 'benjen-stark',
    person: 'bran-stark',
    unit: 'episode',
    at: 60,
    fresh: {
      en: 'so he leaves Bran and Meera there',
      it: 'che lascia lì Bran e Meera',
    },
    stale: {
      en: ['so Benjen leaves', 'leaves them there'],
      it: ['così Benjen', 'li lascia lì'],
    },
    type: { en: 'Nephew', it: 'Nipote' },
  },
  {
    owner: 'coldhands',
    person: 'bran-stark',
    unit: 'chapter',
    at: 276,
    fresh: {
      en: 'Coldhands rides an elk among his ravens',
      it: 'Manifredde cavalca un alce tra i suoi corvi',
    },
    stale: { en: ['riding an elk'], it: ['in sella a un alce'] },
    type: { en: 'Boy he guides', it: 'Ragazzo che guida' },
  },
  {
    owner: 'bran-stark',
    person: 'meera-reed',
    unit: 'episode',
    at: 56,
    fresh: {
      en: 'says she is sorry as the dead come',
      it: 'chiede scusa mentre arrivano i morti',
    },
    stale: { en: ['ready to face the dead'], it: ['pronta ad affrontare'] },
    type: { en: 'Protector', it: 'Protettrice' },
  },
  {
    owner: 'benjen-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 56,
    fresh: {
      en: 'before being killed in the cave',
      it: 'prima di essere ucciso nella grotta',
    },
    stale: { en: ['roots of the cave'], it: ['radici della grotta'] },
    type: { en: 'Late greenseer', it: 'Defunto veggente verde' },
  },
  {
    owner: 'meera-reed',
    person: 'benjen-stark',
    unit: 'episode',
    at: 60,
    fresh: {
      en: 'leaves Bran and Meera at a weirwood',
      it: 'lascia Bran e Meera a un albero-diga',
    },
    stale: { en: ['leaves them at'], it: ['li lascia a'] },
    type: { en: 'Rescuer', it: 'Salvatore' },
  },
  {
    owner: 'bran-stark',
    person: 'jojen-reed',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'the dead drag Jojen down',
      it: 'i morti trascinano a terra Jojen',
    },
    stale: { en: [], it: [] },
    type: { en: 'Late greenseer', it: 'Defunto veggente verde' },
  },
  {
    owner: 'hodor',
    person: 'jojen-reed',
    unit: 'episode',
    at: 52,
    fresh: {
      en: 'The dead stab him at the heart tree',
      it: 'i morti lo trafiggono',
    },
    stale: { en: [], it: [] },
    type: { en: 'Late companion', it: 'Defunto compagno' },
  },
  {
    owner: 'hodor',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 55,
    fresh: {
      en: 'killed in the cave by the Night King',
      it: 'ucciso nella grotta dal Re della Notte',
    },
    stale: { en: [], it: [] },
    type: { en: 'Late greenseer', it: 'Defunto veggente verde' },
  },
  {
    owner: 'bran-stark',
    person: 'three-eyed-crow',
    unit: 'episode',
    at: 55,
    fresh: { en: 'the Night King reaches the old man', it: 'Re della Notte' },
    stale: { en: [], it: [] },
    type: { en: 'Late teacher', it: 'Defunto maestro' },
  },
]

/** The stage-6 counts of each unit. */
const STAGE_SIX_COUNTS: Record<Unit, [number, number]> = {
  episode: [51, 60],
  chapter: [272, 344],
}

/** The counts from `from` to `to`, both included. */
function countsFrom(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index)
}

/**
 * The counts a row's card stays on the page: from its pin for as long as the
 * page shows the same card, across any later snapshot that reuses it, up to
 * the stage's end.
 */
function inForce(
  { owner, person, unit, at }: Refreshed,
  locale: Locale,
): number[] {
  const [, end] = STAGE_SIX_COUNTS[unit]
  const shown = cardOn([owner, person], [unit, at], locale)
  const counts = [at]
  const later = countsFrom(at + 1, end)

  for (const count of later) {
    if (cardOn([owner, person], [unit, count], locale) !== shown) {
      break
    }
    counts.push(count)
  }

  return counts
}

/** The group's dead in the show, and the episode each dies in. */
const SHOW_DEAD: [string, number][] = [
  ['hodor', 55],
  ['summer-direwolf', 55],
  ['three-eyed-crow', 55],
  ['jojen-reed', 40],
]

describe('Game of Thrones sixth-stage pin table beyond the Wall', () => {
  it.each([...new Set(PINS.map(({ owner }) => owner))])(
    'lists a row for every stage-6 entry of %s',
    (owner) => {
      expect(
        pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
      ).toStrictEqual(
        stageSixSteps(owner).toSorted((a, b) => a.localeCompare(b)),
      )
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage relationships beyond the Wall in %s',
  (locale) => {
    checkPins(PINS, locale)

    it.each(REFRESHED)(
      'keeps $owner’s card on $person at $unit $at true while the page shows it',
      (row) => {
        const { owner, person, unit, at, fresh, stale, type } = row

        expect(cardOn([owner, person], [unit, at], locale)).toContain(
          fresh[locale],
        )

        for (const count of inForce(row, locale)) {
          const summary = cardOn([owner, person], [unit, count], locale) ?? ''
          const words = stale[locale]

          expect(
            typeOn([owner, person], [unit, count], locale),
            `${unit} ${String(count)}`,
          ).toBe(type[locale])

          for (const word of words) {
            expect(summary, `${unit} ${String(count)}`).not.toContain(word)
          }
        }
      },
    )

    it('gives Coldhands no page for a show reader', () => {
      for (const count of [51, 60, 73]) {
        expect(people('coldhands', ['episode', count], locale)).toStrictEqual(
          [],
        )
      }
    })

    it('gives the Night King no page for a book reader and opens it at episode 55', () => {
      expect(people('night-king', ['chapter', 344], locale)).toStrictEqual([])
      expect(people('night-king', ['episode', 54], locale)).toStrictEqual([])
      expect(people('night-king', ['episode', 55], locale)).not.toStrictEqual(
        [],
      )
    })

    it('opens the three-eyed crow’s book page at Bran III', () => {
      expect(people('three-eyed-crow', ['chapter', 305], locale)).toStrictEqual(
        [],
      )
      expect(
        people('three-eyed-crow', ['chapter', 306], locale),
      ).not.toStrictEqual([])
    })

    it.each(SHOW_DEAD)(
      'keeps the cards %s dies with in the show',
      (owner, death) => {
        expect(people(owner, ['episode', 73], locale)).toStrictEqual(
          people(owner, ['episode', death], locale),
        )
      },
    )

    it('keeps Benjen’s book page as it was before the stage', () => {
      expect(people('benjen-stark', ['chapter', 344], locale)).toStrictEqual(
        people('benjen-stark', ['chapter', 271], locale),
      )
    })

    it('keeps the show’s return of Benjen and the Night King off book pages', () => {
      for (const owner of ['bran-stark', 'meera-reed', 'hodor']) {
        const shown = people(owner, ['chapter', 344], locale)

        expect(shown, owner).not.toContain('benjen-stark')
        expect(shown, owner).not.toContain('night-king')
      }
    })

    it('keeps Coldhands off show pages', () => {
      for (const owner of ['bran-stark', 'meera-reed', 'hodor', 'jojen-reed']) {
        expect(people(owner, ['episode', 60], locale), owner).not.toContain(
          'coldhands',
        )
      }
    })
  },
)
